const algorithmGroups = [
    {
        title: '编码与解码',
        items: [
            { algo: 'base64', action: 'encode', name: 'Base64 编码', short: 'B64', params: [] },
            { algo: 'base64', action: 'decode', name: 'Base64 解码', short: 'B64', params: [] },
            { algo: 'utf8', action: 'encode', name: 'UTF-8 编码', short: 'UTF8', params: [] },
            { algo: 'utf8', action: 'decode', name: 'UTF-8 解码', short: 'UTF8', params: [] }
        ]
    },
    {
        title: '哈希与派生',
        items: [
            { algo: 'sha1', action: 'hash', name: 'SHA1', short: '160', params: [] },
            { algo: 'sha256', action: 'hash', name: 'SHA256', short: '256', params: [] },
            { algo: 'sha3', action: 'hash', name: 'SHA3-256', short: '256', params: [] },
            { algo: 'ripemd160', action: 'hash', name: 'RIPEMD160', short: '160', params: [] },
            { algo: 'hmac_sha1', action: 'hash', name: 'HMAC-SHA1', short: 'MAC', params: [{ id: 'key', label: 'HMAC 密钥', type: 'textarea', compact: true, required: true, placeholder: '输入 HMAC 密钥' }] },
            { algo: 'hmac_sha256', action: 'hash', name: 'HMAC-SHA256', short: 'MAC', params: [{ id: 'key', label: 'HMAC 密钥', type: 'textarea', compact: true, required: true, placeholder: '输入 HMAC 密钥' }] },
            { algo: 'pbkdf2', action: 'hash', name: 'PBKDF2-HMAC-SHA256', short: 'KDF', params: [{ id: 'key', label: 'Salt', type: 'textarea', compact: true, required: true, placeholder: '输入 Salt' }] }
        ]
    },
    {
        title: '对称加解密',
        items: [
            { algo: 'aes', action: 'encrypt', name: 'AES-128-ECB 加密', short: 'AES', params: [{ id: 'key', label: '密钥', type: 'textarea', compact: true, required: true, placeholder: '输入 AES 密钥' }] },
            { algo: 'aes', action: 'decrypt', name: 'AES-128-ECB 解密', short: 'AES', params: [{ id: 'key', label: '密钥', type: 'textarea', compact: true, required: true, placeholder: '输入 AES 密钥' }] },
            { algo: 'sm4', action: 'encrypt', name: 'SM4-ECB 加密', short: 'SM4', params: [{ id: 'key', label: '密钥', type: 'textarea', compact: true, required: true, placeholder: '输入 SM4 密钥' }] },
            { algo: 'sm4', action: 'decrypt', name: 'SM4-ECB 解密', short: 'SM4', params: [{ id: 'key', label: '密钥', type: 'textarea', compact: true, required: true, placeholder: '输入 SM4 密钥' }] },
            { algo: 'rc6', action: 'encrypt', name: 'RC6 加密', short: 'RC6', params: [{ id: 'key', label: '密钥', type: 'textarea', compact: true, required: true, placeholder: '输入 RC6 密钥' }] },
            { algo: 'rc6', action: 'decrypt', name: 'RC6 解密', short: 'RC6', params: [{ id: 'key', label: '密钥', type: 'textarea', compact: true, required: true, placeholder: '输入 RC6 密钥' }] }
        ]
    },
    {
        title: '公钥加解密',
        items: [
            { algo: 'rsa1024', action: 'encrypt', name: 'RSA-1024 OAEP 加密', short: 'RSA', params: [{ id: 'public_key', label: 'RSA 公钥 PEM', type: 'textarea', required: true, placeholder: '-----BEGIN PUBLIC KEY-----' }] },
            { algo: 'rsa1024', action: 'decrypt', name: 'RSA-1024 OAEP 解密', short: 'RSA', params: [{ id: 'private_key', label: 'RSA 私钥 PEM', type: 'textarea', required: true, placeholder: '-----BEGIN RSA PRIVATE KEY-----' }] },
            { algo: 'ecc160', action: 'encrypt', name: 'ECC-160 混合加密', short: 'ECC160', params: [{ id: 'public_key', label: 'ECC-160 公钥 PEM', type: 'textarea', required: true, placeholder: '输入 /api/generate_keys 生成的 ecc_160 public PEM' }] },
            { algo: 'ecc160', action: 'decrypt', name: 'ECC-160 混合解密', short: 'ECC160', params: [{ id: 'private_key', label: 'ECC-160 私钥 PEM', type: 'textarea', required: true, placeholder: '输入 /api/generate_keys 生成的 ecc_160 private PEM' }] }
        ]
    },
    {
        title: '数字签名',
        items: [
            { algo: 'rsa_sha1', action: 'sign', name: 'RSA-SHA1 签名', short: 'SIGN', params: [{ id: 'private_key', label: 'RSA 私钥 PEM', type: 'textarea', required: true, placeholder: '输入 RSA 私钥 PEM' }] },
            { algo: 'rsa_sha1', action: 'verify', name: 'RSA-SHA1 验签', short: 'VERIFY', params: [
                { id: 'public_key', label: 'RSA 公钥 PEM', type: 'textarea', required: true, placeholder: '输入 RSA 公钥 PEM' },
                { id: 'signature', label: '待验证签名 Base64', type: 'textarea', required: true, placeholder: '输入签名 Base64' }
            ] },
            { algo: 'ecdsa160', action: 'sign', name: 'ECDSA-160 签名', short: 'SIGN', params: [{ id: 'private_key', label: 'ECDSA 私钥 PEM', type: 'textarea', required: true, placeholder: '输入 ECDSA 私钥 PEM' }] },
            { algo: 'ecdsa160', action: 'verify', name: 'ECDSA-160 验签', short: 'VERIFY', params: [
                { id: 'public_key', label: 'ECDSA 公钥 PEM', type: 'textarea', required: true, placeholder: '输入 ECDSA 公钥 PEM' },
                { id: 'signature', label: '待验证签名 Base64', type: 'textarea', required: true, placeholder: '输入签名 Base64' }
            ] }
        ]
    }
];

const textEncoder = new TextEncoder();
const textDecoder = new TextDecoder();
var recipeList = [];
var executionTraces = [];
var draggedData = null;
var draggedRecipeIndex = null;
var selectedStepIndex = -1;
var generatedKeyData = {};

const keyCompatibility = {
    rsa1024: ['rsa_1024'],
    rsa_sha1: ['rsa_1024'],
    ecc160: ['ecc_160'],
    ecdsa160: ['ecdsa_160']
};

const recipeContent = document.getElementById('recipeContent');
const detailContent = document.getElementById('detailContent');
const traceTabs = document.getElementById('traceTabs');

renderAlgorithmList();
updateRecipeDisplay();
renderEmptyDetail();

document.addEventListener('dragstart', (event) => {
    if (event.target.closest('.param-input') || event.target.closest('.recipe-item-delete')) {
        event.preventDefault();
        return;
    }

    const button = event.target.closest('.algo-button');
    if (button) {
        draggedData = getAlgorithmDefinition(button.dataset.algo, button.dataset.action);
        draggedRecipeIndex = null;
        event.dataTransfer.effectAllowed = 'copy';
        button.classList.add('dragging');
        return;
    }

    const item = event.target.closest('.recipe-item');
    if (item) {
        draggedRecipeIndex = Number(item.dataset.index);
        draggedData = null;
        event.dataTransfer.effectAllowed = 'move';
        item.classList.add('dragging-item');
    }
}, true);

document.addEventListener('dragend', (event) => {
    const button = event.target.closest('.algo-button');
    if (button) button.classList.remove('dragging');

    const item = event.target.closest('.recipe-item');
    if (item) item.classList.remove('dragging-item');

    recipeContent.classList.remove('is-drop-target');
    document.querySelectorAll('.recipe-item').forEach((node) => {
        node.style.borderColor = '';
        node.style.backgroundColor = '';
    });

    draggedData = null;
    draggedRecipeIndex = null;
}, true);

recipeContent.addEventListener('dragover', (event) => {
    event.preventDefault();

    if (draggedData && draggedRecipeIndex === null) {
        event.dataTransfer.dropEffect = 'copy';
        recipeContent.classList.add('is-drop-target');
        return;
    }

    if (draggedRecipeIndex !== null) {
        event.dataTransfer.dropEffect = 'move';
        const target = event.target.closest('.recipe-item');
        document.querySelectorAll('.recipe-item').forEach((node) => {
            node.style.borderColor = '';
            node.style.backgroundColor = '';
        });
        if (target && Number(target.dataset.index) !== draggedRecipeIndex) {
            target.style.borderColor = '#f59e0b';
            target.style.backgroundColor = '#fff7ed';
        }
    }
}, true);

recipeContent.addEventListener('dragleave', (event) => {
    if (!recipeContent.contains(event.relatedTarget)) {
        recipeContent.classList.remove('is-drop-target');
    }
}, true);

recipeContent.addEventListener('drop', (event) => {
    event.preventDefault();
    event.stopPropagation();
    recipeContent.classList.remove('is-drop-target');

    if (draggedData && draggedRecipeIndex === null) {
        addToRecipe(draggedData);
    } else if (draggedRecipeIndex !== null) {
        const target = event.target.closest('.recipe-item');
        if (target) {
            const targetIndex = Number(target.dataset.index);
            if (targetIndex !== draggedRecipeIndex) {
                const moved = recipeList.splice(draggedRecipeIndex, 1)[0];
                const insertIndex = draggedRecipeIndex < targetIndex ? targetIndex - 1 : targetIndex;
                recipeList.splice(insertIndex, 0, moved);
                clearExecutionState(true);
                selectedStepIndex = insertIndex;
                updateRecipeDisplay();
                selectRecipeItem(insertIndex);
            }
        }
    }

    draggedData = null;
    draggedRecipeIndex = null;
}, true);

recipeContent.addEventListener('input', (event) => {
    const input = event.target.closest('.param-input');
    if (!input) return;
    const index = Number(input.dataset.index);
    const field = input.dataset.field;
    if (recipeList[index]) {
        recipeList[index].params[field] = input.value;
        clearExecutionState(true);
        updateTraceTabs();
        if (selectedStepIndex === index) renderPendingDetail(index);
    }
});

recipeContent.addEventListener('pointerdown', (event) => {
    const input = event.target.closest('.param-input');
    if (!input) return;
    const item = input.closest('.recipe-item');
    if (item) {
        item.draggable = false;
        item.classList.add('editing-param');
    }
    event.stopPropagation();
}, true);

recipeContent.addEventListener('click', (event) => {
    if (event.target.closest('.param-input')) {
        event.stopPropagation();
        return;
    }
}, true);

recipeContent.addEventListener('focusin', (event) => {
    const input = event.target.closest('.param-input');
    if (!input) return;
    const item = input.closest('.recipe-item');
    if (item) {
        item.draggable = false;
        item.classList.add('editing-param');
    }
});

recipeContent.addEventListener('focusout', (event) => {
    const input = event.target.closest('.param-input');
    if (!input) return;
    const item = input.closest('.recipe-item');
    if (item) {
        item.draggable = true;
        item.classList.remove('editing-param');
    }
});

recipeContent.addEventListener('click', (event) => {
    if (event.target.closest('.param-input')) return;

    const deleteButton = event.target.closest('.recipe-item-delete');
    if (deleteButton) {
        removeFromRecipe(Number(deleteButton.dataset.index));
        return;
    }

    const item = event.target.closest('.recipe-item');
    if (item) selectRecipeItem(Number(item.dataset.index));
});

document.getElementById('inputText').addEventListener('input', () => {
    clearExecutionState(true);
    updateTraceTabs();
    if (selectedStepIndex >= 0) selectRecipeItem(selectedStepIndex);
});

function renderAlgorithmList() {
    const root = document.getElementById('algorithmList');
    root.innerHTML = algorithmGroups.map((group) => `
        <div class="category-group">
            <div class="category-title">${escapeHtml(group.title)}</div>
            ${group.items.map((item) => `
                <button class="algo-button" type="button" draggable="true"
                    data-algo="${escapeHtml(item.algo)}" data-action="${escapeHtml(item.action)}">
                    <span>${escapeHtml(item.name)}</span>
                    <span class="algo-tag">${escapeHtml(item.short)}</span>
                </button>
            `).join('')}
        </div>
    `).join('');
}

function getAlgorithmDefinition(algo, action) {
    for (const group of algorithmGroups) {
        const found = group.items.find((item) => item.algo === algo && item.action === action);
        if (found) {
            return {
                algo: found.algo,
                action: found.action,
                name: found.name,
                short: found.short,
                fields: found.params.map((field) => ({ ...field }))
            };
        }
    }
    return null;
}

function addToRecipe(definition) {
    if (!definition) return;
    recipeList.push({
        algo: definition.algo,
        action: definition.action,
        name: definition.name,
        short: definition.short,
        fields: definition.fields,
        params: {}
    });
    selectedStepIndex = recipeList.length - 1;
    clearExecutionState(true);
    updateRecipeDisplay();
    selectRecipeItem(selectedStepIndex);
}

function removeFromRecipe(index) {
    recipeList.splice(index, 1);
    if (selectedStepIndex >= recipeList.length) selectedStepIndex = recipeList.length - 1;
    clearExecutionState(true);
    updateRecipeDisplay();
    updateTraceTabs();
    if (selectedStepIndex >= 0) selectRecipeItem(selectedStepIndex);
    else renderEmptyDetail();
}

function clearRecipe() {
    recipeList = [];
    selectedStepIndex = -1;
    clearExecutionState(true);
    updateRecipeDisplay();
    renderEmptyDetail();
    showStatus('', false, true);
}

function clearExecutionState(clearOutput) {
    executionTraces = [];
    if (clearOutput) document.getElementById('outputText').value = '';
}

function updateRecipeDisplay() {
    if (recipeList.length === 0) {
        recipeContent.innerHTML = '<div class="recipe-empty">将左侧算法拖到这里，组成完整的加密、解密、编码或哈希流程。</div>';
        return;
    }

    recipeContent.innerHTML = recipeList.map((item, index) => {
        const trace = executionTraces[index];
        const status = trace ? (trace.failed ? '失败' : '已执行') : '待执行';
        const selected = selectedStepIndex === index ? 'selected' : '';
        const executed = trace ? (trace.failed ? 'failed' : 'executed') : '';
        const paramHtml = item.fields.length > 0 ? `
            <div class="param-list">
                ${item.fields.map((field) => renderParamField(item, field, index)).join('')}
            </div>
        ` : '<div class="hint">此算法不需要额外参数。</div>';

        return `
            <div class="recipe-item ${selected} ${executed}" draggable="true" data-index="${index}">
                <div class="recipe-item-drag"></div>
                <div class="recipe-item-main">
                    <div class="recipe-item-top">
                        <div class="recipe-item-name">第 ${index + 1} 步：${escapeHtml(item.name)}</div>
                        <span class="recipe-item-status">${escapeHtml(status)}</span>
                    </div>
                    ${paramHtml}
                </div>
                <button class="recipe-item-delete" type="button" data-index="${index}" title="删除">×</button>
            </div>
        `;
    }).join('');
}

