// Monte seu prato: ideias de refeição, sem conta e sem quantidade.
// Para mudar um prato, edite a lista abaixo. Cada opção tem:
//   imagem (arquivo em assets/img/alimentos), nome e jeito de preparo.
const REFEICOES = [
  {
    id: "cafe-da-manha",
    nome: "Café da manhã",
    plural: "cafés da manhã",
    convite: "um café da manhã",
    aviso: "",
    grupos: [
      {
        nome: "Para começar",
        opcoes: [
          { imagem: "pao", nome: "Pão francês", jeito: "na chapa" },
          { imagem: "tapioca", nome: "Tapioca", jeito: "dourada na frigideira" },
          { imagem: "cuscuz", nome: "Cuscuz de milho", jeito: "quentinho, com um fio de azeite" },
          { imagem: "aveia", nome: "Mingau de aveia", jeito: "com canela" },
        ],
      },
      {
        nome: "Para acompanhar",
        opcoes: [
          { imagem: "ovo", nome: "Ovo", jeito: "mexido bem cremoso" },
          { imagem: "queijo", nome: "Queijo branco", jeito: "grelhado com orégano" },
          { imagem: "abacate", nome: "Abacate", jeito: "amassado com limão" },
          { imagem: "iogurte", nome: "Iogurte natural", jeito: "com frutas picadas" },
        ],
      },
      {
        nome: "Fruta",
        opcoes: [
          { imagem: "mamao", nome: "Mamão", jeito: "com raspas de limão" },
          { imagem: "banana", nome: "Banana", jeito: "em rodelas, com canela" },
          { imagem: "melancia", nome: "Melancia", jeito: "bem gelada" },
          { imagem: "laranja", nome: "Laranja", jeito: "em gomos" },
          { imagem: "uva", nome: "Uva", jeito: "direto do cacho" },
        ],
      },
      {
        nome: "Para beber",
        opcoes: [
          { imagem: "cafe", nome: "Café", jeito: "passado na hora" },
          { imagem: "leite", nome: "Leite", jeito: "quente ou gelado" },
          { imagem: "cha", nome: "Chá", jeito: "de erva-cidreira" },
        ],
      },
    ],
  },
  {
    id: "almoco",
    nome: "Almoço",
    plural: "almoços",
    convite: "um almoço",
    aviso: "",
    grupos: [
      {
        nome: "Arroz, massas e raízes",
        opcoes: [
          { imagem: "arroz", nome: "Arroz", jeito: "soltinho, com alho" },
          { imagem: "macarrao", nome: "Macarrão", jeito: "ao molho de tomate caseiro" },
          { imagem: "batata", nome: "Batata", jeito: "assada com alecrim" },
          { imagem: "mandioca", nome: "Mandioca", jeito: "cozida na manteiga" },
          { imagem: "cuscuz", nome: "Cuscuz", jeito: "de panela, com legumes" },
        ],
      },
      {
        nome: "Feijões",
        opcoes: [
          { imagem: "feijao", nome: "Feijão", jeito: "com louro e cebola" },
          { imagem: "lentilha", nome: "Lentilha", jeito: "refogada com cebola dourada" },
          { imagem: "grao", nome: "Grão-de-bico", jeito: "com páprica" },
          { imagem: "ervilha", nome: "Ervilha", jeito: "fresca, com hortelã" },
        ],
      },
      {
        nome: "Carnes, peixes e ovos",
        opcoes: [
          { imagem: "frango", nome: "Frango", jeito: "assado com ervas" },
          { imagem: "peixe", nome: "Peixe", jeito: "grelhado no limão" },
          { imagem: "carne", nome: "Carne", jeito: "de panela, bem macia" },
          { imagem: "ovo", nome: "Ovo", jeito: "frito na hora" },
        ],
      },
      {
        nome: "Legumes e verduras",
        opcoes: [
          { imagem: "cenoura", nome: "Cenoura", jeito: "ralada com limão" },
          { imagem: "brocolis", nome: "Brócolis", jeito: "no alho" },
          { imagem: "abobora", nome: "Abóbora", jeito: "assada com alecrim" },
          { imagem: "berinjela", nome: "Berinjela", jeito: "ao forno, com tomate" },
          { imagem: "tomate", nome: "Tomate", jeito: "com manjericão" },
          { imagem: "folhas", nome: "Salada de folhas", jeito: "com azeite e limão" },
        ],
      },
      {
        nome: "Fruta",
        opcoes: [
          { imagem: "laranja", nome: "Laranja", jeito: "em gomos" },
          { imagem: "melancia", nome: "Melancia", jeito: "bem gelada" },
          { imagem: "roma", nome: "Romã", jeito: "às colheradas" },
          { imagem: "maca", nome: "Maçã", jeito: "assada com canela" },
        ],
      },
    ],
  },
  {
    id: "lanche-da-tarde",
    nome: "Lanche da tarde",
    plural: "lanches da tarde",
    convite: "um lanche da tarde",
    aviso: "",
    grupos: [
      {
        nome: "Para matar a vontade",
        opcoes: [
          { imagem: "bolo", nome: "Bolo caseiro", jeito: "de laranja" },
          { imagem: "pipoca", nome: "Pipoca", jeito: "feita na panela" },
          { imagem: "castanhas", nome: "Castanhas", jeito: "tostadas" },
          { imagem: "iogurte", nome: "Iogurte natural", jeito: "com frutas picadas" },
          { imagem: "pao", nome: "Pão", jeito: "com queijo derretido" },
        ],
      },
      {
        nome: "Fruta",
        opcoes: [
          { imagem: "maca", nome: "Maçã", jeito: "com pasta de amendoim" },
          { imagem: "banana", nome: "Banana", jeito: "na frigideira, com canela" },
          { imagem: "uva", nome: "Uva", jeito: "congelada" },
          { imagem: "mamao", nome: "Mamão", jeito: "com limão" },
        ],
      },
      {
        nome: "Para beber",
        opcoes: [
          { imagem: "cafe", nome: "Café", jeito: "coado" },
          { imagem: "cha", nome: "Chá", jeito: "gelado, com limão" },
          { imagem: "leite", nome: "Leite", jeito: "batido com fruta" },
        ],
      },
    ],
  },
  {
    id: "jantar",
    nome: "Jantar",
    plural: "jantares",
    convite: "um jantar",
    aviso: "",
    grupos: [
      {
        nome: "Arroz, massas e raízes",
        opcoes: [
          { imagem: "macarrao", nome: "Macarrão", jeito: "ao alho e óleo" },
          { imagem: "batata", nome: "Batata", jeito: "em purê" },
          { imagem: "mandioca", nome: "Mandioca", jeito: "em creme, bem quentinho" },
          { imagem: "arroz", nome: "Arroz", jeito: "de forno" },
          { imagem: "tapioca", nome: "Tapioca", jeito: "com recheio salgado" },
        ],
      },
      {
        nome: "Carnes, ovos e feijões",
        opcoes: [
          { imagem: "ovo", nome: "Omelete", jeito: "com queijo e ervas" },
          { imagem: "frango", nome: "Frango", jeito: "desfiado com tomate" },
          { imagem: "peixe", nome: "Peixe", jeito: "ao forno, com cebola" },
          { imagem: "grao", nome: "Grão-de-bico", jeito: "refogado, com cominho" },
          { imagem: "lentilha", nome: "Lentilha", jeito: "em sopa" },
        ],
      },
      {
        nome: "Legumes e verduras",
        opcoes: [
          { imagem: "tomate", nome: "Tomate", jeito: "assado com azeite" },
          { imagem: "abobora", nome: "Abóbora", jeito: "em cubos, com sálvia" },
          { imagem: "brocolis", nome: "Brócolis", jeito: "gratinado" },
          { imagem: "berinjela", nome: "Berinjela", jeito: "na chapa" },
          { imagem: "cenoura", nome: "Cenoura", jeito: "caramelizada no forno" },
        ],
      },
      {
        nome: "Para fechar",
        opcoes: [
          { imagem: "folhas", nome: "Salada de folhas", jeito: "com molho de mostarda" },
          { imagem: "melancia", nome: "Melancia", jeito: "em cubos" },
          { imagem: "uva", nome: "Uva", jeito: "gelada" },
          { imagem: "laranja", nome: "Laranja", jeito: "com canela" },
        ],
      },
    ],
  },
  {
    id: "ceia",
    nome: "Ceia",
    plural: "ceias",
    convite: "uma ceia",
    aviso: "Nem todo mundo faz ceia. Ela entra quando bate fome antes de dormir.",
    grupos: [
      {
        nome: "Para beber",
        opcoes: [
          { imagem: "cha", nome: "Chá", jeito: "de camomila" },
          { imagem: "leite", nome: "Leite", jeito: "morno, com canela" },
        ],
      },
      {
        nome: "Para acompanhar",
        opcoes: [
          { imagem: "iogurte", nome: "Iogurte natural", jeito: "com frutas picadas" },
          { imagem: "aveia", nome: "Mingau de aveia", jeito: "com banana" },
          { imagem: "queijo", nome: "Queijo branco", jeito: "em fatias" },
          { imagem: "castanhas", nome: "Castanhas", jeito: "um punhadinho" },
        ],
      },
      {
        nome: "Fruta",
        opcoes: [
          { imagem: "banana", nome: "Banana", jeito: "amassada com aveia" },
          { imagem: "mamao", nome: "Mamão", jeito: "em cubos" },
          { imagem: "maca", nome: "Maçã", jeito: "cozida com cravo" },
          { imagem: "uva", nome: "Uva", jeito: "direto do cacho" },
        ],
      },
    ],
  },
];

