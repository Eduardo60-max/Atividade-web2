const rl = require("readline").createInterface({
    input: process.stdin,
    output: process.stdout
});

console.log("Digite a temperatura em graus:");

rl.on("line", function(c) {
    var f = (9/5) * Number(c) + 32;
    console.log("Fahrenheit =", f);
    rl.close();
});
