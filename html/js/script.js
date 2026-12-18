const body = document.querySelector("body");
const button = document.querySelector(".btn-sombre");

function basculer() {
  body.classList.toggle("sombre");
  
  if (body.classList.contains("sombre")) {
    button.textContent = "Mode clair";
  } else {
    button.textContent = "Mode sombre";
  }
}
button.addEventListener("click", basculer);