const abas = document.querySelector("#refeicoes");
const mesa = document.querySelector("#mesa");
const cardapio = document.querySelector("#cardapio");
const titulo = document.querySelector("#cardapio-titulo");
const contagem = document.querySelector("#contagem");
const avisoRefeicao = document.querySelector("#aviso-refeicao");
const trocas = document.querySelector("#trocas");
const agendar = document.querySelector("#agendar-prato");

// Guarda a opção escolhida de cada grupo, em cada refeição
const escolhas = REFEICOES.map((refeicao) => refeicao.grupos.map(() => 0));
let atual = 1; // começa no almoço

function criar(tag, classe, texto) {
  const elemento = document.createElement(tag);
  if (classe) elemento.className = classe;
  if (texto) elemento.textContent = texto;
  return elemento;
}

function criarImagem(nomeDoArquivo) {
  const imagem = criar("img");
  imagem.src = `assets/img/alimentos/${nomeDoArquivo}.svg`;
  imagem.alt = "";
  imagem.width = 200;
  imagem.height = 200;
  return imagem;
}

function escolhido(indiceGrupo) {
  return REFEICOES[atual].grupos[indiceGrupo].opcoes[escolhas[atual][indiceGrupo]];
}

// Monta a tela inteira de uma refeição
function mostrarRefeicao() {
  const refeicao = REFEICOES[atual];

  abas.querySelectorAll("button").forEach((aba, i) => {
    aba.setAttribute("aria-pressed", i === atual);
  });

  mesa.dataset.itens = refeicao.grupos.length;
  mesa.replaceChildren();
  trocas.replaceChildren();

  refeicao.grupos.forEach((grupo, g) => {
    // azulejo grande da mesa
    const azulejo = criar("button", "prato");
    azulejo.type = "button";
    azulejo.addEventListener("click", () => {
      trocar(g, (escolhas[atual][g] + 1) % grupo.opcoes.length);
    });
    mesa.append(azulejo);

    // lista de opções do grupo
    const campo = criar("div", "troca");
    const nomeDoGrupo = criar("h3", "", grupo.nome);
    nomeDoGrupo.id = `nome-grupo-${g}`;
    campo.append(nomeDoGrupo);
    const lista = criar("div", "opcoes");
    lista.setAttribute("role", "radiogroup");
    lista.setAttribute("aria-labelledby", nomeDoGrupo.id);
    grupo.opcoes.forEach((opcao, o) => {
      const rotulo = criar("label", "opcao");
      const marcador = criar("input");
      marcador.type = "radio";
      marcador.name = `grupo-${g}`;
      marcador.addEventListener("change", () => trocar(g, o));
      rotulo.append(marcador, criarImagem(opcao.imagem), criar("span", "", opcao.nome));
      lista.append(rotulo);
    });
    campo.append(lista);
    trocas.append(campo);
    desenhar(g);
  });

  const total = refeicao.grupos.reduce((soma, grupo) => soma * grupo.opcoes.length, 1);
  contagem.textContent = `${total.toLocaleString("pt-BR")} ${refeicao.plural} diferentes`;
  titulo.textContent = refeicao.nome;
  avisoRefeicao.textContent = refeicao.aviso;
  avisoRefeicao.hidden = !refeicao.aviso;
  escreverCardapio();
}

