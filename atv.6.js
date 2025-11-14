const rl = require("readline").createInterface({
    input: process.stdin,
    output: process.stdout
});

var valores = [];
console.log("Digite a base e a altura:");

rl.on("line", function(v) {
    valores.push(Number(v));

    if (valores.length === 2) {
        var b = valores[0];
        var h = valores[1];

        console.log("Area =", b * h);
        console.log("Perimetro =", 2 * (b + h));

        rl.close();
    }
});
