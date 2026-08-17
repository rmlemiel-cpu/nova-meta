const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// ======================
//         AÇÕES
// ======================
const acoes = [
    {
        nome: "Estudar programação",
        xp: 10,
        atributo: "inteligencia"
    },
    {
        nome: "Praticar código",
        xp: 15,
        atributo: "disciplina"
    },
    {
        nome: "Concluir projeto",
        evento: "projeto_concluido"
    }
];

const OPCOES = {
    HISTORICO: 4,
    ATRIBUTOS: 5,
    STATUS: 6,
    MISSOES: 7,
    CONCLUIR_MISSAO: 8,
    SAIR: 9
};

const CONFIG = {
    XP_POR_NIVEL: 100
};

const TITULOS = [
    { nivel: 10, nome: "Rei Mago" },
    { nivel: 5, nome: "Grande mago" },
    { nivel: 2, nome: "Mago" },
    { nivel: 1, nome: "Aprendiz" }
];
// ========================
//   DADOS DO PERSONAGEM
// ========================
let personagem = {
    nome: "Rei Mago",
    xp: 0,
    inteligencia: 0,
    forca: 0,
    disciplina: 0,
    streak: 0,
    historico: [],
    missoes: [
        {
            nome: "Estudar programação",
            xp: 10,
            atributo: "inteligencia",
            progresso: 0,
            meta: 3,
            gatilho: {
                tipo: "acao",
                nome: "Estudar programação"
            },
            concluida: false
        },
        {
            nome: "Praticar código",
            xp: 15,
            atributo: "disciplina",
            progresso: 0,
            meta: 5,
            gatilho: {
                tipo: "acao",
                nome: "Praticar código"
            },
            concluida: false
        },
        {
            nome: "Concluir projeto",
            xp: 50,
            atributo: "forca",
            progresso: 0,
            meta: 1,
            gatilho: {
                tipo: "evento",
                nome: "projeto_concluido"
            },
            concluida: false
        },
        
    ]
    
}

// ===========================
//    SISTEMA DE XP E NÍVEL
// ===========================
function ganharXp(xpAtual, quantidade) {
    return xpAtual + quantidade;
}

// ===========================
//   SISTEMA DE RECOMPENSAS
// ===========================
function aplicarRecompensa(xp, atributo) {
    adicionarXp(xp);
    aumentarAtributo(atributo);

    return {
        xp: xp,
        atributo: atributo

    };
}

function calcularBonusStreak() {
    return personagem.streak;
}

function aumentarStreak() {
    personagem.streak++;
}

function aumentarAtributo(atributo){
    if (personagem[atributo] !== undefined) {
        personagem[atributo]++;
    }
}

function adicionarXp(quantidade) {
    personagem.xp = ganharXp(personagem.xp, quantidade);
}

// ===================
//     UTILITÁRIOS
// ===================
function nomeDoAtributo(atributo){
    const nomes = {
        inteligencia: "Inteligência",
        disciplina: "Disciplina",
        forca: "Força"
    };

    return nomes[atributo] || atributo;
}

function calcularNivel(xp) {
    return Math.floor(xp / CONFIG.XP_POR_NIVEL) + 1;
}

function calcularTitulo(nivel){
    for (let titulo of TITULOS){
        if (nivel >= titulo.nivel) {
            return titulo.nome;
        }
    }
    
    return TITULOS[TITULOS.length - 1].nome;
}

function verificarLevelUp(nivelAnterior, nivelAtual) {
    if (nivelAtual > nivelAnterior) {
        let novoTitulo = calcularTitulo(nivelAtual);

        console.log("LEVEL UP!");
        console.log("O Rei Mago alcançou o nível " + nivelAtual + "!");
        console.log("Novo Título: " + novoTitulo);
    }
}

function xpParaProximoNivel(nivel) {
    return  CONFIG.XP_POR_NIVEL;
}

function xpNoNivelAtual(xp) {
    let nivel = calcularNivel(xp);
    let xpDoNivelAnterior = (nivel - 1) * CONFIG.XP_POR_NIVEL;
    
    return xp - xpDoNivelAnterior;
}

function barraDeXp(xpAtual, xpProximoNivel) {
    let preenchido = Math.max(
        0,
        Math.min(
        10,
        Math.floor((xpAtual / xpProximoNivel) * 10)
        )
    );
    let vazio = 10 - preenchido;

    return "█".repeat(preenchido) + "░".repeat(vazio);
}
 
// =========================
//     SISTEMA DE AÇÕES
// =========================
function escolherAcao(opcao) {
    return acoes[opcao - 1] || null
}

// ========================
//        INTERFACE
// ========================
function mostrarMenu() {
    console.log("Escolha uma ação:");
    acoes.forEach((acao, indice) => {
    if (acao.xp) {
       console.log(
                (indice + 1) + ". " + acao.nome + " (+" + acao.xp + " XP)"
    );
    } else {
       console.log(
                (indice + 1) + ". " + acao.nome);
    };
    });
    console.log("4. Ver histórico");
    console.log("5. Ver atributos");
    console.log("6. Ver status");
    console.log("7. Ver missões");
    console.log("8. Concluir missão");
    console.log("9. Sair");
    
}
function mostrarHistorico() {
    console.log("\n--- Histórico ---");
    personagem.historico.forEach((registro, indice) => {
        if (registro.evento){
            console.log(
                (indice + 1) + ". " + registro.acao + " - Projeto concluído"
        );
        } else {
             console.log(
                    (indice + 1) + ". " + registro.acao + " = +" + registro.xp + " XP"
        );
    }
});
}