function renderParamField(item, field, index) {
    const value = item.params[field.id] || '';
    if (field.type === 'textarea') {
        return `
            <div class="param-field">
                <label>${escapeHtml(field.label)}</label>
                <textarea class="param-input recipe-param-textarea${field.compact ? ' compact-param-textarea' : ''}" draggable="false"
                    data-index="${index}" data-field="${escapeHtml(field.id)}"
                    placeholder="${escapeHtml(field.placeholder || '')}">${escapeHtml(value)}</textarea>
            </div>
        `;
    }

    return `
        <div class="param-field">
            <label>${escapeHtml(field.label)}</label>
            <input class="param-input" draggable="false" type="text"
                data-index="${index}" data-field="${escapeHtml(field.id)}"
                placeholder="${escapeHtml(field.placeholder || '')}"
                value="${escapeHtml(value)}">
        </div>
    `;
}

function selectRecipeItem(index) {
    if (index == null || index < 0 || index >= recipeList.length) {
        renderEmptyDetail();
        return;
    }

    selectedStepIndex = index;
    updateRecipeDisplay();
    updateTraceTabs();

    if (executionTraces[index]) {
        renderTraceDetail(executionTraces[index]);
    } else {
        renderPendingDetail(index);
    }
}

function updateTraceTabs() {
    if (recipeList.length === 0) {
        traceTabs.innerHTML = '';
        return;
    }

    traceTabs.innerHTML = recipeList.map((item, index) => {
        const trace = executionTraces[index];
        const active = selectedStepIndex === index ? 'active' : '';
        const failed = trace && trace.failed ? 'failed' : '';
        return `<button class="trace-tab ${active} ${failed}" type="button" onclick="selectRecipeItem(${index})">第 ${index + 1} 步 ${escapeHtml(item.short)}</button>`;
    }).join('');
}

function renderEmptyDetail() {
    traceTabs.innerHTML = '';
    detailContent.innerHTML = '<div class="detail-empty">执行处理链后，这里会显示每一个算法节点的详细计算过程。也可以先点击中间流程框中的节点查看算法说明。</div>';
}

function renderPendingDetail(index) {
    const item = recipeList[index];
    const originalInput = document.getElementById('inputText').value;
    const inputBeforeStep = estimateInputBeforeStep(index, originalInput);
    const pseudoTrace = buildTrace(item, index, inputBeforeStep, '执行后生成', buildPayload(item, inputBeforeStep), true);
    detailContent.innerHTML = renderTraceHtml({
        ...pseudoTrace,
        status: '待执行',
        summary: '当前显示的是按现有输入和参数推导出的过程预览。执行处理链后，本栏会替换成本步骤真实输出对应的完整记录。'
    });
}

function estimateInputBeforeStep(index, originalInput) {
    if (executionTraces.length > index) return executionTraces[index].input;
    if (executionTraces.length > 0 && executionTraces.length <= index) {
        return executionTraces[executionTraces.length - 1].output;
    }
    return index === 0 ? originalInput : '执行后由上一算法输出';
}

function renderTraceDetail(trace) {
    detailContent.innerHTML = renderTraceHtml(trace);
}

function renderTraceHtml(trace) {
    return `
        <div class="trace-title">
            <div>
                <h2>第 ${trace.step} 步：${escapeHtml(trace.name)}</h2>
                <p>${escapeHtml(trace.summary)}</p>
            </div>
            <span class="trace-badge ${trace.failed ? 'failed' : (trace.status === '已执行' ? 'success' : '')}">${escapeHtml(trace.status)}</span>
        </div>
        ${trace.sections.map(renderTraceSection).join('')}
    `;
}

function renderTraceSection(section) {
    const rows = section.rows ? section.rows.map(([label, value]) => `
        <div class="trace-row">
            <div class="trace-label">${escapeHtml(label)}</div>
            <div class="trace-value">${escapeHtml(value)}</div>
        </div>
    `).join('') : '';

    const lines = section.lines ? `
        <ol class="trace-list">
            ${section.lines.map((line) => `<li>${escapeHtml(line)}</li>`).join('')}
        </ol>
    ` : '';

    const code = section.code ? `<pre class="trace-code">${escapeHtml(section.code)}</pre>` : '';

    return `
        <section class="trace-section">
            <h3>${escapeHtml(section.title)}</h3>
            <div class="trace-section-body">
                ${rows}
                ${lines}
                ${code}
            </div>
        </section>
    `;
}

async function executeRecipe() {
    const inputText = document.getElementById('inputText');
    const outputText = document.getElementById('outputText');

    if (recipeList.length === 0) {
        showFailure(0, '执行前检查', '请先添加算法到流程框');
        return;
    }

    executionTraces = [];
    outputText.value = '';
    updateTraceTabs();
    updateRecipeDisplay();
    showStatus('正在逐步执行处理链...', false);

    let currentData = inputText.value;

    for (let i = 0; i < recipeList.length; i++) {
        const item = recipeList[i];
        const missingParam = findMissingParam(item);
        if (missingParam) {
            const reason = `第 ${i + 1} 步缺少参数：${missingParam}`;
            const trace = buildFailureTrace(item, i, currentData, reason);
            executionTraces[i] = trace;
            selectedStepIndex = i;
            updateRecipeDisplay();
            updateTraceTabs();
            renderTraceDetail(trace);
            showFailure(i + 1, item.name, reason);
            return;
        }

        const stepInput = String(currentData);
        const payload = buildPayload(item, stepInput);

        try {
            const response = await fetch('/api/crypto', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });
            const result = await response.json();

            if (!response.ok || result.status !== 200) {
                const errorMsg = getErrorMessage(result.message || '操作失败');
                const trace = buildFailureTrace(item, i, stepInput, errorMsg);
                executionTraces[i] = trace;
                selectedStepIndex = i;
                updateRecipeDisplay();
                updateTraceTabs();
                renderTraceDetail(trace);
                showFailure(i + 1, item.name, errorMsg);
                return;
            }

            const stepOutput = result.data == null ? '' : String(result.data);
            executionTraces[i] = buildTrace(item, i, stepInput, stepOutput, payload, false);
            currentData = stepOutput;
            selectedStepIndex = i;
            updateRecipeDisplay();
            updateTraceTabs();
        } catch (error) {
            const trace = buildFailureTrace(item, i, stepInput, '无法连接到服务器或服务器返回异常');
            executionTraces[i] = trace;
            selectedStepIndex = i;
            updateRecipeDisplay();
            updateTraceTabs();
            renderTraceDetail(trace);
            showFailure(i + 1, item.name, '无法连接到服务器');
            console.error(error);
            return;
        }
    }

    outputText.value = String(currentData);
    selectedStepIndex = 0;
    updateRecipeDisplay();
    updateTraceTabs();
    renderTraceDetail(executionTraces[0]);
    showStatus(`成功执行 ${recipeList.length} 步处理。点击任意步骤可查看该算法的详细过程。`, false);
}

function buildPayload(item, data) {
    return {
        algorithm: item.algo,
        action: item.action,
        data: data,
        key: item.params.key || '',
        public_key: item.params.public_key || '',
        private_key: item.params.private_key || '',
        signature: item.params.signature || ''
    };
}

function findMissingParam(item) {
    for (const field of item.fields) {
        if (field.required && !(item.params[field.id] || '').trim()) return field.label;
    }
    return '';
}

function showFailure(stepIndex, stepName, reason) {
    const stepLabel = stepIndex > 0 ? `第 ${stepIndex} 步（${stepName}）` : stepName;
    document.getElementById('outputText').value = `执行失败\n失败步骤: ${stepLabel}\n失败原因: ${reason}`;
    showStatus(`${stepLabel}失败：${reason}`, true);
}

function showStatus(message, isError = false, hide = false) {
    const statusBar = document.getElementById('statusBar');
    if (hide || !message) {
        statusBar.className = 'status-bar hidden';
        statusBar.textContent = '';
        return;
    }
    statusBar.textContent = message;
    statusBar.className = isError ? 'status-bar error' : 'status-bar success';
}

function copyOutput() {
    const outputText = document.getElementById('outputText');
    copyPlainText(outputText.value);
    showStatus('最终输出已复制到剪贴板。', false);
}

async function generateTestKeys() {
    showStatus('正在生成 RSA、ECC-160、ECDSA-160 测试密钥...', false);
    try {
        const response = await fetch('/api/generate_keys');
        const result = await response.json();
        if (!response.ok || result.status !== 200) {
            showStatus(result.message || '生成测试密钥失败', true);
            return;
        }
        generatedKeyData = result.data || {};
        renderKeyModal(generatedKeyData);
        document.getElementById('keyModal').classList.remove('hidden');
        showStatus('测试密钥已生成，可复制或填入当前选中节点。', false);
    } catch (error) {
        console.error(error);
        showStatus('无法连接到 /api/generate_keys', true);
    }
}

function closeKeyModal() {
    document.getElementById('keyModal').classList.add('hidden');
}

function renderKeyModal(data) {
    const groups = [
        { id: 'rsa_1024', title: 'RSA-1024：用于 RSA-OAEP 加解密、RSA-SHA1 签名验签' },
        { id: 'ecc_160', title: 'ECC-160：用于 ECC-160 混合加密 / 解密' },
        { id: 'ecdsa_160', title: 'ECDSA-160：用于 ECDSA-160 签名 / 验签' }
    ];
    const html = groups.map((group) => {
        const pair = data[group.id] || {};
        return `
            <section class="key-group">
                <div class="key-group-title">${escapeHtml(group.title)}</div>
                <div class="key-grid">
                    ${renderKeyField(group.id, 'public', '公钥', pair.public || '')}
                    ${renderKeyField(group.id, 'private', '私钥', pair.private || '')}
                </div>
            </section>
        `;
    }).join('');
    document.getElementById('keyModalContent').innerHTML = html;
}

function renderKeyField(groupId, keyType, label, value) {
    return `
        <div class="key-field">
            <label>${escapeHtml(label)}</label>
            <textarea class="key-textarea" readonly>${escapeHtml(value)}</textarea>
            <div class="key-actions">
                <button class="key-action-button" type="button" onclick="copyGeneratedKey('${groupId}', '${keyType}')">复制${escapeHtml(label)}</button>
                <button class="key-action-button" type="button" onclick="fillSelectedKey('${groupId}', '${keyType}')">填入当前节点</button>
            </div>
        </div>
    `;
}

function copyGeneratedKey(groupId, keyType) {
    const value = generatedKeyData[groupId] && generatedKeyData[groupId][keyType];
    if (!value) {
        showStatus('没有可复制的密钥内容。', true);
        return;
    }
    copyPlainText(value);
    showStatus('密钥已复制到剪贴板。', false);
}

function fillSelectedKey(groupId, keyType) {
    const value = generatedKeyData[groupId] && generatedKeyData[groupId][keyType];
    const field = keyType === 'public' ? 'public_key' : 'private_key';
    if (!value) {
        showStatus('没有可填入的密钥内容。', true);
        return;
    }
    if (selectedStepIndex < 0 || !recipeList[selectedStepIndex]) {
        showStatus('请先选中一个需要公钥或私钥的处理链节点。', true);
        return;
    }
    const item = recipeList[selectedStepIndex];
    if (!isKeyCompatible(item, groupId)) {
        showStatus(`当前节点 ${item.name} 不能使用 ${groupId} 密钥。`, true);
        return;
    }
    if (!item.fields.some((entry) => entry.id === field)) {
        showStatus(`当前选中节点不需要 ${field}。`, true);
        return;
    }
    item.params[field] = value;
    clearExecutionState(true);
    updateRecipeDisplay();
    selectRecipeItem(selectedStepIndex);
    showStatus(`已将 ${groupId} 的${keyType === 'public' ? '公钥' : '私钥'}填入当前节点。`, false);
}

function isKeyCompatible(item, groupId) {
    return (keyCompatibility[item.algo] || []).includes(groupId);
}

function copyPlainText(value) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(value).catch(() => fallbackCopyPlainText(value));
    } else {
        fallbackCopyPlainText(value);
    }
}

function fallbackCopyPlainText(value) {
    const textarea = document.createElement('textarea');
    textarea.value = value;
    textarea.style.position = 'fixed';
    textarea.style.left = '-9999px';
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    document.body.removeChild(textarea);
}

function buildFailureTrace(item, index, input, reason) {
    return {
        step: index + 1,
        name: item.name,
        status: '失败',
        failed: true,
        input,
        output: '',
        summary: '该步骤执行失败，下面保留失败时的输入、参数和错误原因，便于定位是哪一步的数据格式或密钥不匹配。',
        sections: [
            {
                title: '失败位置',
                rows: [
                    ['算法', item.name],
                    ['动作', item.action],
                    ['失败原因', reason]
                ]
            },
            {
                title: '进入本算法的输入',
                rows: [
                    ['输入字符长度', `${String(input).length} 个字符`],
                    ['输入 UTF-8 字节', `${bytesFromText(input).length} 字节`],
                    ['输入内容', displayText(input)]
                ],
                code: bytesToGroupedHex(bytesFromText(input), 16)
            },
            {
                title: '本算法参数',
                rows: paramRows(item)
            }
        ]
    };
}

function buildTrace(item, index, input, output, payload, previewOnly) {
    const base = {
        step: index + 1,
        name: item.name,
        status: previewOnly ? '待执行' : '已执行',
        failed: false,
        input,
        output,
        summary: '',
        sections: []
    };

    if (item.algo === 'base64') return buildBase64Trace(base, item, input, output);
    if (item.algo === 'utf8') return buildUtf8Trace(base, item, input, output);
    if (['sha1', 'sha256', 'sha3', 'ripemd160'].includes(item.algo)) return buildHashTrace(base, item, input, output);
    if (['hmac_sha1', 'hmac_sha256'].includes(item.algo)) return buildHmacTrace(base, item, input, output, payload.key);
    if (item.algo === 'pbkdf2') return buildPbkdf2Trace(base, item, input, output, payload.key);
    if (item.algo === 'aes') return buildAesTrace(base, item, input, output, payload.key);
    if (item.algo === 'sm4') return buildSm4Trace(base, item, input, output, payload.key);
    if (item.algo === 'rc6') return buildRc6Trace(base, item, input, output, payload.key);
    if (item.algo === 'rsa1024') return buildRsaTrace(base, item, input, output, payload);
    if (item.algo === 'ecc160') return buildEcc160Trace(base, item, input, output, payload);
    if (item.algo === 'rsa_sha1') return buildRsaSha1Trace(base, item, input, output, payload);
    if (item.algo === 'ecdsa160') return buildEcdsaTrace(base, item, input, output, payload);

    base.summary = '该算法暂无专门说明，仍展示本步输入、参数和输出。';
    base.sections = commonIoSections(item, input, output);
    return base;
}

