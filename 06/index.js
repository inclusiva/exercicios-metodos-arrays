const palavras = ["arroz", "feijão", "carne", "cerveja", "macarrão"];

const bebidasProibidas = palavras.some(function(item) {
    return item === "cerveja" || item === "vodka";
});

if (bebidasProibidas) {
    console.log("Revise sua lista, João. Possui bebida com venda proibida!");
} else {
    console.log("Tudo certo, vamos as compras!");
}

const palavras2 = ["arroz", "feijão", "carne", "macarrão"];

const bebidasProibidas2 = palavras2.some(function(item) {
    return item === "cerveja" || item === "vodka";
});

if (bebidasProibidas2) {
    console.log("Revise sua lista, João. Possui bebida com venda proibida!");
} else {
    console.log("Tudo certo, vamos as compras!");
}

/* Imprime:
Revise sua lista, João. Possui bebida com venda proibida!
Tudo certo, vamos as compras! */

// OUTRA FORMA DE FAZER
const palavras = ["arroz", "feijão", "carne", "cerveja", "macarrão"];
const palavras2 = ["arroz", "feijão", "carne", "macarrão"];

function verificarLista(lista) {
    const temProibida = lista.some(function(item) {
        return item === "cerveja" || item === "vodka";
    });

    if (temProibida) {
        console.log("Revise sua lista, João. Possui bebida com venda proibida!");
    } else {
        console.log("Tudo certo, vamos as compras!");
    }
}

verificarLista(palavras); 
verificarLista(palavras2); 

/* Imprime
Revise sua lista, João. Possui bebida com venda proibida!
Tudo certo, vamos as compras! */