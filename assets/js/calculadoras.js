// Calculadora educativa de IMC. Nada do que é digitado sai do aparelho.

// Faixas de IMC da OMS para adultos
const FAIXAS = [
  { ate: 18.5, texto: "Abaixo de 18,5, a faixa que a OMS chama de baixo peso." },
  { ate: 25, texto: "Entre 18,5 e 24,9, a faixa de referência da OMS para adultos." },
  { ate: 30, texto: "Entre 25 e 29,9, a faixa que a OMS chama de sobrepeso." },
  { ate: Infinity, texto: "A partir de 30, a faixa que a OMS chama de obesidade." },
];

// Aceita vírgula ou ponto: "1,65" e "1.65"
function lerNumero(campo) {
  return parseFloat(campo.value.trim().replace(",", "."));
}

function formatar(numero, casas) {
  return numero.toLocaleString("pt-BR", {
    minimumFractionDigits: casas,
    maximumFractionDigits: casas,
  });
}

function mostrarErro(resultado, campo, mensagem) {
  resultado.innerHTML = "";
  const p = document.createElement("p");
  p.className = "erro";
  p.textContent = mensagem;
  resultado.append(p);
  campo.setAttribute("aria-invalid", "true");
  campo.setAttribute("aria-describedby", resultado.id); // o leitor de tela lê o erro junto do campo
  campo.focus();
}

function pesoValido(peso) {
  return peso >= 30 && peso <= 300;
}

document.querySelector("#form-imc").addEventListener("submit", (evento) => {
  evento.preventDefault();
  const campoPeso = document.querySelector("#peso");
  const campoAltura = document.querySelector("#altura");
  const resultado = document.querySelector("#resultado-imc");
  [campoPeso, campoAltura].forEach((campo) => {
    campo.removeAttribute("aria-invalid");
    campo.removeAttribute("aria-describedby");
  });

  const peso = lerNumero(campoPeso);
  let altura = lerNumero(campoAltura);
  if (altura > 3) altura = altura / 100; // digitou em centímetros

  if (!pesoValido(peso)) {
    mostrarErro(resultado, campoPeso, "Digite o peso em quilos, entre 30 e 300.");
    return;
  }
  if (!(altura >= 1.2 && altura <= 2.5)) {
    mostrarErro(resultado, campoAltura, "Digite a altura em metros. Exemplo: 1,65.");
    return;
  }

  // Arredonda antes de comparar, para o texto combinar com o número exibido
  const imc = Math.round((peso / (altura * altura)) * 10) / 10;
  const faixa = FAIXAS.find((item) => imc < item.ate);
  const posicao = ((Math.min(Math.max(imc, 15), 40) - 15) / 25) * 100;

  resultado.innerHTML = `
    <strong>${formatar(imc, 1)}</strong>
    <p>${faixa.texto}</p>
    <div class="regua" aria-hidden="true">
      <span>até 18,4</span><span>18,5 a 24,9</span><span>25 a 29,9</span><span>30 ou mais</span>
      <i style="left: ${posicao}%"></i>
    </div>`;
});