function commonIoSections(item, input, output) {
    return [
        {
            title: '本步输入',
            rows: [
                ['输入字符长度', `${String(input).length} 个字符`],
                ['输入 UTF-8 字节数', `${bytesFromText(input).length} 字节`],
                ['输入内容', displayText(input)]
            ],
            code: bytesToGroupedHex(bytesFromText(input), 16)
        },
        { title: '本步参数', rows: paramRows(item) },
        {
            title: '本步输出',
            rows: [
                ['输出字符长度', `${String(output).length} 个字符`],
                ['输出内容', displayText(output)]
            ]
        }
    ];
}

function buildBase64Trace(base, item, input, output) {
    const isEncode = item.action === 'encode';
    const inputBytes = isEncode ? bytesFromText(input) : safeBase64ToBytes(input);
    const cleanInput = String(input).replace(/\s+/g, '');
    const groups = isEncode ? base64EncodeGroups(inputBytes) : base64DecodeGroups(cleanInput);
    const padding = isEncode ? ((3 - (inputBytes.length % 3)) % 3) : (cleanInput.endsWith('==') ? 2 : (cleanInput.endsWith('=') ? 1 : 0));

    base.summary = isEncode
        ? 'Base64 编码把输入 UTF-8 字节按 3 字节一组拼成 24 位，再切成 4 个 6 位索引并映射到 Base64 字符表。'
        : 'Base64 解码把每 4 个字符还原成 24 位二进制，再按 8 位切回原始字节，最后按 UTF-8 解码为文本。';

    base.sections = [
        {
            title: isEncode ? '输入字节化' : '输入规范化',
            rows: isEncode ? [
                ['原始输入', displayText(input)],
                ['UTF-8 字节数', `${inputBytes.length} 字节`],
                ['字节 Hex', bytesToHex(inputBytes)]
            ] : [
                ['Base64 输入', displayText(input)],
                ['去除空白后长度', `${cleanInput.length} 个字符`],
                ['填充字符数量', `${padding} 个 "="`],
                ['解码后字节数', `${inputBytes.length} 字节`]
            ],
            code: isEncode ? bytesToGroupedBinary(inputBytes, 3) : bytesToGroupedHex(inputBytes, 16)
        },
        {
            title: '逐组变换',
            lines: [
                'Base64 字符表索引范围为 0 到 63，每个输出字符承载 6 bit 信息。',
                isEncode ? '编码时每 3 个输入字节组成 24 bit，不足 3 字节时右侧补 0 bit。' : '解码时每 4 个 Base64 字符组成 24 bit，遇到 "=" 表示最后的补位字节需要丢弃。',
                `本步填充数量：${padding}。`
            ],
            code: groups.join('\n')
        },
        {
            title: '本步输出',
            rows: [
                ['输出内容', displayText(output)],
                ['输出字符长度', `${String(output).length} 个字符`]
            ]
        }
    ];
    return base;
}

function buildUtf8Trace(base, item, input, output) {
    const isEncode = item.action === 'encode';
    const inputBytes = isEncode ? bytesFromText(input) : hexToBytes(input);
    const charRows = isEncode ? describeUtf8Characters(input) : describeUtf8Decode(inputBytes);

    base.summary = isEncode
        ? 'UTF-8 编码按 Unicode 码点大小选择 1 到 4 字节格式，并把字节结果展示成十六进制串。'
        : 'UTF-8 解码先把十六进制每两位还原为一个字节，再根据前导位模式识别 1 到 4 字节字符。';

    base.sections = [
        {
            title: isEncode ? '字符到码点' : '十六进制到字节',
            rows: isEncode ? [
                ['原始输入', displayText(input)],
                ['字符数量', `${Array.from(String(input)).length} 个 Unicode 字符`],
                ['UTF-8 字节数', `${inputBytes.length} 字节`]
            ] : [
                ['Hex 输入', displayText(input)],
                ['Hex 对数量', `${Math.floor(String(input).replace(/\s+/g, '').length / 2)} 组`],
                ['还原字节数', `${inputBytes.length} 字节`]
            ],
            code: charRows.join('\n')
        },
        {
            title: '字节序列',
            rows: [
                ['Hex 字节', bytesToHex(inputBytes)],
                ['Binary 字节', bytesToBinary(inputBytes)]
            ]
        },
        {
            title: '本步输出',
            rows: [
                ['输出内容', displayText(output)],
                ['输出长度', `${String(output).length} 个字符`]
            ]
        }
    ];
    return base;
}

function buildHashTrace(base, item, input, output) {
    const bytes = bytesFromText(input);
    const lower = item.algo.toLowerCase();
    const digestBits = lower === 'sha256' || lower === 'sha3' ? 256 : 160;
    const isSha3 = lower === 'sha3';
    const blockSize = isSha3 ? 136 : 64;
    const padded = isSha3 ? sha3Padding(bytes, 136) : shaPadding(bytes, 64, 8, lower === 'ripemd160');
    const detail = lower === 'sha1' ? sha1DetailedTrace(bytes)
        : lower === 'sha256' ? sha256DetailedTrace(bytes)
        : lower === 'sha3' ? sha3DetailedTrace(bytes)
        : ripemd160DetailedTrace(bytes);

    base.summary = `${item.name} 的过程已按当前输入展开：先转 UTF-8 字节，再按算法填充、分块，并展示消息字、轮函数输入输出和最终摘要。`;
    base.sections = [
        {
            title: '输入字节与填充结果',
            rows: [
                ['原始输入', displayText(input)],
                ['UTF-8 字节数', `${bytes.length} 字节，即 ${bytes.length * 8} bit`],
                ['分块大小', `${blockSize} 字节`],
                ['填充后长度', `${padded.length} 字节，共 ${Math.ceil(padded.length / blockSize)} 块`],
                ['输出摘要长度', `${digestBits} bit / ${digestBits / 4} 个十六进制字符`]
            ],
            code: bytesToGroupedHex(padded, blockSize)
        },
        {
            title: detail.scheduleTitle,
            lines: detail.scheduleLines,
            code: detail.scheduleCode
        },
        {
            title: detail.roundTitle,
            lines: detail.roundLines,
            code: detail.roundCode
        },
        {
            title: '本步输出',
            rows: [
                ['后端实际摘要 Hex', displayText(output)],
                ['前端过程推导摘要', detail.finalDigest || '该算法只展示中间结构，不在前端重复完整实现最终摘要'],
                ['是否一致', detail.finalDigest ? (String(output).toLowerCase() === detail.finalDigest.toLowerCase() ? '一致' : '不一致，请检查后端实现或编码差异') : '未做最终重复校验']
            ]
        }
    ];
    return base;
}

function buildHmacTrace(base, item, input, output, key) {
    const hashName = item.algo === 'hmac_sha1' ? 'SHA1' : 'SHA256';
    const digestBits = item.algo === 'hmac_sha1' ? 160 : 256;
    const blockSize = 64;
    const keyBytes = bytesFromText(key);
    const messageBytes = bytesFromText(input);
    const normalized = keyBytes.length <= blockSize ? rightPadBytes(keyBytes, blockSize, 0) : [];
    const ipad = normalized.length ? normalized.map((byte) => byte ^ 0x36) : [];
    const opad = normalized.length ? normalized.map((byte) => byte ^ 0x5c) : [];

    base.summary = `HMAC-${hashName} 先把密钥规范到哈希块大小，再分别构造内层和外层输入；这里把 K0、ipad/opad 异或结果、两层输入结构都展开。`;
    base.sections = [
        {
            title: '消息与密钥字节',
            rows: [
                ['消息输入', displayText(input)],
                ['消息 UTF-8 字节数', `${messageBytes.length} 字节`],
                ['HMAC 密钥', displayText(key)],
                ['密钥 UTF-8 字节数', `${keyBytes.length} 字节`],
                ['哈希块大小', `${blockSize} 字节`]
            ],
            code: `消息字节:\n${bytesToGroupedHex(messageBytes, 16)}\n\n密钥字节:\n${bytesToGroupedHex(keyBytes, 16)}`
        },
        {
            title: '密钥规范化与异或',
            lines: [
                `如果密钥长度超过 ${blockSize} 字节，先做 ${hashName}(key)，把摘要作为新密钥。`,
                `如果密钥长度不足 ${blockSize} 字节，在右侧补 0x00 到 ${blockSize} 字节，得到 K0。`,
                'ipad 是 0x36 重复 64 次，opad 是 0x5c 重复 64 次。',
                '内层输入 = (K0 xor ipad) || message；外层输入 = (K0 xor opad) || innerDigest。'
            ],
            code: normalized.length
                ? `K0:\n${bytesToGroupedHex(normalized, 16)}\n\nK0 xor ipad:\n${bytesToGroupedHex(ipad, 16)}\n\nK0 xor opad:\n${bytesToGroupedHex(opad, 16)}\n\n内层哈希输入长度: ${ipad.length + messageBytes.length} 字节`
                : `密钥超过 ${blockSize} 字节，后端会先计算 ${hashName}(key) 作为 K0，再进行 ipad/opad 异或。`
        },
        {
            title: '两层哈希公式',
            lines: [
                `innerDigest = ${hashName}((K0 xor ipad) || message)。`,
                `HMAC = ${hashName}((K0 xor opad) || innerDigest)。`,
                '因为最终不是直接 Hash(key || message)，所以可以抵抗普通 Merkle-Damgard 哈希的长度扩展攻击。'
            ]
        },
        {
            title: '本步输出',
            rows: [
                ['认证码长度', `${digestBits} bit / ${digestBits / 4} 个十六进制字符`],
                ['HMAC Hex', displayText(output)]
            ]
        }
    ];
    return base;
}

function buildPbkdf2Trace(base, item, input, output, salt) {
    const passwordBytes = bytesFromText(input);
    const saltBytes = bytesFromText(salt);
    base.summary = 'PBKDF2 使用密码、Salt 和大量迭代的 HMAC 来派生密钥。本项目后端使用 PBKDF2-HMAC-SHA256，迭代次数为 100000 次。';
    base.sections = [
        {
            title: '输入与参数',
            rows: [
                ['密码输入', displayText(input)],
                ['密码字节数', `${passwordBytes.length} 字节`],
                ['Salt', displayText(salt)],
                ['Salt 字节数', `${saltBytes.length} 字节`],
                ['PRF', 'HMAC-SHA256'],
                ['迭代次数 c', '100000'],
                ['派生长度 dkLen', '32 字节 / 256 bit']
            ],
            code: `密码字节:\n${bytesToGroupedHex(passwordBytes, 16)}\n\nSalt 字节:\n${bytesToGroupedHex(saltBytes, 16)}`
        },
        {
            title: '分块与迭代',
            lines: [
                'SHA256 的 HMAC 输出 hLen=32 字节，本项目 dkLen=32 字节，因此只需要计算第 1 个块 T1。',
                '块编号使用 32 位大端整数 INT(1)=00 00 00 01。',
                'U1 = PRF(password, salt || INT(1))。',
                'U2 = PRF(password, U1)，U3 = PRF(password, U2)，一直迭代到 U100000。',
                'T1 = U1 xor U2 xor ... xor U100000。每一字节位置独立异或，最后得到派生密钥。'
            ],
            code: `salt || INT(1):\n${bytesToGroupedHex([...saltBytes, 0x00, 0x00, 0x00, 0x01], 16)}`
        },
        {
            title: '本步输出',
            rows: [
                ['派生密钥 Hex', displayText(output)],
                ['输出长度', `${String(output).length / 2} 字节 / ${String(output).length} 个十六进制字符`]
            ]
        }
    ];
    return base;
}

function buildAesTrace(base, item, input, output, key) {
    const isEncrypt = item.action === 'encrypt';
    const keyBytes = normalize16ByteKey(key);
    const inputBytes = isEncrypt ? bytesFromText(input) : safeBase64ToBytes(input);
    const workingBytes = isEncrypt ? pkcs7Pad(inputBytes, 16) : inputBytes;
    const outputBytes = isEncrypt ? safeBase64ToBytes(output) : bytesFromText(output);
    const firstBlock = workingBytes.slice(0, 16);
    const aes = firstBlock.length === 16 ? aesFirstBlockTrace(firstBlock, keyBytes, isEncrypt) : { keySchedule: '', rounds: '输入不足 16 字节，无法展示 AES 首块轮状态。' };

    base.summary = 'AES-128-ECB 使用 16 字节分组和 16 字节密钥。本栏按当前输入和密钥展开首个分组的密钥扩展、状态矩阵、每轮 SubBytes/ShiftRows/MixColumns/AddRoundKey 或逆变换。';
    base.sections = [
        {
            title: '输入、填充与密钥',
            rows: [
                ['动作', isEncrypt ? '加密' : '解密'],
                ['本步输入', displayText(input)],
                ['输入字节数', `${inputBytes.length} 字节`],
                ['密钥规则', 'UTF-8 后不足 16 字节右侧补 00，超过 16 字节截断'],
                ['实际密钥', bytesToHex(keyBytes)],
                ['ECB 特点', '每个 16 字节分组独立处理，不使用 IV']
            ],
            code: bytesToGroupedHex(workingBytes, 16)
        },
        {
            title: isEncrypt ? 'PKCS#7 填充和首个明文块' : 'Base64 解码和首个密文块',
            rows: isEncrypt ? [
                ['原始明文字节', `${inputBytes.length} 字节`],
                ['填充后字节', `${workingBytes.length} 字节`],
                ['填充值', `0x${hexByte(workingBytes[workingBytes.length - 1] || 16)}`]
            ] : [
                ['密文字节', `${inputBytes.length} 字节`],
                ['密文分组数', `${Math.ceil(inputBytes.length / 16)} 组`],
                ['解密结束', '最后一步执行 PKCS#7 去填充']
            ],
            code: `首个分组:\n${bytesToGroupedHex(firstBlock, 16)}`
        },
        {
            title: 'AES-128 密钥扩展',
            lines: [
                '16 字节主密钥先拆成 W0-W3 四个 32 位字。',
                '每逢 i 是 4 的倍数，先 RotWord，再 SubWord，再异或 Rcon。',
                '最终生成 44 个字，也就是 11 个轮密钥，每个轮密钥 16 字节。'
            ],
            code: aes.keySchedule
        },
        {
            title: isEncrypt ? '首个分组加密轮状态' : '首个分组解密轮状态',
            lines: [
                '状态矩阵按列存放 16 个字节，页面中每行显示一个 AES 行。',
                isEncrypt ? '第 1-9 轮包含 SubBytes、ShiftRows、MixColumns、AddRoundKey；第 10 轮没有 MixColumns。' : '解密从最后一轮密钥开始，依次做 InvShiftRows、InvSubBytes、AddRoundKey、InvMixColumns。',
                'GF(2^8) 乘法使用不可约多项式 x^8+x^4+x^3+x+1，对应常量 0x1b。'
            ],
            code: aes.rounds
        },
        {
            title: '本步输出',
            rows: isEncrypt ? [
                ['密文字节数', `${outputBytes.length} 字节`],
                ['密文 Base64', displayText(output)]
            ] : [
                ['去填充后明文字节', `${outputBytes.length} 字节`],
                ['明文输出', displayText(output)]
            ],
            code: bytesToGroupedHex(outputBytes, 16)
        }
    ];
    return base;
}

