const rl = require("readline").createInterface({
    input: process.stdin,
    output: process.stdout
});

var dados = [];
console.log("Digite usuário e senha (uma por vez):");

rl.on("line", function(v) {
    dados.push(v);

    if (dados.length === 2) {
        if (dados[0] === "admin" && dados[1] === "1234") {
            console.log("Login realizado com sucesso");
        } else {
            console.log("Usuário ou senha Errado");
        }
        rl.close();
    }
});