// Atualiza um azulejo da mesa e a opção marcada
function desenhar(g) {
  const opcao = escolhido(g);
  const azulejo = mesa.children[g];
  azulejo.replaceChildren(criarImagem(opcao.imagem), criar("span", "", opcao.nome));
  azulejo.setAttribute("aria-label", `${opcao.nome}. Trocar por outra opção`);
  trocas.children[g].querySelectorAll(".opcao").forEach((rotulo, o) => {
    const marcada = o === escolhas[atual][g];
    rotulo.classList.toggle("marcada", marcada);
    rotulo.querySelector("input").checked = marcada;
    if (marcada) {
      mostrarNaFila(rotulo);
    }
  });
}

// No celular as opções ficam em fila: rola a fila até a opção marcada, sem mexer na página
function mostrarNaFila(rotulo) {
  const fila = rotulo.parentElement;
  const areaDaFila = fila.getBoundingClientRect();
  const areaDaOpcao = rotulo.getBoundingClientRect();
  const margem = parseFloat(getComputedStyle(fila).paddingLeft);

  if (areaDaOpcao.left < areaDaFila.left + margem) {
    fila.scrollLeft -= areaDaFila.left + margem - areaDaOpcao.left;
  } else if (areaDaOpcao.right > areaDaFila.right - margem) {
    fila.scrollLeft += areaDaOpcao.right - (areaDaFila.right - margem);
  }
}