function buildSm4Trace(base, item, input, output, key) {
    const isEncrypt = item.action === 'encrypt';
    const keyBytes = normalize16ByteKey(key);
    const inputBytes = isEncrypt ? bytesFromText(input) : safeBase64ToBytes(input);
    const workingBytes = isEncrypt ? pkcs7Pad(inputBytes, 16) : inputBytes;
    const outputBytes = isEncrypt ? safeBase64ToBytes(output) : bytesFromText(output);
    const firstBlock = workingBytes.slice(0, 16);
    const sm4 = firstBlock.length === 16 ? sm4FirstBlockTrace(firstBlock, keyBytes, isEncrypt) : { keySchedule: '', rounds: '输入不足 16 字节，无法展示 SM4 首块轮状态。' };

    base.summary = 'SM4-ECB 使用 128 bit 密钥和 128 bit 分组。这里按当前密钥生成 32 个轮密钥，并把首个分组 X0-X35 的每轮 T 变换展开。';
    base.sections = [
        {
            title: '输入与密钥',
            rows: [
                ['动作', isEncrypt ? '加密' : '解密'],
                ['本步输入', displayText(input)],
                ['输入字节数', `${inputBytes.length} 字节`],
                ['分组前处理', isEncrypt ? `按 PKCS#7 补到 ${workingBytes.length} 字节，补充值 0x${hexByte(workingBytes[workingBytes.length - 1] || 16)}` : 'Base64 解码后按 16 字节分组，末尾去除填充'],
                ['实际密钥', bytesToHex(keyBytes)],
                ['ECB 特点', '每个 16 字节分组独立处理，不使用 IV']
            ],
            code: bytesToGroupedHex(workingBytes, 16)
        },
        {
            title: 'SM4 密钥扩展',
            lines: [
                '主密钥 MK0-MK3 先和固定参数 FK 异或得到 K0-K3。',
                '第 i 个轮密钥 rki = K[i] xor T\'(K[i+1] xor K[i+2] xor K[i+3] xor CK[i])。',
                'T\' = S 盒替换 tau 后接线性变换 L\'：B xor (B<<<13) xor (B<<<23)。',
                '加密使用 rk0 到 rk31，解密使用 rk31 到 rk0。'
            ],
            code: sm4.keySchedule
        },
        {
            title: isEncrypt ? '首个分组加密 32 轮' : '首个分组解密 32 轮',
            lines: [
                '每个分组被拆成 X0、X1、X2、X3 四个 32 位大端字。',
                '第 i 轮：X[i+4] = X[i] xor T(X[i+1] xor X[i+2] xor X[i+3] xor rk[i])。',
                'T = S 盒替换 tau 后接线性变换 L：B xor (B<<<2) xor (B<<<10) xor (B<<<18) xor (B<<<24)。',
                '最后反序输出 X35、X34、X33、X32。'
            ],
            code: sm4.rounds
        },
        {
            title: '本步输出',
            rows: isEncrypt ? [
                ['密文字节数', `${outputBytes.length} 字节`],
                ['密文 Base64', displayText(output)]
            ] : [
                ['明文字节数', `${outputBytes.length} 字节`],
                ['明文输出', displayText(output)]
            ],
            code: bytesToGroupedHex(outputBytes, 16)
        }
    ];
    return base;
}

function buildRc6Trace(base, item, input, output, key) {
    const isEncrypt = item.action === 'encrypt';
    const keyBytes = normalize16ByteKey(key);
    const schedule = rc6KeySchedule(keyBytes);
    const inputBytes = isEncrypt ? bytesFromText(input) : safeBase64ToBytes(input);
    const workingBytes = isEncrypt ? pkcs7Pad(inputBytes, 16) : inputBytes;
    const outputBytes = isEncrypt ? safeBase64ToBytes(output) : bytesFromText(output);
    const firstBlock = workingBytes.slice(0, 16);
    const roundTrace = firstBlock.length === 16
        ? (isEncrypt ? rc6EncryptRoundTrace(firstBlock, schedule.S) : rc6DecryptRoundTrace(firstBlock, schedule.S))
        : '输入不足一个完整 RC6 分组，无法展示轮状态。';

    base.summary = 'RC6 使用 128 bit 分组，内部把每组拆成 4 个 32 位小端字 A、B、C、D，通过乘法、异或、循环移位和模 2^32 加法完成 20 轮变换。';
    base.sections = [
        {
            title: '输入、填充与密钥',
            rows: [
                ['动作', isEncrypt ? '加密' : '解密'],
                ['本步输入', displayText(input)],
                ['输入字节数', `${inputBytes.length} 字节`],
                ['分组大小', '16 字节 / 4 个 32 位字'],
                ['密钥规则', 'UTF-8 后不足 16 字节右侧补 00，超过 16 字节截断'],
                ['实际密钥 Hex', bytesToHex(keyBytes)]
            ],
            code: bytesToGroupedHex(workingBytes, 16)
        },
        {
            title: '密钥扩展',
            rows: [
                ['轮数 r', '20'],
                ['字长 w', '32 bit'],
                ['常量 P32', '0xB7E15163'],
                ['常量 Q32', '0x9E3779B9'],
                ['S 表长度', `${schedule.S.length} 个 32 位字`],
                ['混合迭代次数', `${schedule.v} 次 = 3 * max(c, 44)`]
            ],
            code: `初始 L（小端 32 位字）:\n${schedule.initialL.map(hexWord).join(' ')}\n\n混合过程:\n${schedule.samples.join('\n')}\n\n最终 S 表:\n${wordsToLines(schedule.S, 4)}`
        },
        {
            title: isEncrypt ? '首个分组 20 轮加密' : '首个分组 20 轮解密',
            lines: [
                '所有加法、减法都按 2^32 取模，只保留低 32 位。',
                '循环移位 ROTL/ROTR 的位数取低 5 位，即移动量 mod 32。',
                isEncrypt ? '每轮先由 B、D 计算 t 和 u，再分别更新 A、C，最后轮换寄存器。' : '解密先逆向轮换寄存器，再按相反方向减轮密钥、循环右移并异或 t/u。'
            ],
            code: roundTrace
        },
        {
            title: '本步输出',
            rows: isEncrypt ? [
                ['密文字节数', `${outputBytes.length} 字节`],
                ['密文 Base64', displayText(output)]
            ] : [
                ['去填充后明文字节', `${outputBytes.length} 字节`],
                ['明文输出', displayText(output)]
            ],
            code: bytesToGroupedHex(outputBytes, 16)
        }
    ];
    return base;
}

function buildRsaTrace(base, item, input, output, payload) {
    const isEncrypt = item.action === 'encrypt';
    const messageBytes = isEncrypt ? bytesFromText(input) : safeBase64ToBytes(input);
    const keyText = isEncrypt ? payload.public_key : payload.private_key;
    const outputBytes = isEncrypt ? safeBase64ToBytes(output) : bytesFromText(output);

    base.summary = isEncrypt
        ? 'RSA-1024 OAEP 加密先对明文做 OAEP 随机填充，再把填充块视为整数 m，计算 c = m^e mod n。'
        : 'RSA-1024 OAEP 解密先做 RSA 私钥指数运算 m = c^d mod n，再校验并移除 OAEP 掩码和填充。';

    base.sections = [
        {
            title: '输入与密钥',
            rows: [
                ['动作', isEncrypt ? '加密' : '解密'],
                ['输入内容', displayText(input)],
                ['输入字节数', `${messageBytes.length} 字节`],
                ['密钥类型', isEncrypt ? 'RSA 公钥 PEM' : 'RSA 私钥 PEM'],
                ['密钥文本长度', `${String(keyText).length} 个字符`],
                ['模数长度', '1024 bit / 128 字节']
            ],
            code: bytesToGroupedHex(messageBytes, 16)
        },
        {
            title: isEncrypt ? 'OAEP 填充' : 'OAEP 去填充',
            lines: isEncrypt ? [
                'PyCryptodome 的 PKCS1_OAEP 默认使用 SHA1，因此 hLen=20 字节。',
                '1024 bit RSA 的 k=128 字节，OAEP 可加密最大明文长度为 k - 2*hLen - 2 = 86 字节。',
                '计算 lHash = SHA1(label)，本项目 label 为空串。',
                '构造 DB = lHash || PS || 0x01 || message，其中 PS 是若干 0x00。',
                '随机生成 20 字节 seed，用 MGF1(seed) 掩码 DB，再用 MGF1(maskedDB) 掩码 seed。',
                '编码块 EM = 0x00 || maskedSeed || maskedDB，长度固定为 128 字节。'
            ] : [
                'Base64 输入先解码为 128 字节密文块。',
                '私钥指数运算得到 EM 后，拆分为 0x00 || maskedSeed || maskedDB。',
                '用 MGF1(maskedDB) 还原 seed，再用 MGF1(seed) 还原 DB。',
                '校验 DB 开头的 lHash 是否等于 SHA1(label)，再找到 0x01 分隔符。',
                '0x01 之后的字节就是原始明文。校验失败会报解密失败。'
            ]
        },
        {
            title: 'RSA 模幂运算',
            lines: isEncrypt ? [
                '把 OAEP 编码块 EM 按大端序看成整数 m，要求 0 <= m < n。',
                '使用公钥指数 e 和模数 n 计算 c = m^e mod n。',
                '实现通常用平方-乘法或蒙哥马利模乘，每一步乘法后都对 n 取模。',
                '结果 c 再编码为固定 128 字节，并用 Base64 展示。'
            ] : [
                '把密文块按大端序看成整数 c，要求 0 <= c < n。',
                '使用私钥指数 d 和模数 n 计算 m = c^d mod n。',
                'CRT 优化会分别在 p、q 下取模计算，再用中国剩余定理合并。',
                'm 转回 128 字节编码块后继续做 OAEP 校验和去掩码。'
            ]
        },
        {
            title: '本步输出',
            rows: isEncrypt ? [
                ['密文字节数', `${outputBytes.length} 字节`],
                ['密文 Base64', displayText(output)]
            ] : [
                ['明文字节数', `${outputBytes.length} 字节`],
                ['明文输出', displayText(output)]
            ],
            code: bytesToGroupedHex(outputBytes, 16)
        }
    ];
    return base;
}

function buildEcc160Trace(base, item, input, output, payload) {
    const isEncrypt = item.action === 'encrypt';
    const decodedPayload = isEncrypt ? parseEcc160Payload(output) : parseEcc160Payload(input);
    const inputBytes = isEncrypt ? bytesFromText(input) : safeBase64ToBytes(input);
    const outputBytes = isEncrypt ? safeBase64ToBytes(output) : bytesFromText(output);
    const keyText = isEncrypt ? payload.public_key : payload.private_key;

    base.summary = 'ECC-160 混合加密使用 SECP160r1 曲线：临时密钥与接收方密钥做 ECDH，SHA256(x||y) 派生 AES-256 密钥，再用 AES-EAX 加密和认证消息。';
    base.sections = [
        {
            title: '输入与密钥',
            rows: [
                ['动作', isEncrypt ? '加密' : '解密'],
                ['输入内容', displayText(input)],
                ['输入字节数', `${inputBytes.length} 字节`],
                ['曲线', 'SECP160r1 / 160 bit'],
                ['密钥类型', isEncrypt ? '接收方 ECC-160 公钥 PEM' : '接收方 ECC-160 私钥 PEM'],
                ['密钥文本长度', `${String(keyText).length} 个字符`],
                ['混合加密组件', 'ECDH + SHA256 KDF + AES-256-EAX']
            ],
            code: bytesToGroupedHex(inputBytes, 16)
        },
        {
            title: isEncrypt ? 'ECC-160 混合加密流程' : 'ECC-160 混合解密流程',
            lines: isEncrypt ? [
                '接收方公钥由 SECP160r1 PEM 解析得到，曲线阶和坐标长度都对应 160 bit。',
                '加密时随机生成一次性临时私钥 k 和临时公钥 R = kG。',
                '用临时私钥 k 与接收方公钥 Q 做 ECDH，得到共享点 S = kQ。',
                '取共享点坐标 x、y，各编码为 20 字节，计算 AES 密钥 = SHA256(x || y)。',
                '用 AES-256-EAX 生成 nonce，加密明文并输出认证 tag。',
                '最终密文包包含 curve、kdf、cipher、临时公钥、nonce、tag、ciphertext，再整体 Base64 输出。'
            ] : [
                '先 Base64 解码密文包，再解析 JSON 字段。',
                '从密文包中取出临时公钥 R，并按 SECP160r1 PEM 解析。',
                '用接收方私钥 d 与临时公钥 R 做 ECDH，得到共享点 S = dR。',
                '同样取 x、y 各 20 字节，计算 AES 密钥 = SHA256(x || y)。',
                '用 nonce、tag 和 ciphertext 初始化 AES-EAX，先认证再解密。',
                '如果密文、tag 或私钥不匹配，decrypt_and_verify 会直接失败。'
            ]
        },
        {
            title: '密文包字段展开',
            rows: decodedPayload.ok ? [
                ['curve', decodedPayload.payload.curve || '(未提供)'],
                ['kdf', decodedPayload.payload.kdf || '(未提供)'],
                ['cipher', decodedPayload.payload.cipher || '(未提供)'],
                ['临时公钥 PEM(Base64)长度', `${String(decodedPayload.payload.ephemeral_public_key || '').length} 个字符`],
                ['nonce(Base64)', decodedPayload.payload.nonce || '(未提供)'],
                ['tag(Base64)', decodedPayload.payload.tag || '(未提供)'],
                ['ciphertext(Base64)', decodedPayload.payload.ciphertext || '(未提供)']
            ] : [
                ['密文包解析', decodedPayload.error]
            ],
            code: decodedPayload.ok ? JSON.stringify(decodedPayload.payload, null, 2) : ''
        },
        {
            title: '椭圆曲线运算与取模',
            lines: [
                'SECP160r1 上的点乘 kG 或 dR 本质是在有限域上反复做点加和倍点。',
                '点坐标运算中的加、减、乘、逆元都会对曲线素数 p 取模。',
                '私钥标量、临时随机数 k 属于曲线阶 n 的范围，标量运算对 n 取模。',
                '双方得到的共享点相同：加密端 kQ = k(dG)，解密端 dR = d(kG)，因此都能派生出同一 AES 密钥。',
                '临时密钥每次重新生成，所以即使明文和接收方公钥相同，密文包也会不同。'
            ]
        },
        {
            title: '本步输出',
            rows: isEncrypt ? [
                ['密文包字节数', `${outputBytes.length} 字节`],
                ['密文包 Base64', displayText(output)]
            ] : [
                ['明文字节数', `${outputBytes.length} 字节`],
                ['明文输出', displayText(output)]
            ],
            code: bytesToGroupedHex(outputBytes, 16)
        }
    ];
    return base;
}

