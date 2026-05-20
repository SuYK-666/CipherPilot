import base64
import binascii
import hashlib
import hmac
import json
import ecdsa
from flask import Flask, request, jsonify, render_template
from flask_cors import CORS

from Crypto.Cipher import AES, PKCS1_OAEP
from Crypto.PublicKey import RSA
from Crypto.Signature import pkcs1_15
from Crypto.Hash import SHA1
from Crypto.Util.Padding import pad, unpad

from gmssl.sm4 import CryptSM4, SM4_ENCRYPT, SM4_DECRYPT
from ecdsa import SigningKey, VerifyingKey, SECP160r1

app = Flask(__name__)
CORS(app)

# ==========================================
# 辅助函数：统一API响应格式
# ==========================================
def api_response(status_code, message, data=None):
    return jsonify({
        "status": status_code,
        "message": message,
        "data": data
    }), status_code

# ==========================================
# 1. 编码算法 (Base64, UTF-8)
# ==========================================
def encode_base64(data: str) -> str:
    return base64.b64encode(data.encode('utf-8')).decode('utf-8')

def decode_base64(data: str) -> str:
    return base64.b64decode(data.encode('utf-8'), validate=True).decode('utf-8')

def encode_utf8(data: str) -> str:
    return data.encode('utf-8').hex()

def decode_utf8(data: str) -> str:
    return bytes.fromhex(data).decode('utf-8')

# ==========================================
# 2. 哈希与消息认证码
# ==========================================
def hash_sha1(data: str) -> str:
    return hashlib.sha1(data.encode('utf-8')).hexdigest()

def hash_sha256(data: str) -> str:
    return hashlib.sha256(data.encode('utf-8')).hexdigest()

def hash_sha3(data: str) -> str:
    return hashlib.sha3_256(data.encode('utf-8')).hexdigest()

def hash_ripemd160(data: str) -> str:
    try:
        h = hashlib.new('ripemd160')
    except ValueError:
        from Crypto.Hash import RIPEMD160
        h = RIPEMD160.new()
    h.update(data.encode('utf-8'))
    return h.hexdigest()

def hmac_sha1(data: str, key: str) -> str:
    return hmac.new(key.encode('utf-8'), data.encode('utf-8'), hashlib.sha1).hexdigest()

def hmac_sha256(data: str, key: str) -> str:
    return hmac.new(key.encode('utf-8'), data.encode('utf-8'), hashlib.sha256).hexdigest()

def hash_pbkdf2(data: str, salt: str) -> str:
    # 使用 100,000 次迭代作为默认安全标准
    return hashlib.pbkdf2_hmac('sha256', data.encode('utf-8'), salt.encode('utf-8'), 100000).hex()

def normalize_16_byte_key(key: str) -> bytes:
    """
    教学友好的 128-bit 密钥规则：
    key 先按 UTF-8 转字节，不足 16 字节右侧补 0x00，超过 16 字节截断。
    """
    raw = key.encode('utf-8')
    return raw.ljust(16, b'\0')[:16]

# ==========================================
# 3. 对称加密算法 (AES, SM4, RC6)
# ==========================================
# --- AES ---
def aes_encrypt(data: str, key: str) -> str:
    key_bytes = normalize_16_byte_key(key)
    cipher = AES.new(key_bytes, AES.MODE_ECB)
    encrypted = cipher.encrypt(pad(data.encode('utf-8'), AES.block_size))
    return base64.b64encode(encrypted).decode('utf-8')

def aes_decrypt(data: str, key: str) -> str:
    key_bytes = normalize_16_byte_key(key)
    cipher = AES.new(key_bytes, AES.MODE_ECB)
    decrypted = unpad(cipher.decrypt(base64.b64decode(data, validate=True)), AES.block_size)
    return decrypted.decode('utf-8')

# --- SM4 ---
def sm4_encrypt(data: str, key: str) -> str:
    key_bytes = normalize_16_byte_key(key)
    crypt_sm4 = CryptSM4()
    crypt_sm4.set_key(key_bytes, SM4_ENCRYPT)
    encrypted = crypt_sm4.crypt_ecb(data.encode('utf-8'))
    return base64.b64encode(encrypted).decode('utf-8')

def sm4_decrypt(data: str, key: str) -> str:
    key_bytes = normalize_16_byte_key(key)
    crypt_sm4 = CryptSM4()
    crypt_sm4.set_key(key_bytes, SM4_DECRYPT)
    decrypted = crypt_sm4.crypt_ecb(base64.b64decode(data, validate=True))
    return decrypted.decode('utf-8')

