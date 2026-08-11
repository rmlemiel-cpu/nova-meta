const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let personagem = {
    nome: "Rei Mago",
    xp: 0
};

function ganharXp(xpAtual, quantidade) {
    return xpAtual + quantidade;
}

function calcularNivel(xp) {
    return Math.floor(xp / 100);
}

function escolherAcao(opcao) {
    switch (opcao) {
        case 1:
            return 10;
        case 2:
            return 15;
        case 3:
            return 50;
        default:
            return 0;
    }
}

function nomeDaAcao(opcao) {
    switch (opcao) {
        case 1:
            return "Estudar programação";
        case 2:
            return "Praticar código";
        case 3:
            return "Concluir projeto";
        default:
            return "Ação inválida";
    }
}

console.log("1 - Estudar programação (+10 XP)");
console.log("2 - Praticar código (+15 XP)");
console.log("3 - Concluir projeto (+50 XP)");

rl.question("Escolha uma ação (1-3): ", (resposta) => {
    let opcao = Number(resposta);
    let quantidade = escolherAcao(opcao);
    let acao = nomeDaAcao(opcao);

    personagem.xp = ganharXp(personagem.xp, quantidade);

    let nivelAtual = calcularNivel(personagem.xp);

    console.log("Ação: " + acao);
    console.log("Novo XP: " + personagem.xp);
    console.log("Nivel atual: " + nivelAtual);

    rl.close();
});