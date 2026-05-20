# CipherPilot

CipherPilot 是一个面向网络信息安全课程作业的密码算法流程展示工具。项目不仅执行编码、哈希、加密、解密、签名和验签，还会在前端展示每个算法节点的输入、分组、填充、轮函数、取模、密钥处理和输出结果。

## 项目特点

- 三栏式前端界面：左侧算法导航栏，中间输入/处理链/输出，右侧算法详细过程。
- 支持拖拽构建处理链：可以把多个算法按顺序串起来执行。
- 每个处理节点可点击查看详细过程。
- 前端内置“生成测试密钥”按钮，可生成 RSA、ECC-160、ECDSA-160 测试密钥并填入当前节点。
- 对 SHA1、SHA256、RIPEMD160、AES、SM4、RC6 等算法展示较细的中间状态。
- ECC 加密已改为真正的 ECC-160 教学版混合加密：`SECP160r1 + ECDH + SHA256 KDF + AES-256-EAX`。
- 后端 `/api/crypto` 使用白名单校验 `algorithm/action` 和必填字段，非法请求稳定返回 400。
- 前后端分离为 `HTML / CSS / JavaScript` 文件，便于继续维护。

## 项目结构

```text
.
├── app.py                 # Flask 后端，提供页面、算法 API、测试密钥生成 API
├── requirements.txt       # Python 依赖
├── README.md              # 项目说明
├── static
│   ├── app.js             # 前端交互、拖拽处理、算法过程展示
│   └── styles.css         # 页面样式
└── templates
    └── index.html         # 页面结构
```

## 环境要求

- Python 3.9 或更高版本
- Windows / macOS / Linux 均可运行
- 推荐使用虚拟环境安装依赖

## 安装依赖

在项目根目录执行：

```bash
pip install -r requirements.txt
```

如果希望使用虚拟环境，可以按下面方式操作。

