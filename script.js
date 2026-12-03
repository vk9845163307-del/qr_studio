const form = document.getElementById("qr-form");
const urlInput = document.getElementById("url-input");
const errorMsg = document.getElementById("error-msg");
const resultBox = document.getElementById("qr-result");
const qrContainer = document.getElementById("qrcode");
const downloadBtn = document.getElementById("download-btn");

let qrInstance = null;

function normalizeUrl(rawValue) {
  const trimmed = rawValue.trim();
  if (!trimmed) return null;
  const withProtocol = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  try {
    const parsed = new URL(withProtocol);
    return parsed.href;
  } catch {
    return null;
  }
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  errorMsg.hidden = true;

  const validUrl = normalizeUrl(urlInput.value);
  if (!validUrl) {
    errorMsg.textContent = "Please enter a valid link (e.g., https://example.com).";
    errorMsg.hidden = false;
    return;
  }

  qrContainer.innerHTML = "";
  qrInstance = new QRCode(qrContainer, {
    text: validUrl,
    width: 200,
    height: 200,
    correctLevel: QRCode.CorrectLevel.H
  });

  resultBox.hidden = false;

  setTimeout(() => {
    const canvas = qrContainer.querySelector("canvas");
    const img = qrContainer.querySelector("img");
    if (canvas) {
      downloadBtn.href = canvas.toDataURL("image/png");
    } else if (img) {
      downloadBtn.href = img.src;
    }
  }, 80);
});
