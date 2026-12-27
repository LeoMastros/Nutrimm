// Monta a mensagem do WhatsApp conforme a pessoa preenche
const TELEFONE = "5513981580421";
const recado = document.querySelector("#recado");
const nome = document.querySelector("#nome");
const paraQuem = document.querySelector("#para-quem");
const plano = document.querySelector("#plano");
const previa = document.querySelector("#previa");
const enviar = document.querySelector("#enviar");

function montarMensagem() {
  const partes = [nome.value.trim() ? `Olá! Meu nome é ${nome.value.trim()}.` : "Olá!"];
  partes.push(`Gostaria de agendar uma consulta ${paraQuem.value}.`);

  if (plano.value.startsWith("O atendimento")) {
    partes.push(plano.value);
  } else if (plano.value) {
    partes.push(`Meu plano é ${plano.value}. Pode confirmar a cobertura?`);
  }
  return partes.join(" ");
}

function atualizar() {
  const mensagem = montarMensagem();
  previa.textContent = mensagem;
  enviar.href = `https://wa.me/${TELEFONE}?text=${encodeURIComponent(mensagem)}`;
}

recado.addEventListener("input", atualizar);
recado.addEventListener("submit", (evento) => {
  evento.preventDefault();
  enviar.click();
});
atualizar();

// O mapa do Google só carrega depois do clique, para proteger a privacidade
const quadroMapa = document.querySelector("#mapa-quadro");

function avisarMapaBloqueado() {
  const aviso = document.createElement("p");
  aviso.textContent = "O mapa não pôde ser exibido aqui. Use o botão “Abrir no Google Maps”.";
  quadroMapa.replaceChildren(aviso);
}

// O navegador avisa quando a página não tem permissão para mostrar outro site
document.addEventListener("securitypolicyviolation", (evento) => {
  if (evento.effectiveDirective === "frame-src") avisarMapaBloqueado();
});

document.querySelector("#abrir-mapa").addEventListener("click", () => {
  if (!navigator.onLine) {
    avisarMapaBloqueado();
    return;
  }
  const endereco = "R. Barão de Paranapiacaba, 233 - Encruzilhada, Santos - SP, 11050-251";
  const mapa = document.createElement("iframe");
  mapa.title = "Mapa do consultório da Nutrimm";
  mapa.src = `https://www.google.com/maps?q=${encodeURIComponent(endereco)}&z=17&output=embed`;
  quadroMapa.replaceChildren(mapa);
});
