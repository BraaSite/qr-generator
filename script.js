document.addEventListener('DOMContentLoaded', () => {
    const textInput = document.getElementById('text-input');
    const fgColorInput = document.getElementById('fg-color');
    const bgColorInput = document.getElementById('bg-color');
    const fgHex = document.getElementById('fg-hex');
    const bgHex = document.getElementById('bg-hex');
    const sizeInput = document.getElementById('qr-size');
    const generateBtn = document.getElementById('generate-btn');
    const downloadPngBtn = document.getElementById('download-png');
    const qrcodeContainer = document.getElementById('qrcode');
    const previewBox = document.getElementById('qr-preview-container');

    let qrcode = null;

    // Function to generate QR Code
    const generateQRCode = () => {
        const text = textInput.value.trim();
        const size = parseInt(sizeInput.value) || 256;
        const colorDark = fgColorInput.value;
        const colorLight = bgColorInput.value;

        if (!text) {
            alert('يرجى إدخال نص أو رابط أولاً');
            return;
        }

        // Clear previous QR
        qrcodeContainer.innerHTML = '';

        // Generate new QR
        qrcode = new QRCode(qrcodeContainer, {
            text: text,
            width: size,
            height: size,
            colorDark: colorDark,
            colorLight: colorLight,
            correctLevel: QRCode.CorrectLevel.H
        });

        // Add small delay to ensure QR is rendered before enabling download
        setTimeout(() => {
            const img = qrcodeContainer.querySelector('img');
            if (img) {
                downloadPngBtn.disabled = false;
            }
        }, 100);

        // Animation punch
        previewBox.style.transform = 'scale(0.95)';
        setTimeout(() => {
            previewBox.style.transform = 'scale(1)';
        }, 200);
    };

    // Update Hex labels
    fgColorInput.addEventListener('input', (e) => {
        fgHex.textContent = e.target.value.toUpperCase();
    });

    bgColorInput.addEventListener('input', (e) => {
        bgHex.textContent = e.target.value.toUpperCase();
    });

    // Generate on button click
    generateBtn.addEventListener('click', generateQRCode);

    // Initial generation
    generateQRCode();

    // Download functionality
    downloadPngBtn.addEventListener('click', () => {
        const img = qrcodeContainer.querySelector('img') || qrcodeContainer.querySelector('canvas');
        if (!img) return;

        let dataUrl = '';
        if (img.tagName === 'IMG') {
            dataUrl = img.src;
        } else if (img.tagName === 'CANVAS') {
            dataUrl = img.toDataURL('image/png');
        }

        const link = document.createElement('a');
        link.href = dataUrl;
        link.download = `my_qr_code_${Date.now()}.png`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    });

    // Auto-generate on input changes (optional, but smoother)
    // [textInput, fgColorInput, bgColorInput, sizeInput].forEach(el => {
    //     el.addEventListener('change', generateQRCode);
    // });
});
