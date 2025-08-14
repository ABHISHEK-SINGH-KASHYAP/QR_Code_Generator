const qrInput = document.getElementById('qrInput');
const generateBtn = document.getElementById('generateBtn');
const qrImage = document.getElementById('qrImage');

generateBtn.addEventListener('click', () => {
    let qrText = qrInput.value.trim();

    if (qrText === "") {
        alert("Please enter some text or a URL.");
        return;
    }

    let qrURL = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(qrText)}`;
    
    qrImage.src = qrURL;
    qrImage.style.display = "block";
});