# --- RC6 ---
class RC6:
    def __init__(self, key: bytes):
        self.r = 20
        self.S = [0] * (2 * self.r + 4)
        self._key_schedule(key)

    def _ROTL(self, x, y): return (((x) << (y & 31)) | ((x) >> (32 - (y & 31)))) & 0xFFFFFFFF
    def _ROTR(self, x, y): return (((x) >> (y & 31)) | ((x) << (32 - (y & 31)))) & 0xFFFFFFFF

    def _key_schedule(self, key):
        L = [int.from_bytes(key[i:i+4], 'little') for i in range(0, len(key), 4)]
        self.S[0] = 0xB7E15163
        for i in range(1, len(self.S)):
            self.S[i] = (self.S[i-1] + 0x9E3779B9) & 0xFFFFFFFF
        A = B = i = j = 0
        v = 3 * max(len(L), len(self.S))
        for _ in range(v):
            A = self.S[i] = self._ROTL((self.S[i] + A + B) & 0xFFFFFFFF, 3)
            B = L[j] = self._ROTL((L[j] + A + B) & 0xFFFFFFFF, (A + B))
            i = (i + 1) % len(self.S)
            j = (j + 1) % len(L)

    def encrypt_block(self, data: bytes) -> bytes:
        A, B, C, D = [int.from_bytes(data[i:i+4], 'little') for i in range(0, 16, 4)]
        B = (B + self.S[0]) & 0xFFFFFFFF
        D = (D + self.S[1]) & 0xFFFFFFFF
        for i in range(1, self.r + 1):
            t = self._ROTL((B * (2 * B + 1)) & 0xFFFFFFFF, 5)
            u = self._ROTL((D * (2 * D + 1)) & 0xFFFFFFFF, 5)
            A = (self._ROTL((A ^ t), u) + self.S[2 * i]) & 0xFFFFFFFF
            C = (self._ROTL((C ^ u), t) + self.S[2 * i + 1]) & 0xFFFFFFFF
            A, B, C, D = B, C, D, A
        A = (A + self.S[2 * self.r + 2]) & 0xFFFFFFFF
        C = (C + self.S[2 * self.r + 3]) & 0xFFFFFFFF
        return b''.join(x.to_bytes(4, 'little') for x in (A, B, C, D))

    def decrypt_block(self, data: bytes) -> bytes:
        A, B, C, D = [int.from_bytes(data[i:i+4], 'little') for i in range(0, 16, 4)]
        C = (C - self.S[2 * self.r + 3]) & 0xFFFFFFFF
        A = (A - self.S[2 * self.r + 2]) & 0xFFFFFFFF
        for i in range(self.r, 0, -1):
            A, B, C, D = D, A, B, C
            u = self._ROTL((D * (2 * D + 1)) & 0xFFFFFFFF, 5)
            t = self._ROTL((B * (2 * B + 1)) & 0xFFFFFFFF, 5)
            C = self._ROTR((C - self.S[2 * i + 1]) & 0xFFFFFFFF, t) ^ u
            A = self._ROTR((A - self.S[2 * i]) & 0xFFFFFFFF, u) ^ t
        D = (D - self.S[1]) & 0xFFFFFFFF
        B = (B - self.S[0]) & 0xFFFFFFFF
        return b''.join(x.to_bytes(4, 'little') for x in (A, B, C, D))

def rc6_encrypt(data: str, key: str) -> str:
    key_bytes = normalize_16_byte_key(key)
    rc6 = RC6(key_bytes)
    padded_data = pad(data.encode('utf-8'), 16)
    encrypted = b''.join(rc6.encrypt_block(padded_data[i:i+16]) for i in range(0, len(padded_data), 16))
    return base64.b64encode(encrypted).decode('utf-8')

def rc6_decrypt(data: str, key: str) -> str:
    key_bytes = normalize_16_byte_key(key)
    rc6 = RC6(key_bytes)
    raw_data = base64.b64decode(data, validate=True)
    decrypted = b''.join(rc6.decrypt_block(raw_data[i:i+16]) for i in range(0, len(raw_data), 16))
    return unpad(decrypted, 16).decode('utf-8')


# ==========================================
# 4. 公钥密码算法 (RSA, ECC, ECDSA)
# ==========================================
# --- RSA-1024 加解密 ---
def rsa_1024_encrypt(data: str, public_key_pem: str) -> str:
    pub_key = RSA.import_key(public_key_pem)
    cipher = PKCS1_OAEP.new(pub_key)
    encrypted = cipher.encrypt(data.encode('utf-8'))
    return base64.b64encode(encrypted).decode('utf-8')