function buildRsaSha1Trace(base, item, input, output, payload) {
    const isSign = item.action === 'sign';
    const inputBytes = bytesFromText(input);
    const signatureBytes = isSign ? safeBase64ToBytes(output) : safeBase64ToBytes(payload.signature);

    base.summary = isSign
        ? 'RSA-SHA1 签名先计算 SHA1 摘要，再按 PKCS#1 v1.5 编码，最后用私钥做模幂 s = EM^d mod n。'
        : 'RSA-SHA1 验签用公钥还原签名块，检查 PKCS#1 v1.5 填充和 SHA1 摘要是否与当前输入一致。';
    base.sections = [
        {
            title: '输入与摘要',
            rows: [
                ['消息输入', displayText(input)],
                ['消息字节数', `${inputBytes.length} 字节`],
                ['摘要算法', 'SHA1'],
                ['摘要长度', '160 bit / 20 字节']
            ],
            code: bytesToGroupedHex(inputBytes, 16)
        },
        {
            title: isSign ? '签名编码与模幂' : '验签编码与比较',
            lines: isSign ? [
                '计算 digest = SHA1(message)。',
                '把 digest 包装成 SHA1 的 ASN.1 DigestInfo 结构。',
                '构造 PKCS#1 v1.5 编码块 EM = 0x00 || 0x01 || FF...FF || 0x00 || DigestInfo。',
                '把 EM 作为整数，对 RSA 私钥模数 n 做 s = EM^d mod n。',
                '签名整数 s 转为固定长度字节串，再 Base64 输出。'
            ] : [
                '先 Base64 解码待验证签名，得到 RSA 签名字节。',
                '把签名看成整数 s，用公钥计算 EM = s^e mod n。',
                '检查 EM 是否满足 0x00 0x01 FF... 0x00 DigestInfo 的 PKCS#1 v1.5 格式。',
                '重新计算当前消息的 SHA1 摘要，并和 DigestInfo 中的摘要逐字节比较。',
                '完全一致则返回 True，否则返回 False。'
            ],
            code: isSign ? bytesToGroupedHex(signatureBytes, 16) : `待验证签名字节:\n${bytesToGroupedHex(signatureBytes, 16)}`
        },
        {
            title: '本步输出',
            rows: isSign ? [
                ['签名字节数', `${signatureBytes.length} 字节`],
                ['签名 Base64', displayText(output)]
            ] : [
                ['验签结果', String(output)],
                ['含义', String(output) === 'true' || String(output) === 'True' ? '签名与输入消息匹配' : '签名与输入消息不匹配']
            ]
        }
    ];
    return base;
}

function buildEcdsaTrace(base, item, input, output, payload) {
    const isSign = item.action === 'sign';
    const inputBytes = bytesFromText(input);
    const signatureBytes = isSign ? safeBase64ToBytes(output) : safeBase64ToBytes(payload.signature);

    base.summary = 'ECDSA-160 在椭圆曲线阶 n 上做取模运算。签名输出由 r 和 s 组成，验签通过点运算重新构造 r 来判断消息是否匹配。';
    base.sections = [
        {
            title: '输入与曲线',
            rows: [
                ['消息输入', displayText(input)],
                ['消息字节数', `${inputBytes.length} 字节`],
                ['曲线', 'SECP160r1'],
                ['标量模数', '曲线阶 n'],
                ['签名字节数', `${signatureBytes.length} 字节`]
            ],
            code: bytesToGroupedHex(inputBytes, 16)
        },
        {
            title: isSign ? 'ECDSA 签名运算' : 'ECDSA 验签运算',
            lines: isSign ? [
                '先对消息计算摘要 e，ecdsa 库默认使用曲线对象配置的哈希方式。',
                '随机选择一次性 nonce k，要求 1 <= k < n。k 绝不能复用。',
                '计算椭圆曲线点 R = kG，并取 r = R.x mod n。如果 r=0 需要重新选择 k。',
                '用私钥 d 计算 s = k^-1 * (e + d*r) mod n。如果 s=0 也需要重新选择 k。',
                '把 r 和 s 编码成签名字节，再 Base64 输出。'
            ] : [
                '先 Base64 解码签名，解析出 r 和 s，并检查二者都在 1 到 n-1 范围内。',
                '对当前消息计算摘要 e。',
                '计算 w = s^-1 mod n。',
                '计算 u1 = e*w mod n，u2 = r*w mod n。',
                '计算曲线点 X = u1*G + u2*Q，若 X.x mod n == r，则验签成功。'
            ],
            code: bytesToGroupedHex(signatureBytes, 16)
        },
        {
            title: '本步输出',
            rows: isSign ? [
                ['签名 Base64', displayText(output)],
                ['签名组成', 'r || s 的编码结果']
            ] : [
                ['验签结果', String(output)],
                ['含义', String(output) === 'true' || String(output) === 'True' ? '签名与输入消息匹配' : '签名与输入消息不匹配']
            ]
        }
    ];
    return base;
}

function parseEcc160Payload(value) {
    try {
        const bytes = safeBase64ToBytes(value);
        if (!bytes.length) return { ok: false, error: '当前内容还不是可解析的 ECC-160 密文包。执行加密后会显示 JSON 字段。' };
        const text = textDecoder.decode(new Uint8Array(bytes));
        return { ok: true, payload: JSON.parse(text) };
    } catch (error) {
        return { ok: false, error: `密文包解析失败：${error.message}` };
    }
}

function paramRows(item) {
    if (!item.fields.length) return [['参数', '无额外参数']];
    return item.fields.map((field) => [field.label, displayText(item.params[field.id] || '')]);
}

function sha1DetailedTrace(bytes) {
    const padded = shaPadding(bytes, 64, 8, false);
    let h0 = 0x67452301, h1 = 0xEFCDAB89, h2 = 0x98BADCFE, h3 = 0x10325476, h4 = 0xC3D2E1F0;
    const scheduleBlocks = [];
    const roundBlocks = [];
    const blockCount = padded.length / 64;

    for (let b = 0; b < blockCount; b++) {
        const block = padded.slice(b * 64, b * 64 + 64);
        const w = new Array(80);
        for (let i = 0; i < 16; i++) w[i] = readU32BE(block, i * 4);
        for (let i = 16; i < 80; i++) w[i] = rotl(w[i - 3] ^ w[i - 8] ^ w[i - 14] ^ w[i - 16], 1);
        scheduleBlocks.push(`消息块 ${b + 1}/${blockCount}\nW0-W15 来自填充后消息，W16-W79 = ROTL1(W[t-3] xor W[t-8] xor W[t-14] xor W[t-16])\n${wordsToIndexedLines(w, 8)}`);

        let a = h0, cB = h1, c = h2, d = h3, e = h4;
        const lines = [`块 ${b + 1} 初始链变量: H0=${hexWord(h0)} H1=${hexWord(h1)} H2=${hexWord(h2)} H3=${hexWord(h3)} H4=${hexWord(h4)}`];
        for (let i = 0; i < 80; i++) {
            let f, k, fName;
            if (i < 20) { f = (cB & c) | ((~cB) & d); k = 0x5A827999; fName = 'Ch'; }
            else if (i < 40) { f = cB ^ c ^ d; k = 0x6ED9EBA1; fName = 'Parity'; }
            else if (i < 60) { f = (cB & c) | (cB & d) | (c & d); k = 0x8F1BBCDC; fName = 'Maj'; }
            else { f = cB ^ c ^ d; k = 0xCA62C1D6; fName = 'Parity'; }
            const temp = add32(rotl(a, 5), f, e, k, w[i]);
            lines.push(`t=${pad2(i)} ${fName}: temp=(ROTL5(A)+f(B,C,D)+E+K+W[t]) mod 2^32 = ${hexWord(temp)} | A=${hexWord(a)} B=${hexWord(cB)} C=${hexWord(c)} D=${hexWord(d)} E=${hexWord(e)} W=${hexWord(w[i])}`);
            e = d;
            d = c;
            c = rotl(cB, 30);
            cB = a;
            a = temp;
        }
        h0 = add32(h0, a);
        h1 = add32(h1, cB);
        h2 = add32(h2, c);
        h3 = add32(h3, d);
        h4 = add32(h4, e);
        lines.push(`块 ${b + 1} 加回链变量后: H0=${hexWord(h0)} H1=${hexWord(h1)} H2=${hexWord(h2)} H3=${hexWord(h3)} H4=${hexWord(h4)}`);
        roundBlocks.push(lines.join('\n'));
    }

    return {
        scheduleTitle: 'SHA1 消息调度 W0-W79',
        scheduleLines: [
            '每个 512 bit 块先拆成 16 个 32 位大端字。',
            '之后扩展到 80 个字，扩展公式中的 xor 和循环左移都直接作用于当前输入生成的消息字。'
        ],
        scheduleCode: scheduleBlocks.join('\n\n'),
        roundTitle: 'SHA1 80 轮压缩展开',
        roundLines: [
            'A、B、C、D、E 都是 32 位寄存器。',
            '每一轮的加法都对 2^32 取模。',
            't=0-19 使用 Ch，20-39 使用 Parity，40-59 使用 Maj，60-79 使用 Parity。'
        ],
        roundCode: roundBlocks.join('\n\n'),
        finalDigest: [h0, h1, h2, h3, h4].map((x) => (x >>> 0).toString(16).padStart(8, '0')).join('')
    };
}

function sha256DetailedTrace(bytes) {
    const padded = shaPadding(bytes, 64, 8, false);
    let h = [0x6A09E667, 0xBB67AE85, 0x3C6EF372, 0xA54FF53A, 0x510E527F, 0x9B05688C, 0x1F83D9AB, 0x5BE0CD19];
    const scheduleBlocks = [];
    const roundBlocks = [];
    const blockCount = padded.length / 64;

    for (let b = 0; b < blockCount; b++) {
        const block = padded.slice(b * 64, b * 64 + 64);
        const w = new Array(64);
        for (let i = 0; i < 16; i++) w[i] = readU32BE(block, i * 4);
        for (let i = 16; i < 64; i++) {
            const s0 = rotr(w[i - 15], 7) ^ rotr(w[i - 15], 18) ^ (w[i - 15] >>> 3);
            const s1 = rotr(w[i - 2], 17) ^ rotr(w[i - 2], 19) ^ (w[i - 2] >>> 10);
            w[i] = add32(w[i - 16], s0, w[i - 7], s1);
        }
        scheduleBlocks.push(`消息块 ${b + 1}/${blockCount}\nW0-W15 来自填充后消息，W16-W63 = W[t-16] + sigma0(W[t-15]) + W[t-7] + sigma1(W[t-2]) mod 2^32\n${wordsToIndexedLines(w, 8)}`);

        let [a, bb, c, d, e, f, g, hh] = h;
        const lines = [`块 ${b + 1} 初始链变量: ${h.map((x, i) => `${'ABCDEFGH'[i]}=${hexWord(x)}`).join(' ')}`];
        for (let i = 0; i < 64; i++) {
            const S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
            const ch = (e & f) ^ ((~e) & g);
            const temp1 = add32(hh, S1, ch, SHA256_K[i], w[i]);
            const S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
            const maj = (a & bb) ^ (a & c) ^ (bb & c);
            const temp2 = add32(S0, maj);
            lines.push(`t=${pad2(i)} T1=H+Σ1(E)+Ch(E,F,G)+K[t]+W[t]=${hexWord(temp1)} T2=Σ0(A)+Maj(A,B,C)=${hexWord(temp2)} | A=${hexWord(a)} B=${hexWord(bb)} C=${hexWord(c)} D=${hexWord(d)} E=${hexWord(e)} F=${hexWord(f)} G=${hexWord(g)} H=${hexWord(hh)} W=${hexWord(w[i])} K=${hexWord(SHA256_K[i])}`);
            hh = g;
            g = f;
            f = e;
            e = add32(d, temp1);
            d = c;
            c = bb;
            bb = a;
            a = add32(temp1, temp2);
        }
        h = h.map((value, i) => add32(value, [a, bb, c, d, e, f, g, hh][i]));
        lines.push(`块 ${b + 1} 加回链变量后: ${h.map((x, i) => `H${i}=${hexWord(x)}`).join(' ')}`);
        roundBlocks.push(lines.join('\n'));
    }

    return {
        scheduleTitle: 'SHA256 消息调度 W0-W63',
        scheduleLines: [
            '每个 512 bit 块拆为 16 个 32 位大端字，再扩展为 64 个消息字。',
            '小 sigma 函数由循环右移和逻辑右移组合，扩展出的每个 W 都和当前数据相关。'
        ],
        scheduleCode: scheduleBlocks.join('\n\n'),
        roundTitle: 'SHA256 64 轮压缩展开',
        roundLines: [
            'A-H 都是 32 位寄存器。',
            '每轮计算 T1 和 T2 后整体右移状态，并把 T1 加入 E，把 T1+T2 写入 A。',
            '所有加法都对 2^32 取模。'
        ],
        roundCode: roundBlocks.join('\n\n'),
        finalDigest: h.map((x) => (x >>> 0).toString(16).padStart(8, '0')).join('')
    };
}

function sha3DetailedTrace(bytes) {
    const padded = sha3Padding(bytes, 136);
    const state = new Array(25).fill(0n);
    const block = padded.slice(0, 136);
    for (let i = 0; i < 17; i++) {
        state[i] ^= readU64LE(block, i * 8);
    }
    const lines = ['吸收第 1 个 rate 块后，前 17 个 64 位 lane 已经和输入块异或：'];
    lines.push(lanesToText(state));
    const roundLines = keccakRoundPreview(state);
    const finalDigest = sha3_256DigestHex(bytes);
    return {
        scheduleTitle: 'SHA3-256 海绵吸收块',
        scheduleLines: [
            'SHA3-256 的 rate=1088 bit，即 136 字节；capacity=512 bit。',
            '填充使用 0x06 域分离后缀和末尾 0x80。',
            '每个 rate 块按小端 64 位 lane 异或进 5x5 状态矩阵。',
            '所有块吸收完成后，从 rate 部分 squeeze 出前 32 字节作为 SHA3-256 摘要。'
        ],
        scheduleCode: `填充后 rate 块:\n${bytesToGroupedHex(padded, 136)}\n\n${lines.join('\n')}`,
        roundTitle: 'Keccak-f[1600] 轮函数数据预览',
        roundLines: [
            'Keccak-f[1600] 共 24 轮，每轮按 Theta、Rho、Pi、Chi、Iota 顺序变换。',
            '下面展示第 1 轮的各阶段 lane 变化，以及 24 轮中 A[0,0] 的演化。',
            `前端完整吸收和挤出得到的 SHA3-256 摘要为 ${finalDigest}。`
        ],
        roundCode: roundLines,
        finalDigest
    };
}

