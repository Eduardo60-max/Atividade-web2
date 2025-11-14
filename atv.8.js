const rl = require("readline").createInterface({
    input: process.stdin,
    output: process.stdout
});

console.log("Digite N:");

rl.on("line", function(n) {
    n = Number(n);
    var soma = 0;

    for (var i = 1; i <= n; i++) {
        soma += i;
    }

    console.log("Soma =", soma);
    rl.close();
});