def rsa_1024_decrypt(data: str, private_key_pem: str) -> str:
    priv_key = RSA.import_key(private_key_pem)
    cipher = PKCS1_OAEP.new(priv_key)
    decrypted = cipher.decrypt(base64.b64decode(data, validate=True))
    return decrypted.decode('utf-8')

# --- ECC-160 混合加解密 (SECP160r1 + ECDH + AES-EAX) ---
# ECC 本身不直接加密任意长度数据。这里实现教学版 ECIES-like 混合加密：
# ephemeral SECP160r1 ECDH -> SHA256(x||y) KDF -> AES-256-EAX。
# 仅用于课程展示，不作为生产环境安全方案。
def _ecc160_derive_key(private_sk: SigningKey, peer_vk: VerifyingKey) -> bytes:
    shared_point = peer_vk.pubkey.point * private_sk.privkey.secret_multiplier
    x = int(shared_point.x()).to_bytes(20, "big")
    y = int(shared_point.y()).to_bytes(20, "big")
    return hashlib.sha256(x + y).digest()

def ecc160_encrypt(data: str, public_key_pem: str) -> str:
    recipient_vk = VerifyingKey.from_pem(public_key_pem)

    ephemeral_sk = SigningKey.generate(curve=SECP160r1)
    ephemeral_vk = ephemeral_sk.verifying_key
    aes_key = _ecc160_derive_key(ephemeral_sk, recipient_vk)

    cipher = AES.new(aes_key, AES.MODE_EAX)
    ciphertext, tag = cipher.encrypt_and_digest(data.encode("utf-8"))

    payload = {
        "curve": "SECP160r1",
        "kdf": "SHA256(x||y)",
        "cipher": "AES-256-EAX",
        "ephemeral_public_key": base64.b64encode(ephemeral_vk.to_pem()).decode("utf-8"),
        "nonce": base64.b64encode(cipher.nonce).decode("utf-8"),
        "tag": base64.b64encode(tag).decode("utf-8"),
        "ciphertext": base64.b64encode(ciphertext).decode("utf-8"),
    }

    return base64.b64encode(json.dumps(payload).encode("utf-8")).decode("utf-8")

def ecc160_decrypt(data: str, private_key_pem: str) -> str:
    recipient_sk = SigningKey.from_pem(private_key_pem)
    payload = json.loads(base64.b64decode(data, validate=True).decode("utf-8"))

    ephemeral_public_key_pem = base64.b64decode(payload["ephemeral_public_key"], validate=True)
    ephemeral_vk = VerifyingKey.from_pem(ephemeral_public_key_pem)
    aes_key = _ecc160_derive_key(recipient_sk, ephemeral_vk)

    nonce = base64.b64decode(payload["nonce"], validate=True)
    tag = base64.b64decode(payload["tag"], validate=True)
    ciphertext = base64.b64decode(payload["ciphertext"], validate=True)

    cipher = AES.new(aes_key, AES.MODE_EAX, nonce=nonce)
    plaintext = cipher.decrypt_and_verify(ciphertext, tag)

    return plaintext.decode("utf-8")

# --- RSA-SHA1 签名与验签 ---
def rsa_sha1_sign(data: str, private_key_pem: str) -> str:
    priv_key = RSA.import_key(private_key_pem)
    h = SHA1.new(data.encode('utf-8'))
    signature = pkcs1_15.new(priv_key).sign(h)
    return base64.b64encode(signature).decode('utf-8')

def rsa_sha1_verify(data: str, signature: str, public_key_pem: str) -> bool:
    pub_key = RSA.import_key(public_key_pem)
    h = SHA1.new(data.encode('utf-8'))
    try:
        pkcs1_15.new(pub_key).verify(h, base64.b64decode(signature, validate=True))
        return True
    except (ValueError, TypeError):
        return False

# --- ECDSA-160 签名与验签 ---
def ecdsa_160_sign(data: str, private_key_pem: str) -> str:
    sk = SigningKey.from_pem(private_key_pem, hashfunc=hashlib.sha1)
    signature = sk.sign(data.encode('utf-8'), hashfunc=hashlib.sha1)
    return base64.b64encode(signature).decode('utf-8')

def ecdsa_160_verify(data: str, signature: str, public_key_pem: str) -> bool:
    vk = VerifyingKey.from_pem(public_key_pem, hashfunc=hashlib.sha1)
    try:
        return vk.verify(
            base64.b64decode(signature, validate=True),
            data.encode('utf-8'),
            hashfunc=hashlib.sha1
        )
    except ecdsa.BadSignatureError:
        return False