function mostrarMissoes() {
    console.log("\n---Missões---");
    personagem.missoes.forEach((missao, indice) => {
        let status = missao.concluida
        ? "✓"
        : missao.progresso >= missao.meta
         ? "!"
         : " ";


        console.log(
            (indice + 1) + ". [" + status + "] " + 
            missao.nome +
            " ("+ missao.progresso + "/" + missao.meta + ")" +
            " (+" + missao.xp + "XP)"
        );
    });
}  
// =========================
//    SISTEMA DE MISSÕES
// =========================

function registrarEvento(nomeEvento) {
    atualizarMissoes("evento", nomeEvento);
}

function atualizarMissoes(tipo, nome){
       personagem.missoes.forEach((missao) => {
       if (
        missao.gatilho.tipo === tipo &&
        missao.gatilho.nome === nome &&
        missao.progresso < missao.meta &&
        !missao.concluida   
    ) {
          missao.progresso++;
        }
});
}

function concluirMissao(){
    rl.question("Qual missão deseja concluir? ", (resposta) => {
       let indice = Number(resposta) - 1;
       let missao = personagem.missoes[indice];

       if (!missao){
        console.log("missão inválida.");
        executarAcao();
        return;
       }

       if (missao.concluida){
        console.log("Essa missão já foi concluída.");
        executarAcao();
        return;
       }

       if (missao.progresso < missao.meta) {
        console.log(
            "Essa missão ainda não foi concluída." +
            "Progresso: " + missao.progresso + "/" + missao.meta 
        );
        executarAcao();
        return;
       }

       let recompensa = aplicarRecompensa(missao.xp, missao.atributo);
       missao.concluida = true;

       console.log("🎉 Missão concluída!");
       console.log("⭐ Você ganhou +" + recompensa.xp + " XP!");
       console.log("📈 Atributo aumentado: " + nomeDoAtributo(recompensa.atributo));
       console.log("XP atual: " + personagem.xp);

       executarAcao();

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

    let nivelAtual = calcularNivel(personagem.xp);
    let tituloAtual = calcularTitulo(nivelAtual);
    console.log("Nível: " + nivelAtual);
    console.log("Título: " + tituloAtual);
    console.log("Streak: " + personagem.streak + "🔥")

    let xpAtual = xpNoNivelAtual(personagem.xp);
    let xpProximoNivel = xpParaProximoNivel();
    console.log("XP: " + xpAtual + " / " + xpProximoNivel);
    console.log("XP [" + barraDeXp(xpAtual, xpProximoNivel) + "]");

    console.log("Inteligência: " + personagem.inteligencia);
    console.log("Força: "+ personagem.forca);
    console.log("Disciplina: " + personagem.disciplina);
    console.log("========================");
}



function executarAcao() {
    mostrarMenu();

rl.question("Escolha uma ação (1-9): ", (resposta) => {
    let opcao = Number(resposta);

    if (opcao < 1|| opcao > OPCOES.SAIR) {
        console.log("Opção inválida. Escolha um número de 1 a 9. ");
        executarAcao();
        return;
    }
    if (opcao === OPCOES.HISTORICO) {
        mostrarHistorico();
        executarAcao();
        return;

    }  else if (opcao === OPCOES.ATRIBUTOS) {
        mostrarAtributos();
        executarAcao();
        return

    }  else if (opcao === OPCOES.STATUS) {
        mostrarStatus();
        executarAcao();
        return;

    }  else if (opcao === OPCOES.MISSOES) {
        mostrarMissoes();
        executarAcao();
        return;

    }  else if (opcao === OPCOES.CONCLUIR_MISSAO) {
        concluirMissao();
        return;

    }  else if (opcao === OPCOES.SAIR) {
        console.log("Até a próxima, Rei Mago!");
        rl.close();
        return;
    }
    let resultado = escolherAcao(opcao);
    if (!resultado){
        executarAcao();
        return;
    }
    if (resultado.evento) {
        registrarEvento(resultado.evento);
        console.log("Parabéns! Você concluiu seu projeto.");
        personagem.historico.push({
            acao: resultado.nome,
            evento: resultado.evento
        });
        executarAcao();
        return;
    }
    let acao = resultado.nome;
    let nivelAnterior = calcularNivel(personagem.xp);

    aumentarStreak();

    let bonusStreak = calcularBonusStreak();
    let xpTotal = resultado.xp + bonusStreak;
    console.log("Streak: ", personagem.streak);
    console.log("Bônus: ", bonusStreak);
    console.log("XP total: ", xpTotal);

    aplicarRecompensa(xpTotal, resultado.atributo);
    personagem.historico.push({
        acao: acao,
        xp: xpTotal
    });
    atualizarMissoes("acao", resultado.nome);

    let nivelAtual = calcularNivel(personagem.xp);

    verificarLevelUp(nivelAnterior, nivelAtual);

    console.log("Ação: " + acao);
    console.log("Novo XP: " + personagem.xp);
    console.log("Nivel atual: " + nivelAtual);
   

    executarAcao();
});
}

executarAcao();