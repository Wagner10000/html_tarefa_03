const form = document.getElementById("form-contato");
const tabela = document.getElementById("tabela-contatos").querySelector("tbody");

form.addEventListener("submit", function(event) {
  event.preventDefault(); // evita recarregar a página

  const nome = document.getElementById("nome").value;
  const telefone = document.getElementById("telefone").value;

  // cria nova linha
  const novaLinha = document.createElement("tr");
  novaLinha.innerHTML = `<td>${nome}</td><td>${telefone}</td>`;

  tabela.appendChild(novaLinha);

  // limpa os campos
  form.reset();
});