SUPPORTED = {
    ("base64", "encode"),
    ("base64", "decode"),
    ("utf8", "encode"),
    ("utf8", "decode"),

    ("sha1", "hash"),
    ("sha256", "hash"),
    ("sha3", "hash"),
    ("ripemd160", "hash"),
    ("hmac_sha1", "hash"),
    ("hmac_sha256", "hash"),
    ("pbkdf2", "hash"),

    ("aes", "encrypt"),
    ("aes", "decrypt"),
    ("sm4", "encrypt"),
    ("sm4", "decrypt"),
    ("rc6", "encrypt"),
    ("rc6", "decrypt"),

    ("rsa1024", "encrypt"),
    ("rsa1024", "decrypt"),
    ("ecc160", "encrypt"),
    ("ecc160", "decrypt"),
    ("rsa_sha1", "sign"),
    ("rsa_sha1", "verify"),
    ("ecdsa160", "sign"),
    ("ecdsa160", "verify"),
}

REQUIRED_FIELDS = {
    ("hmac_sha1", "hash"): ["key"],
    ("hmac_sha256", "hash"): ["key"],
    ("pbkdf2", "hash"): ["key"],

    ("aes", "encrypt"): ["key"],
    ("aes", "decrypt"): ["key"],
    ("sm4", "encrypt"): ["key"],
    ("sm4", "decrypt"): ["key"],
    ("rc6", "encrypt"): ["key"],
    ("rc6", "decrypt"): ["key"],

    ("rsa1024", "encrypt"): ["public_key"],
    ("rsa1024", "decrypt"): ["private_key"],
    ("ecc160", "encrypt"): ["public_key"],
    ("ecc160", "decrypt"): ["private_key"],

    ("rsa_sha1", "sign"): ["private_key"],
    ("rsa_sha1", "verify"): ["public_key", "signature"],
    ("ecdsa160", "sign"): ["private_key"],
    ("ecdsa160", "verify"): ["public_key", "signature"],
}

def request_text(req: dict, field: str, default: str = "") -> str:
    value = req.get(field, default)
    return "" if value is None else str(value)

CRYPTO_HANDLERS = {
    ("base64", "encode"): lambda req, data: encode_base64(data),
    ("base64", "decode"): lambda req, data: decode_base64(data),
    ("utf8", "encode"): lambda req, data: encode_utf8(data),
    ("utf8", "decode"): lambda req, data: decode_utf8(data),

    ("sha1", "hash"): lambda req, data: hash_sha1(data),
    ("sha256", "hash"): lambda req, data: hash_sha256(data),
    ("sha3", "hash"): lambda req, data: hash_sha3(data),
    ("ripemd160", "hash"): lambda req, data: hash_ripemd160(data),
    ("hmac_sha1", "hash"): lambda req, data: hmac_sha1(data, request_text(req, "key")),
    ("hmac_sha256", "hash"): lambda req, data: hmac_sha256(data, request_text(req, "key")),
    ("pbkdf2", "hash"): lambda req, data: hash_pbkdf2(data, request_text(req, "key")),

    ("aes", "encrypt"): lambda req, data: aes_encrypt(data, request_text(req, "key")),
    ("aes", "decrypt"): lambda req, data: aes_decrypt(data, request_text(req, "key")),
    ("sm4", "encrypt"): lambda req, data: sm4_encrypt(data, request_text(req, "key")),
    ("sm4", "decrypt"): lambda req, data: sm4_decrypt(data, request_text(req, "key")),
    ("rc6", "encrypt"): lambda req, data: rc6_encrypt(data, request_text(req, "key")),
    ("rc6", "decrypt"): lambda req, data: rc6_decrypt(data, request_text(req, "key")),

    ("rsa1024", "encrypt"): lambda req, data: rsa_1024_encrypt(data, request_text(req, "public_key")),
    ("rsa1024", "decrypt"): lambda req, data: rsa_1024_decrypt(data, request_text(req, "private_key")),
    ("ecc160", "encrypt"): lambda req, data: ecc160_encrypt(data, request_text(req, "public_key")),
    ("ecc160", "decrypt"): lambda req, data: ecc160_decrypt(data, request_text(req, "private_key")),
    ("rsa_sha1", "sign"): lambda req, data: rsa_sha1_sign(data, request_text(req, "private_key")),
    ("rsa_sha1", "verify"): lambda req, data: rsa_sha1_verify(data, request_text(req, "signature"), request_text(req, "public_key")),
    ("ecdsa160", "sign"): lambda req, data: ecdsa_160_sign(data, request_text(req, "private_key")),
    ("ecdsa160", "verify"): lambda req, data: ecdsa_160_verify(data, request_text(req, "signature"), request_text(req, "public_key")),
}