function ripemd160DetailedTrace(bytes) {
    const padded = shaPadding(bytes, 64, 8, true);
    let h0 = 0x67452301, h1 = 0xEFCDAB89, h2 = 0x98BADCFE, h3 = 0x10325476, h4 = 0xC3D2E1F0;
    const scheduleBlocks = [];
    const roundBlocks = [];
    const blockCount = padded.length / 64;

    for (let b = 0; b < blockCount; b++) {
        const block = padded.slice(b * 64, b * 64 + 64);
        const x = new Array(16);
        for (let i = 0; i < 16; i++) x[i] = readU32LE(block, i * 4);
        scheduleBlocks.push(`消息块 ${b + 1}/${blockCount} 的 16 个小端消息字:\n${wordsToIndexedLines(x, 4)}`);

        let al = h0, bl = h1, cl = h2, dl = h3, el = h4;
        let ar = h0, br = h1, cr = h2, dr = h3, er = h4;
        const lines = [`块 ${b + 1} 初始: h0=${hexWord(h0)} h1=${hexWord(h1)} h2=${hexWord(h2)} h3=${hexWord(h3)} h4=${hexWord(h4)}`];
        for (let j = 0; j < 80; j++) {
            const tl = add32(rotl(add32(al, ripemdF(j, bl, cl, dl), x[RIPEMD_R[j]], ripemdK(j)), RIPEMD_S[j]), el);
            al = el; el = dl; dl = rotl(cl, 10); cl = bl; bl = tl;
            const tr = add32(rotl(add32(ar, ripemdF(79 - j, br, cr, dr), x[RIPEMD_RP[j]], ripemdKP(j)), RIPEMD_SP[j]), er);
            ar = er; er = dr; dr = rotl(cr, 10); cr = br; br = tr;
            lines.push(`j=${pad2(j)} 左线 X[${RIPEMD_R[j]}] s=${RIPEMD_S[j]} -> a=${hexWord(al)} b=${hexWord(bl)} c=${hexWord(cl)} d=${hexWord(dl)} e=${hexWord(el)} | 右线 X[${RIPEMD_RP[j]}] s=${RIPEMD_SP[j]} -> a'=${hexWord(ar)} b'=${hexWord(br)} c'=${hexWord(cr)} d'=${hexWord(dr)} e'=${hexWord(er)}`);
        }
        const t = add32(h1, cl, dr);
        h1 = add32(h2, dl, er);
        h2 = add32(h3, el, ar);
        h3 = add32(h4, al, br);
        h4 = add32(h0, bl, cr);
        h0 = t;
        lines.push(`左右线交叉合并后: h0=${hexWord(h0)} h1=${hexWord(h1)} h2=${hexWord(h2)} h3=${hexWord(h3)} h4=${hexWord(h4)}`);
        roundBlocks.push(lines.join('\n'));
    }

    return {
        scheduleTitle: 'RIPEMD160 消息字',
        scheduleLines: [
            'RIPEMD160 每块 512 bit，拆成 16 个 32 位小端消息字。',
            '左右两条并行线会以不同的顺序读取这 16 个消息字。'
        ],
        scheduleCode: scheduleBlocks.join('\n\n'),
        roundTitle: 'RIPEMD160 左右双线 80 轮',
        roundLines: [
            '左线和右线同时运行，各自使用不同的消息字顺序、循环左移位数和常量。',
            '每轮都包含布尔函数、消息字、常量、循环左移和模 2^32 加法。',
            '80 轮结束后左右线交叉合并回 h0-h4。'
        ],
        roundCode: roundBlocks.join('\n\n'),
        finalDigest: wordsToLittleEndianHex([h0, h1, h2, h3, h4])
    };
}

function base64EncodeGroups(bytes) {
    if (!bytes.length) return ['空输入会编码为空输出。'];
    const lines = [];
    for (let i = 0; i < bytes.length; i += 3) {
        const group = bytes.slice(i, i + 3);
        const encoded = bytesToBase64(group);
        const binary = group.map((byte) => byte.toString(2).padStart(8, '0')).join(' ');
        const sixBits = groupToSixBitText(group);
        lines.push(`第 ${Math.floor(i / 3) + 1} 组: ${bytesToHex(group)} | ${binary} -> ${sixBits} -> ${encoded}`);
    }
    return lines;
}

function base64DecodeGroups(text) {
    if (!text) return ['空输入会解码为空输出。'];
    const lines = [];
    for (let i = 0; i < text.length; i += 4) {
        const chunk = text.slice(i, i + 4);
        const bytes = safeBase64ToBytes(chunk);
        const indexes = chunk.split('').map((ch) => ch === '=' ? 'pad' : base64Index(ch)).join(', ');
        lines.push(`第 ${Math.floor(i / 4) + 1} 组: ${chunk} -> 索引 [${indexes}] -> 字节 ${bytesToHex(bytes)}`);
    }
    return lines;
}

function groupToSixBitText(bytes) {
    const padded = bytes.concat(Array(3 - bytes.length).fill(0)).slice(0, 3);
    const value = (padded[0] << 16) | (padded[1] << 8) | padded[2];
    return [18, 12, 6, 0].map((shift) => ((value >> shift) & 0x3f).toString(2).padStart(6, '0')).join(' ');
}

function base64Index(ch) {
    const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
    return alphabet.indexOf(ch);
}

function describeUtf8Characters(text) {
    const chars = Array.from(String(text));
    if (!chars.length) return ['空输入没有可编码字符。'];
    return chars.slice(0, 160).map((char, index) => {
        const bytes = bytesFromText(char);
        const codePoint = char.codePointAt(0).toString(16).toUpperCase().padStart(4, '0');
        return `第 ${index + 1} 个字符 "${char}" -> U+${codePoint} -> ${bytesToHex(bytes)}`;
    }).concat(chars.length > 160 ? [`还有 ${chars.length - 160} 个字符未在预览中展开。`] : []);
}

function describeUtf8Decode(bytes) {
    if (!bytes.length) return ['空输入没有可解码字节。'];
    const lines = [];
    for (let i = 0; i < bytes.length && lines.length < 160;) {
        const first = bytes[i];
        let len = 1;
        if ((first & 0xe0) === 0xc0) len = 2;
        else if ((first & 0xf0) === 0xe0) len = 3;
        else if ((first & 0xf8) === 0xf0) len = 4;
        const group = bytes.slice(i, i + len);
        let char = '';
        try { char = textDecoder.decode(new Uint8Array(group)); } catch (error) { char = '无法解码'; }
        lines.push(`字节 ${i + 1}-${i + len}: ${bytesToHex(group)} -> ${len} 字节字符 -> "${char}"`);
        i += len;
    }
    if (lines.length >= 160) lines.push('后续字节较多，已省略展开。');
    return lines;
}

function shaPadding(bytes, blockSize, lengthBytes, littleEndianLength) {
    const result = bytes.slice();
    const bitLength = BigInt(bytes.length) * 8n;
    result.push(0x80);
    while ((result.length + lengthBytes) % blockSize !== 0) result.push(0);
    if (littleEndianLength) {
        for (let i = 0; i < lengthBytes; i++) result.push(Number((bitLength >> BigInt(i * 8)) & 0xffn));
    } else {
        for (let i = lengthBytes - 1; i >= 0; i--) result.push(Number((bitLength >> BigInt(i * 8)) & 0xffn));
    }
    return result;
}

function sha3Padding(bytes, rateBytes) {
    const result = bytes.slice();
    const q = rateBytes - (result.length % rateBytes);
    if (q === 1) result.push(0x86);
    else {
        result.push(0x06);
        for (let i = 0; i < q - 2; i++) result.push(0x00);
        result.push(0x80);
    }
    return result;
}

function aesFirstBlockTrace(block, keyBytes, isEncrypt) {
    const expanded = aesExpandKey(keyBytes);
    const keyScheduleLines = [];
    for (let round = 0; round <= 10; round++) {
        keyScheduleLines.push(`RoundKey ${round}:\n${stateToMatrixText(expanded.slice(round * 16, round * 16 + 16))}`);
    }
    let state = block.slice();
    const lines = [`输入分组状态矩阵:\n${stateToMatrixText(state)}`];
    if (isEncrypt) {
        state = xorBlock(state, expanded.slice(0, 16));
        lines.push(`Round 0 AddRoundKey:\n${stateToMatrixText(state)}`);
        for (let round = 1; round <= 9; round++) {
            state = subBytes(state, AES_SBOX);
            lines.push(`Round ${round} SubBytes:\n${stateToMatrixText(state)}`);
            state = shiftRows(state);
            lines.push(`Round ${round} ShiftRows:\n${stateToMatrixText(state)}`);
            state = mixColumns(state);
            lines.push(`Round ${round} MixColumns:\n${stateToMatrixText(state)}`);
            state = xorBlock(state, expanded.slice(round * 16, round * 16 + 16));
            lines.push(`Round ${round} AddRoundKey:\n${stateToMatrixText(state)}`);
        }
        state = subBytes(state, AES_SBOX);
        lines.push(`Round 10 SubBytes:\n${stateToMatrixText(state)}`);
        state = shiftRows(state);
        lines.push(`Round 10 ShiftRows:\n${stateToMatrixText(state)}`);
        state = xorBlock(state, expanded.slice(160, 176));
        lines.push(`Round 10 AddRoundKey 输出首块密文:\n${stateToMatrixText(state)}`);
    } else {
        state = xorBlock(state, expanded.slice(160, 176));
        lines.push(`初始 AddRoundKey(第 10 轮密钥):\n${stateToMatrixText(state)}`);
        for (let round = 9; round >= 1; round--) {
            state = invShiftRows(state);
            lines.push(`Round ${round} InvShiftRows:\n${stateToMatrixText(state)}`);
            state = subBytes(state, AES_INV_SBOX);
            lines.push(`Round ${round} InvSubBytes:\n${stateToMatrixText(state)}`);
            state = xorBlock(state, expanded.slice(round * 16, round * 16 + 16));
            lines.push(`Round ${round} AddRoundKey:\n${stateToMatrixText(state)}`);
            state = invMixColumns(state);
            lines.push(`Round ${round} InvMixColumns:\n${stateToMatrixText(state)}`);
        }
        state = invShiftRows(state);
        lines.push(`Round 0 InvShiftRows:\n${stateToMatrixText(state)}`);
        state = subBytes(state, AES_INV_SBOX);
        lines.push(`Round 0 InvSubBytes:\n${stateToMatrixText(state)}`);
        state = xorBlock(state, expanded.slice(0, 16));
        lines.push(`Round 0 AddRoundKey 输出首块明文含填充:\n${stateToMatrixText(state)}`);
    }
    return { keySchedule: keyScheduleLines.join('\n\n'), rounds: lines.join('\n\n') };
}

function aesExpandKey(key) {
    const expanded = key.slice();
    let bytesGenerated = 16;
    let rconIter = 1;
    const temp = [0, 0, 0, 0];
    while (bytesGenerated < 176) {
        for (let i = 0; i < 4; i++) temp[i] = expanded[bytesGenerated - 4 + i];
        if (bytesGenerated % 16 === 0) {
            const first = temp.shift();
            temp.push(first);
            for (let i = 0; i < 4; i++) temp[i] = AES_SBOX[temp[i]];
            temp[0] ^= AES_RCON[rconIter++];
        }
        for (let i = 0; i < 4; i++) {
            expanded[bytesGenerated] = expanded[bytesGenerated - 16] ^ temp[i];
            bytesGenerated++;
        }
    }
    return expanded;
}

function subBytes(state, box) {
    return state.map((byte) => box[byte]);
}

function shiftRows(state) {
    const out = state.slice();
    for (let row = 1; row < 4; row++) {
        const values = [0, 1, 2, 3].map((col) => state[col * 4 + row]);
        for (let col = 0; col < 4; col++) out[col * 4 + row] = values[(col + row) % 4];
    }
    return out;
}

function invShiftRows(state) {
    const out = state.slice();
    for (let row = 1; row < 4; row++) {
        const values = [0, 1, 2, 3].map((col) => state[col * 4 + row]);
        for (let col = 0; col < 4; col++) out[col * 4 + row] = values[(col - row + 4) % 4];
    }
    return out;
}

function mixColumns(state) {
    const out = state.slice();
    for (let col = 0; col < 4; col++) {
        const i = col * 4;
        const a0 = state[i], a1 = state[i + 1], a2 = state[i + 2], a3 = state[i + 3];
        out[i] = gmul(a0, 2) ^ gmul(a1, 3) ^ a2 ^ a3;
        out[i + 1] = a0 ^ gmul(a1, 2) ^ gmul(a2, 3) ^ a3;
        out[i + 2] = a0 ^ a1 ^ gmul(a2, 2) ^ gmul(a3, 3);
        out[i + 3] = gmul(a0, 3) ^ a1 ^ a2 ^ gmul(a3, 2);
    }
    return out.map((x) => x & 0xff);
}

function invMixColumns(state) {
    const out = state.slice();
    for (let col = 0; col < 4; col++) {
        const i = col * 4;
        const a0 = state[i], a1 = state[i + 1], a2 = state[i + 2], a3 = state[i + 3];
        out[i] = gmul(a0, 14) ^ gmul(a1, 11) ^ gmul(a2, 13) ^ gmul(a3, 9);
        out[i + 1] = gmul(a0, 9) ^ gmul(a1, 14) ^ gmul(a2, 11) ^ gmul(a3, 13);
        out[i + 2] = gmul(a0, 13) ^ gmul(a1, 9) ^ gmul(a2, 14) ^ gmul(a3, 11);
        out[i + 3] = gmul(a0, 11) ^ gmul(a1, 13) ^ gmul(a2, 9) ^ gmul(a3, 14);
    }
    return out.map((x) => x & 0xff);
}

function gmul(a, b) {
    let p = 0;
    for (let counter = 0; counter < 8; counter++) {
        if (b & 1) p ^= a;
        const highBit = a & 0x80;
        a = (a << 1) & 0xff;
        if (highBit) a ^= 0x1b;
        b >>= 1;
    }
    return p;
}

function xorBlock(a, b) {
    return a.map((value, index) => value ^ b[index]);
}

