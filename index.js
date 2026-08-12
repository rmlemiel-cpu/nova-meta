const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let personagem = {
    nome: "Rei Mago",
    xp: 0,
    inteligencia: 0,
    forca: 0,
    disciplina: 0,
    historico: []
    
};

function ganharXp(xpAtual, quantidade) {
    return xpAtual + quantidade;
}

function calcularNivel(xp) {
    return Math.floor(xp / 100) + 1;
}
function xpDoNivel(xp) {
    return xp % 100;

}
function barraDeXp(xp) {
    let preenchido = Math.floor(xp / 10);
    let vazio = 10 - preenchido;

    return "█".repeat(preenchido) + "░".repeat(vazio);
}

function escolherAcao(opcao) {
    switch (opcao) {
        case 1:
            return {
                xp: 10,
                atributo: "inteligencia"
            };
        case 2:
            return {
                xp: 15,
                atributo: "disciplina"
            };
        case 3:
            return {
                xp: 50,
                atributo: "forca"
            };
        case 4:
            return 0;
        default:
            return {
                xp: 0,
                atributo: null
    };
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
    console.log("5. Ver atributos");
    console.log("6. Ver status");
    console.log("7. Sair");
}
function mostrarHistorico() {
    console.log("\n--- Histórico ---");
    personagem.historico.forEach((registro, indice) => {
        console.log(
            (indice + 1) + ". " + registro.acao + " = +" + registro.xp + "XP"
        );
    });
}
  
function mostrarAtributos() {
    console.log("\n--- Atributos ---");
    console.log("Inteligência: " +personagem.inteligencia);
    console.log("Força: " + personagem.forca);
    console.log("Disciplina: " + personagem.disciplina);
}
function mostrarStatus () {
    console.log("\n========================");
    console.log("        REI MAGO       ");
    console.log("========================");
    console.log("Nível: "+ calcularNivel(personagem.xp));
    console.log("XP: " + xpDoNivel(personagem.xp) + " / 100");
    console.log("XP [" + barraDeXp(xpDoNivel(personagem.xp)) + "]");
    console.log("Inteligência: " + personagem.inteligencia);
    console.log("Força: "+ personagem.forca);
    console.log("Disciplina: " + personagem.disciplina);
    console.log("========================");
}



function executarAcao() {
    mostrarMenu();

rl.question("Escolha uma ação (1-5): ", (resposta) => {
    let opcao = Number(resposta);
    if (opcao === 4) {
        mostrarHistorico();
        executarAcao();
        return;

    }  else if (opcao ===5) {
        mostrarAtributos();
        executarAcao();
        return

    }  else if (opcao ===6) {
        mostrarStatus();
        executarAcao();
        return;

       
    } else if (opcao === 7) {
        console.log("Até a próxima, Rei Mago!");
        rl.close();
        return;
    }
    let resultado = escolherAcao(opcao);
    let acao = nomeDaAcao(opcao);
    let nivelAnterior = calcularNivel(personagem.xp);

    personagem.xp = ganharXp(personagem.xp, resultado.xp);
    personagem[resultado.atributo]++;
    personagem.historico.push({
        acao: acao,
        xp: resultado.xp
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