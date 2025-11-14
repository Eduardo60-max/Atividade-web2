const rl = require("readline").createInterface({
    input: process.stdin,
    output: process.stdout
});

console.log("Digite um numero:");

rl.on("line", function(n) {
    n = Number(n);

    if (n > 0) console.log("Positivo");
    else if (n < 0) console.log("Negativo");
    else console.log("Zero");

    rl.close();
});
