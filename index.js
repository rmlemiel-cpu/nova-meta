const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let personagem = {
    nome: "Rei Mago",
    xp: 0,
    historico: []
};

function ganharXp(xpAtual, quantidade) {
    return xpAtual + quantidade;
}

function calcularNivel(xp) {
    return Math.floor(xp / 100) + 1;
}

function escolherAcao(opcao) {
    switch (opcao) {
        case 1:
            return 10;
        case 2:
            return 15;
        case 3:
            return 50;
        case 4:
            return 0;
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
function mostrarMenu() {
    console.log("Escolha uma ação:");
    console.log("1. Estudar programação (+10 XP)");
    console.log("2. Praticar código (+15 XP)");
    console.log("3. Concluir projeto (+50 XP)");
    console.log("4. Ver histórico");
    console.log("5. Sair");
}
function mostrarHistorico() {
    console.log("\n--- Histórico ---");
    personagem.historico.forEach((registro, indice) => {
        console.log(
            (indice + 1) + ". " + registro.acao + " = +" + registro.xp + "XP"
        );
    });
}
        
function executarAcao() {
    mostrarMenu();

rl.question("Escolha uma ação (1-5): ", (resposta) => {
    let opcao = Number(resposta);
    if (opcao === 4) {
        mostrarHistorico();
        executarAcao();
        return;
        
    } else if (opcao === 5) {
        console.log("Até a próxima, Rei Mago!");
        rl.close();
        return;
    }
    let quantidade = escolherAcao(opcao);
    let acao = nomeDaAcao(opcao);
    let nivelAnterior = calcularNivel(personagem.xp);

    personagem.xp = ganharXp(personagem.xp, quantidade);
    personagem.historico.push({
        acao: acao,
        xp: quantidade
    });

    let nivelAtual = calcularNivel(personagem.xp);

    if (nivelAtual > nivelAnterior) {
        console.log("LEVEL UP!");
        console.log("O Rei Mago alcançou o nível " + nivelAtual + "!");
    }

    console.log("Ação: " + acao);
    console.log("Novo XP: " + personagem.xp);
    console.log("Nivel atual: " + nivelAtual);
   

    executarAcao();
});
}

executarAcao();