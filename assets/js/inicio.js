// Painel de azulejos: mostra a dica do alimento tocado.
// Para mudar um texto, edite data-nome e data-dica no index.html.
const azulejos = document.querySelectorAll(".azulejo");
const painelNome = document.querySelector("#painel-nome");
const painelDica = document.querySelector("#painel-dica");

azulejos.forEach((azulejo) => {
  azulejo.addEventListener("click", () => {
    azulejos.forEach((item) => item.setAttribute("aria-pressed", item === azulejo));
    painelNome.textContent = azulejo.dataset.nome;
    painelDica.textContent = azulejo.dataset.dica;
  });
});

// Dica em destaque (resumo dos 10 passos da página de dicas)
const dicas = [
  {
    titulo: "Comida de verdade é a base do prato",
    texto: "Alimentos in natura ou minimamente processados, em grande variedade e principalmente de origem vegetal: frutas, legumes, verduras, grãos e raízes.",
  },
  {
    titulo: "Óleo, sal e açúcar em pequenas quantidades",
    texto: "Em pequenas quantidades, eles temperam e dão sabor sem tomar conta da refeição.",
  },
  {
    titulo: "Processado acompanha, não substitui",
    texto: "Queijos, pães e conservas acompanham bem uma refeição, mas não precisam ser a refeição.",
  },
  {
    titulo: "Lista de ingredientes longa? Desconfie",
    texto: "Refrigerante, biscoito recheado e macarrão instantâneo são exemplos. A lista de ingredientes longa ajuda a reconhecer.",
  },
  {
    titulo: "Guarde o celular na hora de comer",
    texto: "Sem celular nem televisão, fica mais fácil perceber o sabor e a hora em que a fome passou.",
  },
  {
    titulo: "Chame alguém para a mesa",
    texto: "Dividir a mesa aproxima as pessoas e deixa a refeição mais calma.",
  },
  {
    titulo: "Passe na feira esta semana",
    texto: "Dê preferência aos lugares com variedade de alimentos frescos e da estação.",
  },
  {
    titulo: "Cozinhe e ensine alguém de casa",
    texto: "Quem prepara a própria comida escolhe o que entra nela. Se você já cozinha, ensine alguém de casa.",
  },
  {
    titulo: "Planeje o cardápio da semana",
    texto: "Organizar a despensa e o cardápio da semana evita decidir tudo na hora do cansaço.",
  },
  {
    titulo: "Leia o rótulo antes da embalagem",
    texto: "Palavras como “fit” e “natural” na embalagem não dizem tudo. Leia o rótulo antes de escolher.",
  },
];
const dicaTitulo = document.querySelector("#dica-titulo");
const dicaTexto = document.querySelector("#dica-texto");
let atual = 8; // começa na mesma dica que já está escrita no HTML

document.querySelector("#outra-dica").addEventListener("click", () => {
  atual = (atual + 1) % dicas.length;
  dicaTitulo.textContent = dicas[atual].titulo;
  dicaTexto.textContent = dicas[atual].texto;
});