# ==========================================
# Flask RESTful API 路由映射
# ==========================================
@app.route('/', methods=['GET'])
def index():
    return render_template('index.html')

@app.route('/api/crypto', methods=['POST'])
def crypto_api():
    """
    通用加解密/签名/哈希 API 网关
    JSON Body 示例:
    {
        "algorithm": "aes",      // 支持: base64, utf8, sha1, hmac_sha1, pbkdf2, aes, sm4, rc6, rsa1024, ecc160, rsa_sha1, ecdsa160 等
        "action": "encrypt",     // 支持: encode, decode, hash, encrypt, decrypt, sign, verify
        "data": "Hello World",   // 待处理数据
        "key": "my_secret_key",  // 对称密钥 / HMAC密钥 / Salt
        "private_key": "...",    // 非对称私钥 (可选)
        "public_key": "...",     // 非对称公钥 (可选)
        "signature": "..."       // 验签时的签名串 (可选)
    }
    """
    try:
        req = request.get_json(silent=True)
        if not isinstance(req, dict):
            return api_response(400, "请求体必须是 JSON 对象")

        algo = request_text(req, "algorithm").lower().strip()
        action = request_text(req, "action").lower().strip()

        if (algo, action) not in SUPPORTED:
            return api_response(400, f"不支持的算法或操作: {algo} / {action}")

        if "data" not in req:
            return api_response(400, "缺少 data 字段")

        data = request_text(req, "data")

        for field in REQUIRED_FIELDS.get((algo, action), []):
            if not request_text(req, field).strip():
                return api_response(400, f"缺少必要参数: {field}")

        result = CRYPTO_HANDLERS[(algo, action)](req, data)
        return api_response(200, "执行成功", result)

    except (ValueError, TypeError, KeyError, binascii.Error) as e:
        return api_response(400, f"输入格式或密钥参数错误: {str(e)}")
    except Exception:
        app.logger.exception("crypto_api unexpected error")
        return api_response(500, "服务器内部错误")


@app.route('/api/docs', methods=['GET'])
def api_docs():
    """内置接口文档页，便于课程展示和第三方接口测试。"""
    supported_pairs = [
        {
            "algorithm": algo,
            "action": action,
            "required": REQUIRED_FIELDS.get((algo, action), [])
        }
        for algo, action in sorted(SUPPORTED)
    ]
    return render_template(
        "api_docs.html",
        supported_pairs=supported_pairs,
        key_rule="key 按 UTF-8 转字节，不足 16 字节右侧补 0x00，超过 16 字节截断。"
    )


@app.route('/api/health', methods=['GET'])
def health():
    return api_response(200, "服务正常", {
        "service": "CipherPilot",
        "supported_count": len(SUPPORTED)
    })


@app.route('/api/algorithms', methods=['GET'])
def algorithms():
    return api_response(200, "算法列表获取成功", [
        {
            "algorithm": algo,
            "action": action,
            "required": REQUIRED_FIELDS.get((algo, action), [])
        }
        for algo, action in sorted(SUPPORTED)
    ])


# ==========================================
# 辅助工具：生成测试密钥的快捷通道
# ==========================================
@app.route('/api/generate_keys', methods=['GET'])
def generate_keys():
    """仅供测试：快速生成非对称算法的公私钥对"""
    # 1. RSA 1024
    rsa_key = RSA.generate(1024)
    # 2. ECDSA-160 (SECP160r1)
    ecdsa_sk = SigningKey.generate(curve=SECP160r1, hashfunc=hashlib.sha1)
    # 3. ECC-160 混合加密 (SECP160r1)
    ecc160_sk = SigningKey.generate(curve=SECP160r1)

    return jsonify({
        "status": 200,
        "message": "Key generation successful",
        "data": {
            "rsa_1024": {
                "private": rsa_key.export_key().decode('utf-8'),
                "public": rsa_key.publickey().export_key().decode('utf-8')
            },
            "ecdsa_160": {
                "private": ecdsa_sk.to_pem().decode('utf-8'),
                "public": ecdsa_sk.verifying_key.to_pem().decode('utf-8')
            },
            "ecc_160": {
                "private": ecc160_sk.to_pem().decode('utf-8'),
                "public": ecc160_sk.verifying_key.to_pem().decode('utf-8')
            }
        }
    })

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=False)