function stateToMatrixText(state) {
    const rows = [];
    for (let row = 0; row < 4; row++) {
        rows.push([0, 1, 2, 3].map((col) => hexByte(state[col * 4 + row])).join(' '));
    }
    return rows.join('\n');
}

function sm4FirstBlockTrace(block, keyBytes, isEncrypt) {
    const mk = [readU32BE(keyBytes, 0), readU32BE(keyBytes, 4), readU32BE(keyBytes, 8), readU32BE(keyBytes, 12)];
    const k = [mk[0] ^ SM4_FK[0], mk[1] ^ SM4_FK[1], mk[2] ^ SM4_FK[2], mk[3] ^ SM4_FK[3]];
    const rk = [];
    const keyLines = [`MK: ${mk.map(hexWord).join(' ')}`, `K0-K3 = MK xor FK: ${k.map(hexWord).join(' ')}`];
    for (let i = 0; i < 32; i++) {
        const temp = k[i + 1] ^ k[i + 2] ^ k[i + 3] ^ SM4_CK[i];
        const next = (k[i] ^ sm4TPrime(temp)) >>> 0;
        k.push(next);
        rk.push(next);
        keyLines.push(`rk${pad2(i)} = K${i} xor T'(K${i + 1} xor K${i + 2} xor K${i + 3} xor CK${i}) = ${hexWord(next)}`);
    }
    const roundKeys = isEncrypt ? rk : rk.slice().reverse();
    const x = [readU32BE(block, 0), readU32BE(block, 4), readU32BE(block, 8), readU32BE(block, 12)];
    const lines = [`初始 X0-X3: ${x.map(hexWord).join(' ')}`];
    for (let i = 0; i < 32; i++) {
        const temp = x[i + 1] ^ x[i + 2] ^ x[i + 3] ^ roundKeys[i];
        const transformed = sm4T(temp);
        const next = (x[i] ^ transformed) >>> 0;
        x.push(next);
        lines.push(`轮 ${pad2(i)}: tmp=X${i + 1} xor X${i + 2} xor X${i + 3} xor rk${isEncrypt ? i : 31 - i}=${hexWord(temp)} | T(tmp)=${hexWord(transformed)} | X${i + 4}=X${i} xor T=${hexWord(next)}`);
    }
    lines.push(`输出反序: X35||X34||X33||X32 = ${[x[35], x[34], x[33], x[32]].map(hexWord).join(' ')}`);
    return { keySchedule: keyLines.join('\n'), rounds: lines.join('\n') };
}

function sm4Tau(word) {
    return ((SM4_SBOX[(word >>> 24) & 0xff] << 24) |
        (SM4_SBOX[(word >>> 16) & 0xff] << 16) |
        (SM4_SBOX[(word >>> 8) & 0xff] << 8) |
        SM4_SBOX[word & 0xff]) >>> 0;
}

function sm4T(word) {
    const b = sm4Tau(word);
    return (b ^ rotl(b, 2) ^ rotl(b, 10) ^ rotl(b, 18) ^ rotl(b, 24)) >>> 0;
}

function sm4TPrime(word) {
    const b = sm4Tau(word);
    return (b ^ rotl(b, 13) ^ rotl(b, 23)) >>> 0;
}

function rc6KeySchedule(keyBytes) {
    const r = 20;
    const S = new Array(2 * r + 4).fill(0);
    const L = [];
    for (let i = 0; i < keyBytes.length; i += 4) L.push(wordFromLittleEndian(keyBytes.slice(i, i + 4)));
    const initialL = L.slice();
    S[0] = 0xB7E15163;
    for (let i = 1; i < S.length; i++) S[i] = add32(S[i - 1], 0x9E3779B9);
    let A = 0, B = 0, i = 0, j = 0;
    const v = 3 * Math.max(L.length, S.length);
    const samples = [];
    for (let step = 1; step <= v; step++) {
        A = S[i] = rotl(add32(S[i], A, B), 3);
        B = L[j] = rotl(add32(L[j], A, B), add32(A, B));
        samples.push(`混合 ${String(step).padStart(3, '0')}: i=${i}, j=${j}, A=${hexWord(A)}, B=${hexWord(B)}`);
        i = (i + 1) % S.length;
        j = (j + 1) % L.length;
    }
    return { S, initialL, v, samples };
}

function rc6EncryptRoundTrace(block, S) {
    let [A, B, C, D] = wordsFromBlock(block);
    const lines = [];
    lines.push(`初始小端字: A=${hexWord(A)}, B=${hexWord(B)}, C=${hexWord(C)}, D=${hexWord(D)}`);
    B = add32(B, S[0]);
    D = add32(D, S[1]);
    lines.push(`预白化: B=(B+S0) mod 2^32=${hexWord(B)}, D=(D+S1) mod 2^32=${hexWord(D)}`);
    for (let round = 1; round <= 20; round++) {
        const t = rotl(Math.imul(B, add32(Math.imul(2, B), 1)) >>> 0, 5);
        const u = rotl(Math.imul(D, add32(Math.imul(2, D), 1)) >>> 0, 5);
        const newA = add32(rotl((A ^ t) >>> 0, u), S[2 * round]);
        const newC = add32(rotl((C ^ u) >>> 0, t), S[2 * round + 1]);
        lines.push(`第 ${pad2(round)} 轮: t=ROTL(B*(2B+1),5)=${hexWord(t)}, u=ROTL(D*(2D+1),5)=${hexWord(u)}, A'=ROTL(A xor t,u)+S${2 * round}=${hexWord(newA)}, C'=ROTL(C xor u,t)+S${2 * round + 1}=${hexWord(newC)} -> 轮换前 A=${hexWord(A)} B=${hexWord(B)} C=${hexWord(C)} D=${hexWord(D)}`);
        [A, B, C, D] = [B, newC, D, newA];
    }
    A = add32(A, S[42]);
    C = add32(C, S[43]);
    lines.push(`后白化: A=(A+S42)=${hexWord(A)}, C=(C+S43)=${hexWord(C)}`);
    lines.push(`首块输出字: A=${hexWord(A)}, B=${hexWord(B)}, C=${hexWord(C)}, D=${hexWord(D)}`);
    return lines.join('\n');
}

function rc6DecryptRoundTrace(block, S) {
    let [A, B, C, D] = wordsFromBlock(block);
    const lines = [];
    lines.push(`密文小端字: A=${hexWord(A)}, B=${hexWord(B)}, C=${hexWord(C)}, D=${hexWord(D)}`);
    C = (C - S[43]) >>> 0;
    A = (A - S[42]) >>> 0;
    lines.push(`撤销后白化: C=(C-S43)=${hexWord(C)}, A=(A-S42)=${hexWord(A)}`);
    for (let round = 20; round >= 1; round--) {
        [A, B, C, D] = [D, A, B, C];
        const u = rotl(Math.imul(D, add32(Math.imul(2, D), 1)) >>> 0, 5);
        const t = rotl(Math.imul(B, add32(Math.imul(2, B), 1)) >>> 0, 5);
        const newC = (rotr((C - S[2 * round + 1]) >>> 0, t) ^ u) >>> 0;
        const newA = (rotr((A - S[2 * round]) >>> 0, u) ^ t) >>> 0;
        lines.push(`第 ${pad2(round)} 轮逆变换: t=${hexWord(t)}, u=${hexWord(u)}, C'=ROTR(C-S${2 * round + 1},t) xor u=${hexWord(newC)}, A'=ROTR(A-S${2 * round},u) xor t=${hexWord(newA)} -> 逆轮换后 A=${hexWord(A)} B=${hexWord(B)} C=${hexWord(C)} D=${hexWord(D)}`);
        C = newC;
        A = newA;
    }
    D = (D - S[1]) >>> 0;
    B = (B - S[0]) >>> 0;
    lines.push(`撤销预白化: D=(D-S1)=${hexWord(D)}, B=(B-S0)=${hexWord(B)}`);
    lines.push(`首块明文字: A=${hexWord(A)}, B=${hexWord(B)}, C=${hexWord(C)}, D=${hexWord(D)}`);
    return lines.join('\n');
}

function keccakRoundPreview(initialState) {
    let A = initialState.slice();
    const lines = [];
    for (let round = 0; round < 24; round++) {
        const beforeA00 = A[0];
        let C = new Array(5).fill(0n);
        for (let x = 0; x < 5; x++) C[x] = A[x] ^ A[x + 5] ^ A[x + 10] ^ A[x + 15] ^ A[x + 20];
        const D = new Array(5);
        for (let x = 0; x < 5; x++) D[x] = C[(x + 4) % 5] ^ rotl64(C[(x + 1) % 5], 1n);
        for (let x = 0; x < 5; x++) for (let y = 0; y < 5; y++) A[x + 5 * y] ^= D[x];
        if (round === 0) lines.push(`第 1 轮 Theta 后:\n${lanesToText(A)}`);
        const B = new Array(25).fill(0n);
        for (let x = 0; x < 5; x++) {
            for (let y = 0; y < 5; y++) {
                B[y + 5 * ((2 * x + 3 * y) % 5)] = rotl64(A[x + 5 * y], BigInt(KECCAK_RHO[x][y]));
            }
        }
        if (round === 0) lines.push(`第 1 轮 Rho+Pi 后:\n${lanesToText(B)}`);
        for (let x = 0; x < 5; x++) {
            for (let y = 0; y < 5; y++) {
                A[x + 5 * y] = B[x + 5 * y] ^ ((~B[((x + 1) % 5) + 5 * y]) & B[((x + 2) % 5) + 5 * y]);
                A[x + 5 * y] &= MASK64;
            }
        }
        if (round === 0) lines.push(`第 1 轮 Chi 后:\n${lanesToText(A)}`);
        A[0] ^= KECCAK_RC[round];
        A[0] &= MASK64;
        lines.push(`Round ${pad2(round)} Iota: A[0,0] ${hex64(beforeA00)} -> ${hex64(A[0])}, RC=${hex64(KECCAK_RC[round])}`);
    }
    return lines.join('\n\n');
}

function lanesToText(state) {
    const rows = [];
    for (let y = 0; y < 5; y++) {
        rows.push([0, 1, 2, 3, 4].map((x) => hex64(state[x + 5 * y])).join(' '));
    }
    return rows.join('\n');
}

function sha3_256DigestHex(bytes) {
    const rateBytes = 136;
    const padded = sha3Padding(bytes, rateBytes);
    const state = new Array(25).fill(0n);
    for (let offset = 0; offset < padded.length; offset += rateBytes) {
        const block = padded.slice(offset, offset + rateBytes);
        for (let i = 0; i < rateBytes / 8; i++) {
            state[i] ^= readU64LE(block, i * 8);
            state[i] &= MASK64;
        }
        keccakF1600(state);
    }

    const output = [];
    while (output.length < 32) {
        for (let i = 0; i < rateBytes / 8 && output.length < 32; i++) {
            output.push(...u64ToBytesLE(state[i]));
        }
        if (output.length < 32) keccakF1600(state);
    }
    return output.slice(0, 32).map(hexByte).join('');
}

function keccakF1600(A) {
    for (let round = 0; round < 24; round++) {
        const C = new Array(5).fill(0n);
        for (let x = 0; x < 5; x++) C[x] = A[x] ^ A[x + 5] ^ A[x + 10] ^ A[x + 15] ^ A[x + 20];
        const D = new Array(5);
        for (let x = 0; x < 5; x++) D[x] = C[(x + 4) % 5] ^ rotl64(C[(x + 1) % 5], 1n);
        for (let x = 0; x < 5; x++) {
            for (let y = 0; y < 5; y++) A[x + 5 * y] = (A[x + 5 * y] ^ D[x]) & MASK64;
        }

        const B = new Array(25).fill(0n);
        for (let x = 0; x < 5; x++) {
            for (let y = 0; y < 5; y++) {
                B[y + 5 * ((2 * x + 3 * y) % 5)] = rotl64(A[x + 5 * y], BigInt(KECCAK_RHO[x][y]));
            }
        }

        for (let x = 0; x < 5; x++) {
            for (let y = 0; y < 5; y++) {
                A[x + 5 * y] = (B[x + 5 * y] ^ ((~B[((x + 1) % 5) + 5 * y]) & B[((x + 2) % 5) + 5 * y])) & MASK64;
            }
        }
        A[0] = (A[0] ^ KECCAK_RC[round]) & MASK64;
    }
}

function u64ToBytesLE(value) {
    const bytes = [];
    for (let i = 0; i < 8; i++) bytes.push(Number((value >> BigInt(i * 8)) & 0xffn));
    return bytes;
}

function ripemdF(j, x, y, z) {
    if (j <= 15) return x ^ y ^ z;
    if (j <= 31) return (x & y) | (~x & z);
    if (j <= 47) return (x | ~y) ^ z;
    if (j <= 63) return (x & z) | (y & ~z);
    return x ^ (y | ~z);
}

function ripemdK(j) {
    if (j <= 15) return 0x00000000;
    if (j <= 31) return 0x5A827999;
    if (j <= 47) return 0x6ED9EBA1;
    if (j <= 63) return 0x8F1BBCDC;
    return 0xA953FD4E;
}

function ripemdKP(j) {
    if (j <= 15) return 0x50A28BE6;
    if (j <= 31) return 0x5C4DD124;
    if (j <= 47) return 0x6D703EF3;
    if (j <= 63) return 0x7A6D76E9;
    return 0x00000000;
}

function normalize16ByteKey(key) {
    return rightPadBytes(bytesFromText(key).slice(0, 16), 16, 0);
}

function pkcs7Pad(bytes, blockSize) {
    let padLength = blockSize - (bytes.length % blockSize);
    if (padLength === 0) padLength = blockSize;
    return bytes.concat(Array(padLength).fill(padLength));
}

function rightPadBytes(bytes, length, value) {
    const result = bytes.slice(0, length);
    while (result.length < length) result.push(value);
    return result;
}

function bytesFromText(text) {
    return Array.from(textEncoder.encode(String(text)));
}

function bytesToBase64(bytes) {
    let binary = '';
    bytes.forEach((byte) => { binary += String.fromCharCode(byte); });
    return btoa(binary);
}

function safeBase64ToBytes(text) {
    try {
        const binary = atob(String(text).replace(/\s+/g, ''));
        return Array.from(binary, (char) => char.charCodeAt(0));
    } catch (error) {
        return [];
    }
}

function hexToBytes(text) {
    const clean = String(text).replace(/\s+/g, '');
    const bytes = [];
    for (let i = 0; i < clean.length; i += 2) {
        const byte = Number.parseInt(clean.slice(i, i + 2), 16);
        if (!Number.isNaN(byte)) bytes.push(byte);
    }
    return bytes;
}

function hexByte(byte) {
    return (byte & 0xff).toString(16).padStart(2, '0');
}

function hexWord(word) {
    return `0x${(word >>> 0).toString(16).toUpperCase().padStart(8, '0')}`;
}

