const rl = require("readline").createInterface({
    input: process.stdin,
    output: process.stdout
});

let notas = [];
console.log("Digite 3 notas:");

rl.on("line", function(v) {
    notas.push(Number(v));

    if (notas.length === 3) {
        var media = (notas[0]*2 + notas[1]*3 + notas[2]*5) / 10;
        console.log("Media =", media);
        rl.close();
    }
});
