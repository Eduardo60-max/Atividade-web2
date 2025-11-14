const rl = require("readline").createInterface({
    input: process.stdin,
    output: process.stdout
});

console.log("Digite um numero:");

rl.on("line", function(n) {
    n = Number(n);
    var fat = 1;

    for (var i = 1; i <= n; i++) {
        fat *= i;
    }

    console.log("Fatorial =", fat);
    rl.close();
});