function trocar(g, novaOpcao) {
  escolhas[atual][g] = novaOpcao;
  desenhar(g);
  const semAnimacao = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!semAnimacao) {
    mesa.children[g].firstChild.animate(
      [{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }],
      { duration: 220, easing: "ease-out" },
    );
  }
  escreverCardapio();
}

// Escreve o cardápio e prepara a mensagem do WhatsApp
function escreverCardapio() {
  const refeicao = REFEICOES[atual];
  const itens = refeicao.grupos.map((_, g) => escolhido(g));

  cardapio.replaceChildren(
    ...itens.map((opcao) => {
      const linha = criar("li");
      linha.append(criar("strong", "", opcao.nome), ` ${opcao.jeito}`);
      return linha;
    }),
  );

  const nomes = itens.map((opcao) => opcao.nome.toLowerCase()).join(", ");
  const mensagem = `Olá! Montei ${refeicao.convite} no site (${nomes}) e gostaria de agendar uma consulta.`;
  agendar.href = `https://wa.me/5513981580421?text=${encodeURIComponent(mensagem)}`;
}

// Mostra uma combinação diferente da que está na tela
document.querySelector("#outra-combinacao").addEventListener("click", () => {
  REFEICOES[atual].grupos.forEach((grupo, g) => {
    const passo = 1 + Math.floor(Math.random() * (grupo.opcoes.length - 1));
    trocar(g, (escolhas[atual][g] + passo) % grupo.opcoes.length);
  });
});

REFEICOES.forEach((refeicao, i) => {
  const aba = criar("button", "", refeicao.nome);
  aba.type = "button";
  aba.addEventListener("click", () => {
    atual = i;
    mostrarRefeicao();
  });
  abas.append(aba);
});

mostrarRefeicao();
