const btn = document.getElementById("generateBtn");
const input = document.getElementById("link");
const qrContainer = document.getElementById("qrcode");
const qrArea = document.querySelector(".qr-area");

btn.addEventListener("click", gerarQRCode);
input.addEventListener("keypress", e => {
  if (e.key === "Enter") gerarQRCode();
});

function gerarQRCode() {
  const link = input.value.trim();

  if (!link) {
    alert("Digite um link válido!");
    return;
  }

  qrContainer.innerHTML = "";
  qrArea.classList.add("active");

  const qr = new QRCode(qrContainer, {
    text: link,
    width: 180,
    height: 180,
    colorDark: "#003a8f",
    colorLight: "#ffffff",
    correctLevel: QRCode.CorrectLevel.H
  });

  qrContainer.classList.add("qr-fade");
}