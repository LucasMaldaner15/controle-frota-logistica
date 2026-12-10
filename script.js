const VEICULOS_INICIAIS = [
  { id: 1, placa: "BRA-2E19", modelo: "Mercedes Accelo", motorista: "Carlos Silva", status: "Disponível" },
  { id: 2, placa: "XYZ-9876", modelo: "Scania R450", motorista: "Ana Souza", status: "Manutenção" }
];

const ENTREGAS_INICIAIS = [
  { id: 101, veiculoId: 1, destino: "Brasília/DF", valor_carga: 18500.00, prazo: "2026-12-15" }
];

// Carrega do localStorage ou usa os dados iniciais
let veiculos = JSON.parse(localStorage.getItem("frota_veiculos")) || VEICULOS_INICIAIS;
let entregas = JSON.parse(localStorage.getItem("frota_entregas")) || ENTREGAS_INICIAIS;

function salvarDados() {
  localStorage.setItem("frota_veiculos", JSON.stringify(veiculos));
  localStorage.setItem("frota_entregas", JSON.stringify(entregas));
}

const formVeiculo = document.getElementById("form-veiculo");
const listaVeiculos = document.getElementById("lista-veiculos");

function renderizarVeiculos() {
  listaVeiculos.innerHTML = "";
  veiculos.forEach((v) => {
    const card = document.createElement("div");
    card.classList.add("card");
    if (v.status === "Manutenção") {
      card.classList.add("erro");
    }
    card.innerHTML = `
      <h3>${v.modelo} <small>(${v.placa})</small></h3>
      <p><strong>Motorista:</strong> ${v.motorista}</p>
      <p><strong>Status:</strong> <span class="badge-status">${v.status}</span></p>
    `;
    listaVeiculos.appendChild(card);
  });
  if (typeof atualizarSelectVeiculos === "function") {
    atualizarSelectVeiculos();
  }
}

formVeiculo.addEventListener("submit", (e) => {
  e.preventDefault();
  const novoVeiculo = {
    id: Date.now(),
    placa: document.getElementById("placa").value.toUpperCase(),
    modelo: document.getElementById("modelo").value,
    motorista: document.getElementById("motorista").value,
    status: document.getElementById("status").value
  };
  veiculos.push(novoVeiculo);
  salvarDados();
  formVeiculo.reset();
  renderizarVeiculos();
});

const formEntrega = document.getElementById("form-entrega");
const listaEntregas = document.getElementById("lista-entregas");
const selectVeiculo = document.getElementById("veiculoId");

function atualizarSelectVeiculos() {
  selectVeiculo.innerHTML = '<option value="">Selecione o Veículo...</option>';
  veiculos.forEach((v) => {
    const option = document.createElement("option");
    option.value = v.id;
    option.textContent = `${v.placa} - ${v.modelo}`;
    selectVeiculo.appendChild(option);
  });
}

function renderizarEntregas() {
  listaEntregas.innerHTML = "";
  entregas.forEach((ent) => {
    const veiculo = veiculos.find((v) => v.id == ent.veiculoId);
    const nomeVeiculo = veiculo ? `${veiculo.placa} (${veiculo.motorista})` : "Veículo não encontrado";
    const valorFormatado = Number(ent.valor_carga).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
    const dataFormatada = ent.prazo.split("-").reverse().join("/");
    const card = document.createElement("div");
    card.classList.add("card");
    card.innerHTML = `
      <h3>Carga #${ent.id}</h3>
      <p><strong>Veículo:</strong> ${nomeVeiculo}</p>
      <p><strong>Valor:</strong> ${valorFormatado}</p>
      <div class="card-rodape">
        <span>📍 ${ent.destino}</span>
        <span>📅 ${dataFormatada}</span>
      </div>
    `;
    listaEntregas.appendChild(card);
  });
}

formEntrega.addEventListener("submit", (e) => {
  e.preventDefault();
  const novaEntrega = {
    id: Math.floor(100 + Math.random() * 900),
    veiculoId: document.getElementById("veiculoId").value,
    destino: document.getElementById("destino").value,
    valor_carga: document.getElementById("valor_carga").value,
    prazo: document.getElementById("prazo").value
  };
  entregas.push(novaEntrega);
  salvarDados();
  formEntrega.reset();
  renderizarEntregas();
});

renderizarVeiculos();
renderizarEntregas();
