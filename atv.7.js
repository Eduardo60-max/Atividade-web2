const rl = require("readline").createInterface({
    input: process.stdin,
    output: process.stdout
});

console.log("Digite uma palavra:");

rl.on("line", function(p) {
    p = p.toLowerCase();
    var vogais = 0;

    for (var i = 0; i < p.length; i++) {
        if ("aeiou".indexOf(p[i]) !== -1) {
            vogais++;
        }
    }

    console.log("Quantidade de vogais:", vogais);
    rl.close();
});