Windows PowerShell：

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
```

macOS / Linux：

```bash
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
```

## 启动项目

在项目根目录执行：

```bash
python app.py
```

然后在浏览器打开：

```text
http://127.0.0.1:5000/
```

`app.py` 当前监听：

```python
app.run(host='0.0.0.0', port=5000, debug=False)
```

如果 5000 端口被占用，可以在 `app.py` 最后一行修改端口。

## 前端使用方式

1. 在中间上方的“原始输入”输入待处理数据。
2. 从左侧算法导航栏拖动算法到中间“处理链”。
3. 如果算法需要密钥、Salt、公钥、私钥或签名，在算法节点内部填写对应参数。
4. 点击“执行处理链”。
5. 中间下方会显示最终输出。
6. 点击处理链中的任意算法节点，右侧会显示该步骤的详细过程。
7. 需要非对称密钥时，可点击“生成测试密钥”，复制密钥或一键填入当前选中节点。

## 支持算法

### 编码与解码

- Base64 编码
- Base64 解码
- UTF-8 编码
- UTF-8 解码

### 哈希与派生

- SHA1
- SHA256
- SHA3-256
- RIPEMD160
- HMAC-SHA1
- HMAC-SHA256
- PBKDF2-HMAC-SHA256

### 对称加密

- AES-128-ECB 加密 / 解密
- SM4-ECB 加密 / 解密
- RC6 加密 / 解密

### 公钥加密

- RSA-1024 OAEP 加密 / 解密
- ECC-160 混合加密 / 解密

### 数字签名

- RSA-SHA1 签名 / 验签
- ECDSA-160 签名 / 验签

## 后端 API

### 1. 通用算法接口

```text
POST /api/crypto
```

请求体必须是 JSON 对象。`data` 字段必须存在，但允许为空字符串。请求体示例：

```json
{
  "algorithm": "aes",
  "action": "encrypt",
  "data": "Hello World",
  "key": "secret",
  "public_key": "",
  "private_key": "",
  "signature": ""
}
```

响应示例：

```json
{
  "status": 200,
  "message": "执行成功",
  "data": "..."
}
```

字段说明：

| 字段 | 说明 |
| --- | --- |
| `algorithm` | 算法名称，例如 `base64`、`sha256`、`aes`、`ecc160` |
| `action` | 操作类型，例如 `encode`、`decode`、`hash`、`encrypt`、`decrypt`、`sign`、`verify` |
| `data` | 当前步骤输入数据 |
| `key` | 对称密钥、HMAC 密钥或 PBKDF2 Salt |
| `public_key` | RSA / ECC / ECDSA 公钥 |
| `private_key` | RSA / ECC / ECDSA 私钥 |
| `signature` | 验签时使用的签名值 |

接口校验规则：

- 不在白名单中的 `algorithm/action` 会返回 `400`。
- 缺少 `data` 字段会返回 `400`。
- 缺少当前算法必填字段会返回 `400`，例如 AES 缺少 `key`、RSA 加密缺少 `public_key`。
- Base64 格式错误、密钥格式错误、RSA 明文过长、认证标签不匹配等用户输入问题会返回 `400`。
- 只有未预期的程序异常才返回 `500`。

对称密钥规则：

```text
key 按 UTF-8 转字节，不足 16 字节右侧补 0x00，超过 16 字节截断。
```

这是一条教学友好的显式规则，便于任意字符串密钥都能演示 AES-128、SM4、RC6 的分组过程。

### 2. API 文档页面

```text
GET /api/docs
```

该页面展示所有支持的 `algorithm/action` 组合、每个组合的必填字段、请求示例、成功响应、错误响应和 curl 示例。

### 3. 健康检查接口

```text
GET /api/health
```

响应示例：

```json
{
  "status": 200,
  "message": "服务正常",
  "data": {
    "service": "CipherPilot",
    "supported_count": 25
  }
}
```

curl 示例：

```bash
curl http://127.0.0.1:5000/api/health
```

### 4. 机器可读算法列表

```text
GET /api/algorithms
```

该接口返回所有支持的 `algorithm/action` 组合和必填字段，便于脚本或第三方客户端生成调用表。

### 5. 测试密钥生成接口

```text
GET /api/generate_keys
```

返回：

```json
{
  "status": 200,
  "message": "Key generation successful",
  "data": {
    "rsa_1024": {
      "private": "...",
      "public": "..."
    },
    "ecdsa_160": {
      "private": "...",
      "public": "..."
    },
    "ecc_160": {
      "private": "...",
      "public": "..."
    }
  }
}
```

`ecc_160` 用于前端中的“ECC-160 混合加密 / 混合解密”。

## ECC-160 混合加密说明

本项目的 ECC 加密不再使用 `secp256k1` 或 Ethereum 风格 ECIES，而是使用 `ecdsa` 库中的 `SECP160r1` 曲线，实现教学版 ECC-160 混合加密。

加密流程：

1. 接收方提前生成 `SECP160r1` 公私钥。
2. 加密方读取接收方 ECC-160 公钥。
3. 加密时生成一次性临时 ECC-160 密钥对。
4. 使用临时私钥和接收方公钥做 ECDH，得到共享点。
5. 将共享点的 `x` 和 `y` 坐标分别编码为 20 字节。
6. 计算 `SHA256(x || y)` 得到 32 字节 AES 密钥。
7. 使用 `AES-256-EAX` 加密明文，并生成 `nonce` 和 `tag`。
8. 输出包含临时公钥、nonce、tag、ciphertext 的 Base64(JSON) 密文包。

解密流程：

1. Base64 解码密文包并解析 JSON。
2. 读取密文包中的临时 ECC-160 公钥。
3. 使用接收方私钥和临时公钥做 ECDH，得到同一个共享点。
4. 使用相同的 `SHA256(x || y)` 派生 AES 密钥。
5. 使用 `AES-EAX` 的 `decrypt_and_verify` 完成认证和解密。
6. 输出原始明文。

密文包字段示例：

```json
{
  "curve": "SECP160r1",
  "kdf": "SHA256(x||y)",
  "cipher": "AES-256-EAX",
  "ephemeral_public_key": "...",
  "nonce": "...",
  "tag": "...",
  "ciphertext": "..."
}
```

## 安全性与教学说明

本项目主要用于课程展示和算法过程理解，不建议直接用于生产环境。

需要特别说明：

- AES 当前使用 ECB 模式，便于分组展示，但 ECB 在真实安全场景中不推荐使用。
- RSA 使用 1024 位密钥，适合作业演示，但真实系统建议使用更高位数。
- RSA-OAEP 只能加密短消息，长文本应使用“随机对称密钥加密正文，再用 RSA 加密对称密钥”的混合加密方式。
- SHA1、RSA-SHA1 主要用于课程覆盖和历史算法展示，真实系统中不推荐继续使用。
- ECC-160 主要是为了满足“ECC-160bit”课程要求，真实系统通常会使用更强曲线。
- 前端展示的算法过程以教学说明和可视化为目标，不替代密码库内部的严谨实现。

## 常见问题

### 1. 为什么某些算法执行失败？

常见原因：

- Base64 解码输入不是合法 Base64。
- 解密时密钥和加密时密钥不一致。
- AES / SM4 / RC6 解密输入不是对应算法生成的密文。
- RSA / ECC / ECDSA 使用了不匹配的公钥、私钥或签名。
- ECC-160 需要使用 `/api/generate_keys` 中的 `ecc_160` 密钥，而不是 `ecdsa_160` 或 RSA 密钥。

### 2. ECC-160 和 ECDSA-160 密钥可以混用吗？

虽然两者都基于 `SECP160r1`，但前端已经分别标注用途：

- `ecc_160`：用于 ECC-160 混合加密 / 解密。
- `ecdsa_160`：用于 ECDSA-160 签名 / 验签。

建议按接口返回的字段用途分别使用，避免展示和测试时混淆。

### 3. 为什么同样的 ECC-160 明文每次加密输出不同？

因为每次加密都会生成新的临时 ECC-160 密钥对，同时 AES-EAX 也会生成新的 nonce，所以密文包会变化。这是混合加密的正常现象。

## 依赖说明

| 依赖 | 用途 |
| --- | --- |
| `Flask` | Web 服务与页面渲染 |
| `flask-cors` | 跨域支持 |
| `pycryptodome` | AES、RSA、OAEP、PKCS#1 签名、Padding |
| `ecdsa` | SECP160r1、ECDSA、ECC-160 ECDH |
| `gmssl` | SM4 |

## 开发维护建议

- 修改页面结构：编辑 `templates/index.html`。
- 修改页面样式：编辑 `static/styles.css`。
- 修改前端交互或算法过程展示：编辑 `static/app.js`。
- 修改真实算法执行逻辑：编辑 `app.py`。
- 添加新算法时，需要同时补充：
  - 前端算法列表
  - `/api/crypto` 后端分支
  - 右侧过程展示函数
  - README 中的算法说明
