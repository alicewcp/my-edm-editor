// 初始化 Quill 視覺化編輯器
const quill = new Quill('#quill-editor', {
    theme: 'snow',
    modules: { toolbar: [['bold', 'italic'], [{ 'color': [] }], ['link', 'image']] }
});

const htmlInput = document.getElementById('html-raw-input');
const previewFrame = document.getElementById('preview-iframe');

// 更新預覽畫面
function updatePreview(html) {
    const doc = previewFrame.contentDocument;
    doc.open();
    doc.write(html);
    doc.close();
}

// 監聽視覺化編輯器內容變動
quill.on('text-change', () => {
    const html = quill.root.innerHTML;
    htmlInput.value = html; // 同步到 HTML 欄位
    updatePreview(html);
});

// 監聽 HTML 代碼變動
htmlInput.addEventListener('input', (e) => {
    const html = e.target.value;
    quill.root.innerHTML = html; // 同步回視覺化編輯器
    updatePreview(html);
});

// 切換 Tab 邏輯
function switchTab(tab) {
    document.getElementById('content-editor-container').style.display = tab === 'content' ? 'block' : 'none';
    document.getElementById('html-editor-container').style.display = tab === 'html' ? 'block' : 'none';
}

// 切換手機/電腦預覽
function resizePreview(width) {
    previewFrame.style.width = width;
}