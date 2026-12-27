// Abre e fecha o menu no celular
const botaoMenu = document.querySelector(".menu-botao");
const menu = document.querySelector("#menu");

function alternarMenu(abrir) {
  menu.classList.toggle("aberto", abrir);
  botaoMenu.setAttribute("aria-expanded", abrir);
  botaoMenu.textContent = abrir ? "Fechar" : "Menu";
}

botaoMenu.addEventListener("click", () => {
  alternarMenu(!menu.classList.contains("aberto"));
});

document.addEventListener("keydown", (evento) => {
  if (evento.key === "Escape" && menu.classList.contains("aberto")) {
    alternarMenu(false);
    botaoMenu.focus();
  }
});
