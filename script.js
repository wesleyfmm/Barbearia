// Número de WhatsApp do salão/barbearia (55 + DDD + Número)
const WHATSAPP_SALAO = "5547996505230";

// Filtro por abas (Todos / Masculino / Feminino)
const abasFiltro = document.querySelectorAll(".tab-btn");
const cardsServico = document.querySelectorAll(".service-card");

abasFiltro.forEach(aba => {
  aba.addEventListener("click", () => {
    // Atualiza o visual do botão ativo
    abasFiltro.forEach(btn => btn.classList.remove("active"));
    aba.classList.add("active");

    const categoria = aba.getAttribute("data-filter");

    cardsServico.forEach(card => {
      if (categoria === "todos" || card.getAttribute("data-category") === categoria) {
        card.classList.remove("hidden");
      } else {
        card.classList.add("hidden");
      }
    });
  });
});

// Botões de cada serviço específico
const botoesServico = document.querySelectorAll(".btn-card");

botoesServico.forEach(botao => {
  botao.addEventListener("click", () => {
    const servico = botao.getAttribute("data-servico");
    const mensagem = `Olá! Vi a tabela de valores no site e gostaria de agendar: *${servico}*. Quais horários vocês têm disponíveis?`;
    
    abrirWhatsApp(mensagem);
  });
});

// Botões gerais de contato / consultar horários
const botoesGerais = document.querySelectorAll(".btn-wpp-geral");

botoesGerais.forEach(botao => {
  botao.addEventListener("click", () => {
    const mensagem = "Olá! Vim pelo site e gostaria de ver os horários disponíveis para agendar um atendimento.";
    
    abrirWhatsApp(mensagem);
  });
});

function abrirWhatsApp(texto) {
  const url = `https://wa.me{WHATSAPP_SALAO}?text=${encodeURIComponent(texto)}`;
  window.open(url, "_blank");
}


