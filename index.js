const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let personagem = {
    nome: "Rei Mago",
    xp: 0
}


function ganharXp(xpAtual, quantidade) {
    return xpAtual + quantidade;
}
function calcularNivel(xp){
    return Math.floor(xp / 100);
}
    rl.question("Quanto de XP você quer ganhar? ", (quantidade) => {
        quantidade = Number(quantidade);

    personagem.xp = ganharXp(personagem.xp, quantidade);

    let nivelAtual = calcularNivel (personagem.xp);

      console.log("Novo XP: " + personagem.xp);
      console.log("Nivel atual: " + nivelAtual);

      rl.close();
      
});
