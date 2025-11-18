const azMobileRe = /^(?:(?:\+?994)|0)\s*(?:50|51|55|60|70|77|99)[\s-]?\d{3}[\s-]?\d{2}[\s-]?\d{2}$/;

let validPhone = false;

const popup = document.querySelector("#popup");
const yesBtn = document.querySelector("#yesBtn");
const noBtn = document.querySelector("#noBtn");

const successPopup = document.querySelector("#successPopup");
const okBtn = document.querySelector("#okBtn");

document.querySelector("#tel").addEventListener('input', function(ev) {
    validPhone = azMobileRe.test(ev.target.value);
});

document.querySelector('form').addEventListener('submit', function(ev) {
  ev.preventDefault();
  if (validPhone) {
    popup.classList.remove("hidden");
  } else {
    alert("Telefon nömrəsini düzgün daxil et!");
  }
});

noBtn.addEventListener("click", function () {
  popup.classList.add("hidden"); 
});

yesBtn.addEventListener("click", function () {
  popup.classList.add("hidden");
  successPopup.classList.remove("hidden");  // ✔ sifariş təsdiqləndi popup açılır
});

okBtn.addEventListener("click", function () {
  successPopup.classList.add("hidden"); 
});
