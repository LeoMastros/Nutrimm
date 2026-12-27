// Calculadoras educativas. Nada do que é digitado sai do aparelho.
const ML_POR_KG = 36; // mililitros de água por quilo de peso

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
  campoPeso.removeAttribute("aria-invalid");
  campoAltura.removeAttribute("aria-invalid");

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

document.querySelector("#form-agua").addEventListener("submit", (evento) => {
  evento.preventDefault();
  const campoPeso = document.querySelector("#peso-agua");
  const resultado = document.querySelector("#resultado-agua");
  campoPeso.removeAttribute("aria-invalid");

  const peso = lerNumero(campoPeso);
  if (!pesoValido(peso)) {
    mostrarErro(resultado, campoPeso, "Digite o peso em quilos, entre 30 e 300.");
    return;
  }

  const litros = (peso * ML_POR_KG) / 1000;
  resultado.innerHTML = `
    <strong>${formatar(litros, 1)} litros</strong>
    <p>Estimativa com ${ML_POR_KG} ml por quilo de peso.</p>`;
});