function hex64(value) {
    return `0x${(value & MASK64).toString(16).toUpperCase().padStart(16, '0')}`;
}

function bytesToHex(bytes) {
    return bytes.length ? bytes.map(hexByte).join(' ') : '(空)';
}

function bytesToBinary(bytes) {
    return bytes.length ? bytes.map((byte) => byte.toString(2).padStart(8, '0')).join(' ') : '(空)';
}

function bytesToGroupedHex(bytes, groupSize) {
    if (!bytes.length) return '(空)';
    const lines = [];
    for (let i = 0; i < bytes.length; i += groupSize) {
        const chunk = bytes.slice(i, i + groupSize);
        lines.push(`第 ${Math.floor(i / groupSize) + 1} 组 [${i}..${i + chunk.length - 1}]: ${bytesToHex(chunk)}`);
    }
    return lines.join('\n');
}

function bytesToGroupedBinary(bytes, groupSize) {
    if (!bytes.length) return '(空)';
    const lines = [];
    for (let i = 0; i < bytes.length; i += groupSize) {
        const chunk = bytes.slice(i, i + groupSize);
        lines.push(`第 ${Math.floor(i / groupSize) + 1} 组: ${bytesToBinary(chunk)}`);
    }
    return lines.join('\n');
}

function displayText(value, maxLength = 4000) {
    const text = String(value ?? '');
    if (text.length <= maxLength) return text || '(空)';
    return `${text.slice(0, maxLength)}\n... 已截断显示，原始长度 ${text.length} 个字符`;
}

function escapeHtml(value) {
    return String(value ?? '').replace(/[&<>"']/g, (char) => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
    }[char]));
}

function add32(...values) {
    return values.reduce((sum, value) => (sum + (value >>> 0)) >>> 0, 0);
}

function rotl(value, amount) {
    const bits = Number(amount) & 31;
    return ((value << bits) | (value >>> ((32 - bits) & 31))) >>> 0;
}

function rotr(value, amount) {
    const bits = Number(amount) & 31;
    return ((value >>> bits) | (value << ((32 - bits) & 31))) >>> 0;
}

function rotl64(value, amount) {
    const bits = amount & 63n;
    if (bits === 0n) return value & MASK64;
    return ((value << bits) | (value >> (64n - bits))) & MASK64;
}

function readU32BE(bytes, offset) {
    return (((bytes[offset] || 0) << 24) | ((bytes[offset + 1] || 0) << 16) | ((bytes[offset + 2] || 0) << 8) | (bytes[offset + 3] || 0)) >>> 0;
}

function readU32LE(bytes, offset) {
    return ((bytes[offset] || 0) | ((bytes[offset + 1] || 0) << 8) | ((bytes[offset + 2] || 0) << 16) | ((bytes[offset + 3] || 0) << 24)) >>> 0;
}

function readU64LE(bytes, offset) {
    let value = 0n;
    for (let i = 0; i < 8; i++) value |= BigInt(bytes[offset + i] || 0) << BigInt(i * 8);
    return value & MASK64;
}

function wordFromLittleEndian(bytes) {
    return ((bytes[0] || 0) | ((bytes[1] || 0) << 8) | ((bytes[2] || 0) << 16) | ((bytes[3] || 0) << 24)) >>> 0;
}

function wordsFromBlock(block) {
    return [0, 4, 8, 12].map((offset) => wordFromLittleEndian(block.slice(offset, offset + 4)));
}

function wordsToIndexedLines(words, perLine) {
    const lines = [];
    for (let i = 0; i < words.length; i += perLine) {
        lines.push(words.slice(i, i + perLine).map((word, j) => `W${String(i + j).padStart(2, '0')}=${hexWord(word)}`).join('  '));
    }
    return lines.join('\n');
}

function wordsToLines(words, perLine) {
    const lines = [];
    for (let i = 0; i < words.length; i += perLine) lines.push(words.slice(i, i + perLine).map(hexWord).join(' '));
    return lines.join('\n');
}

function wordsToLittleEndianHex(words) {
    const bytes = [];
    for (const word of words) {
        bytes.push(word & 0xff, (word >>> 8) & 0xff, (word >>> 16) & 0xff, (word >>> 24) & 0xff);
    }
    return bytes.map(hexByte).join('');
}

function pad2(value) {
    return String(value).padStart(2, '0');
}

function getErrorMessage(errorMsg) {
    const errorMap = {
        'non-hexadecimal': '十六进制格式错误',
        'invalid literal': '无效的数字格式',
        'decryption failed': '解密失败，可能是密钥、密文或填充不匹配',
        'incorrect padding': 'Base64 填充不正确',
        'ValueError': '数据格式错误',
        'not enough data': '输入数据太短',
        'RSA key format': 'RSA 密钥格式不正确',
        'Ciphertext with incorrect length': 'RSA 密文长度不正确'
    };

    for (const [keyword, friendlyMsg] of Object.entries(errorMap)) {
        if (String(errorMsg).toLowerCase().includes(keyword.toLowerCase())) return friendlyMsg;
    }
    return errorMsg || '操作失败';
}

const SHA256_K = [
    0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,
    0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,
    0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,
    0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,
    0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,
    0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,
    0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,
    0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2
];

const RIPEMD_R = [
    0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,7,4,13,1,10,6,15,3,12,0,9,5,2,14,11,8,
    3,10,14,4,9,15,8,1,2,7,0,6,13,11,5,12,1,9,11,10,0,8,12,4,13,3,7,15,14,5,6,2,
    4,0,5,9,7,12,2,10,14,1,3,8,11,6,15,13
];
const RIPEMD_RP = [
    5,14,7,0,9,2,11,4,13,6,15,8,1,10,3,12,6,11,3,7,0,13,5,10,14,15,8,12,4,9,1,2,
    15,5,1,3,7,14,6,9,11,8,12,2,10,0,4,13,8,6,4,1,3,11,15,0,5,12,2,13,9,7,10,14,
    12,15,10,4,1,5,8,7,6,2,13,14,0,3,9,11
];
const RIPEMD_S = [
    11,14,15,12,5,8,7,9,11,13,14,15,6,7,9,8,7,6,8,13,11,9,7,15,7,12,15,9,11,7,13,12,
    11,13,6,7,14,9,13,15,14,8,13,6,5,12,7,5,11,12,14,15,14,15,9,8,9,14,5,6,8,6,5,12,
    9,15,5,11,6,8,13,12,5,12,13,14,11,8,5,6
];
const RIPEMD_SP = [
    8,9,9,11,13,15,15,5,7,7,8,11,14,14,12,6,9,13,15,7,12,8,9,11,7,7,12,7,6,15,13,11,
    9,7,15,11,8,6,6,14,12,13,5,14,13,13,7,5,15,5,8,11,14,14,6,14,6,9,12,9,12,5,15,8,
    8,5,12,9,12,5,14,6,8,13,6,5,15,13,11,11
];

const MASK64 = (1n << 64n) - 1n;
const KECCAK_RHO = [
    [0, 36, 3, 41, 18],
    [1, 44, 10, 45, 2],
    [62, 6, 43, 15, 61],
    [28, 55, 25, 21, 56],
    [27, 20, 39, 8, 14]
];
const KECCAK_RC = [
    0x0000000000000001n,0x0000000000008082n,0x800000000000808an,0x8000000080008000n,
    0x000000000000808bn,0x0000000080000001n,0x8000000080008081n,0x8000000000008009n,
    0x000000000000008an,0x0000000000000088n,0x0000000080008009n,0x000000008000000an,
    0x000000008000808bn,0x800000000000008bn,0x8000000000008089n,0x8000000000008003n,
    0x8000000000008002n,0x8000000000000080n,0x000000000000800an,0x800000008000000an,
    0x8000000080008081n,0x8000000000008080n,0x0000000080000001n,0x8000000080008008n
];

const AES_SBOX = [
    0x63,0x7c,0x77,0x7b,0xf2,0x6b,0x6f,0xc5,0x30,0x01,0x67,0x2b,0xfe,0xd7,0xab,0x76,
    0xca,0x82,0xc9,0x7d,0xfa,0x59,0x47,0xf0,0xad,0xd4,0xa2,0xaf,0x9c,0xa4,0x72,0xc0,
    0xb7,0xfd,0x93,0x26,0x36,0x3f,0xf7,0xcc,0x34,0xa5,0xe5,0xf1,0x71,0xd8,0x31,0x15,
    0x04,0xc7,0x23,0xc3,0x18,0x96,0x05,0x9a,0x07,0x12,0x80,0xe2,0xeb,0x27,0xb2,0x75,
    0x09,0x83,0x2c,0x1a,0x1b,0x6e,0x5a,0xa0,0x52,0x3b,0xd6,0xb3,0x29,0xe3,0x2f,0x84,
    0x53,0xd1,0x00,0xed,0x20,0xfc,0xb1,0x5b,0x6a,0xcb,0xbe,0x39,0x4a,0x4c,0x58,0xcf,
    0xd0,0xef,0xaa,0xfb,0x43,0x4d,0x33,0x85,0x45,0xf9,0x02,0x7f,0x50,0x3c,0x9f,0xa8,
    0x51,0xa3,0x40,0x8f,0x92,0x9d,0x38,0xf5,0xbc,0xb6,0xda,0x21,0x10,0xff,0xf3,0xd2,
    0xcd,0x0c,0x13,0xec,0x5f,0x97,0x44,0x17,0xc4,0xa7,0x7e,0x3d,0x64,0x5d,0x19,0x73,
    0x60,0x81,0x4f,0xdc,0x22,0x2a,0x90,0x88,0x46,0xee,0xb8,0x14,0xde,0x5e,0x0b,0xdb,
    0xe0,0x32,0x3a,0x0a,0x49,0x06,0x24,0x5c,0xc2,0xd3,0xac,0x62,0x91,0x95,0xe4,0x79,
    0xe7,0xc8,0x37,0x6d,0x8d,0xd5,0x4e,0xa9,0x6c,0x56,0xf4,0xea,0x65,0x7a,0xae,0x08,
    0xba,0x78,0x25,0x2e,0x1c,0xa6,0xb4,0xc6,0xe8,0xdd,0x74,0x1f,0x4b,0xbd,0x8b,0x8a,
    0x70,0x3e,0xb5,0x66,0x48,0x03,0xf6,0x0e,0x61,0x35,0x57,0xb9,0x86,0xc1,0x1d,0x9e,
    0xe1,0xf8,0x98,0x11,0x69,0xd9,0x8e,0x94,0x9b,0x1e,0x87,0xe9,0xce,0x55,0x28,0xdf,
    0x8c,0xa1,0x89,0x0d,0xbf,0xe6,0x42,0x68,0x41,0x99,0x2d,0x0f,0xb0,0x54,0xbb,0x16
];
const AES_INV_SBOX = (() => {
    const inv = new Array(256);
    AES_SBOX.forEach((value, index) => { inv[value] = index; });
    return inv;
})();
const AES_RCON = [0x00,0x01,0x02,0x04,0x08,0x10,0x20,0x40,0x80,0x1b,0x36];

const SM4_SBOX = [
    0xd6,0x90,0xe9,0xfe,0xcc,0xe1,0x3d,0xb7,0x16,0xb6,0x14,0xc2,0x28,0xfb,0x2c,0x05,
    0x2b,0x67,0x9a,0x76,0x2a,0xbe,0x04,0xc3,0xaa,0x44,0x13,0x26,0x49,0x86,0x06,0x99,
    0x9c,0x42,0x50,0xf4,0x91,0xef,0x98,0x7a,0x33,0x54,0x0b,0x43,0xed,0xcf,0xac,0x62,
    0xe4,0xb3,0x1c,0xa9,0xc9,0x08,0xe8,0x95,0x80,0xdf,0x94,0xfa,0x75,0x8f,0x3f,0xa6,
    0x47,0x07,0xa7,0xfc,0xf3,0x73,0x17,0xba,0x83,0x59,0x3c,0x19,0xe6,0x85,0x4f,0xa8,
    0x68,0x6b,0x81,0xb2,0x71,0x64,0xda,0x8b,0xf8,0xeb,0x0f,0x4b,0x70,0x56,0x9d,0x35,
    0x1e,0x24,0x0e,0x5e,0x63,0x58,0xd1,0xa2,0x25,0x22,0x7c,0x3b,0x01,0x21,0x78,0x87,
    0xd4,0x00,0x46,0x57,0x9f,0xd3,0x27,0x52,0x4c,0x36,0x02,0xe7,0xa0,0xc4,0xc8,0x9e,
    0xea,0xbf,0x8a,0xd2,0x40,0xc7,0x38,0xb5,0xa3,0xf7,0xf2,0xce,0xf9,0x61,0x15,0xa1,
    0xe0,0xae,0x5d,0xa4,0x9b,0x34,0x1a,0x55,0xad,0x93,0x32,0x30,0xf5,0x8c,0xb1,0xe3,
    0x1d,0xf6,0xe2,0x2e,0x82,0x66,0xca,0x60,0xc0,0x29,0x23,0xab,0x0d,0x53,0x4e,0x6f,
    0xd5,0xdb,0x37,0x45,0xde,0xfd,0x8e,0x2f,0x03,0xff,0x6a,0x72,0x6d,0x6c,0x5b,0x51,
    0x8d,0x1b,0xaf,0x92,0xbb,0xdd,0xbc,0x7f,0x11,0xd9,0x5c,0x41,0x1f,0x10,0x5a,0xd8,
    0x0a,0xc1,0x31,0x88,0xa5,0xcd,0x7b,0xbd,0x2d,0x74,0xd0,0x12,0xb8,0xe5,0xb4,0xb0,
    0x89,0x69,0x97,0x4a,0x0c,0x96,0x77,0x7e,0x65,0xb9,0xf1,0x09,0xc5,0x6e,0xc6,0x84,
    0x18,0xf0,0x7d,0xec,0x3a,0xdc,0x4d,0x20,0x79,0xee,0x5f,0x3e,0xd7,0xcb,0x39,0x48
];
const SM4_FK = [0xa3b1bac6,0x56aa3350,0x677d9197,0xb27022dc];
const SM4_CK = [
    0x00070e15,0x1c232a31,0x383f464d,0x545b6269,0x70777e85,0x8c939aa1,0xa8afb6bd,0xc4cbd2d9,
    0xe0e7eef5,0xfc030a11,0x181f262d,0x343b4249,0x50575e65,0x6c737a81,0x888f969d,0xa4abb2b9,
    0xc0c7ced5,0xdce3eaf1,0xf8ff060d,0x141b2229,0x30373e45,0x4c535a61,0x686f767d,0x848b9299,
    0xa0a7aeb5,0xbcc3cad1,0xd8dfe6ed,0xf4fb0209,0x10171e25,0x2c333a41,0x484f565d,0x646b7279
];
