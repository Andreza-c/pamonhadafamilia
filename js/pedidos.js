
// =====================================
// PAMONHA DA FAMÍLIA
// SISTEMA DE PEDIDOS PELO WHATSAPP
// =====================================

// Preços dos produtos
const precos = {
    doce: 11,
    salgada: 11,
    romeu: 12
};

// Campos de quantidade
const campoDoce = document.getElementById("doce");
const campoSalgada = document.getElementById("salgada");
const campoRomeu = document.getElementById("romeu");

// Elemento do total
const valorTotal = document.getElementById("valorTotal");

// Campos de pagamento
const pagamento = document.getElementById("pagamento");
const campoTroco = document.getElementById("campoTroco");
const precisaTroco = document.getElementById("precisaTroco");
const campoValorTroco = document.getElementById("campoValorTroco");
const valorTroco = document.getElementById("valorTroco");

// =====================================
// MOSTRAR OU OCULTAR CAMPOS DE TROCO
// =====================================

pagamento.addEventListener("change", function () {

    const dinheiro = pagamento.value === "Dinheiro";

    campoTroco.style.display = dinheiro ? "block" : "none";

    precisaTroco.required = dinheiro;

    if (!dinheiro) {
        precisaTroco.value = "";
        valorTroco.value = "";
        valorTroco.required = false;
        campoValorTroco.style.display = "none";
    }

});

// Exibe o valor do troco somente se escolher Sim
precisaTroco.addEventListener("change", function () {

    const precisa = precisaTroco.value === "Sim";

    campoValorTroco.style.display = precisa ? "block" : "none";

    valorTroco.required = precisa;

    if (!precisa) {
        valorTroco.value = "";
    }

});

// =====================================
// CALCULAR TOTAL DO PEDIDO
// =====================================

function calcularTotal() {

    const quantidadeDoce = Number(campoDoce.value);
    const quantidadeSalgada = Number(campoSalgada.value);
    const quantidadeRomeu = Number(campoRomeu.value);

    const total =
        quantidadeDoce * precos.doce +
        quantidadeSalgada * precos.salgada +
        quantidadeRomeu * precos.romeu;

    valorTotal.textContent = total.toLocaleString(
        "pt-BR",
        {
            style: "currency",
            currency: "BRL"
        }
    );

    return total;
}

// Atualizar total ao alterar quantidades
campoDoce.addEventListener("input", calcularTotal);
campoSalgada.addEventListener("input", calcularTotal);
campoRomeu.addEventListener("input", calcularTotal);

// =====================================
// ENVIO DO FORMULÁRIO
// =====================================

const formulario = document.getElementById("formPedido");

formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    // Dados do cliente
    const nome = document.getElementById("nome").value.trim();
    const endereco = document.getElementById("endereco").value.trim();

    // Dados do pagamento
    const formaPagamento = pagamento.value;
    const opcaoTroco = precisaTroco.value;
    const valorDoTroco = Number(valorTroco.value);

    // Quantidades
    const doce = Number(campoDoce.value);
    const salgada = Number(campoSalgada.value);
    const romeu = Number(campoRomeu.value);

    // Validar quantidades
    if (
        !Number.isInteger(doce) || doce < 0 ||
        !Number.isInteger(salgada) || salgada < 0 ||
        !Number.isInteger(romeu) || romeu < 0
    ) {
        alert("Informe quantidades inteiras válidas.");
        return;
    }

    // Quantidade total
    const quantidadeTotal = doce + salgada + romeu;

    if (quantidadeTotal === 0) {
        alert("Escolha pelo menos uma pamonha!");
        return;
    }

    // Validar forma de pagamento
    if (!formaPagamento) {
        alert("Selecione a forma de pagamento.");
        return;
    }

    // Calcular total
    const total = calcularTotal();

    // Validar troco
    if (formaPagamento === "Dinheiro") {

        if (!opcaoTroco) {
            alert("Informe se precisa de troco.");
            return;
        }

        if (opcaoTroco === "Sim") {

            if (!valorTroco || valorTroco <= 0) {
                alert("Informe o valor para o troco.");
                return;
            }

            if (valorTroco < total) {
                alert("O valor para o troco deve ser igual ou maior que o total do pedido.");
                return;
            }

        }
    }

    // Formatar valores
    const formatarMoeda = (valor) => valor.toLocaleString(
        "pt-BR",
        {
            style: "currency",
            currency: "BRL"
        }
    );

    // Emojis por códigos Unicode
    const emoji = {
        milho: String.fromCodePoint(0x1F33D),
        pessoa: String.fromCodePoint(0x1F464),
        local: String.fromCodePoint(0x1F4CD),
        carrinho: String.fromCodePoint(0x1F6D2),
        pacote: String.fromCodePoint(0x1F4E6),
        dinheiro: String.fromCodePoint(0x1F4B0),
        celular: String.fromCodePoint(0x1F4F1)
    };

    // =====================================
    // MONTAGEM DA MENSAGEM
    // =====================================

    let mensagem = `
${emoji.milho} *PEDIDO - PAMONHA DA FAMÍLIA*

${emoji.pessoa} *Cliente:* ${nome}

${emoji.local} *Endereço:* ${endereco}

${emoji.carrinho} *ITENS DO PEDIDO:*
`;

    if (doce > 0) {
        mensagem += `
${emoji.milho} Pamonha Doce com Queijo
${doce} x R$ 11,00 = ${formatarMoeda(doce * 11)}
`;
    }

    if (salgada > 0) {
        mensagem += `
${emoji.milho} Pamonha Salgada com Queijo
${salgada} x R$ 11,00 = ${formatarMoeda(salgada * 11)}
`;
    }

    if (romeu > 0) {
        mensagem += `
${emoji.milho} Pamonha Romeu e Julieta
${romeu} x R$ 12,00 = ${formatarMoeda(romeu * 12)}
`;
    }

    mensagem += `
${emoji.pacote} *Quantidade total:* ${quantidadeTotal} unidades

${emoji.dinheiro} *TOTAL:* ${formatarMoeda(total)}

*Forma de pagamento:* ${formaPagamento}
`;

    // Acrescentar informações de troco
    if (formaPagamento === "Dinheiro") {

        mensagem += `
*Precisa de troco:* ${opcaoTroco}
`;

        if (opcaoTroco === "Sim") {
            mensagem += `
*Troco para:* ${formatarMoeda(valorDoTroco)}
*Valor do troco:* ${formatarMoeda(valorDoTroco - total)}
`;
        }
    }

    mensagem += `
${emoji.celular} Pedido realizado pelo site!
`;

    // =====================================
    // ABRIR WHATSAPP
    // =====================================

    const telefone = "5535998244647";

    const textoCodificado = encodeURIComponent(mensagem);

    const linkWhatsApp = "https://api.whatsapp.com/send?phone=5535998244647&text=" + textoCodificado;

window.open(linkWhatsApp, "_blank");

});
