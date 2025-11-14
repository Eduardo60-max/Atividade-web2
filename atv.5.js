const rl = require("readline").createInterface({
    input: process.stdin,
    output: process.stdout
});

console.log("Digite um numero:");

rl.on("line", function(n) {
    n = Number(n);

    for (var i = 0; i <= n; i++) {
        if (i % 2 === 0) console.log(i);
    }

    rl.close();
});
