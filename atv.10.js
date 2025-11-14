const rl = require("readline").createInterface({
    input: process.stdin,
    output: process.stdout
});

console.log("Digite os segundos:");

rl.on("line", function(total) {
    total = Number(total);

    var h = Math.floor(total / 3600);
    var m = Math.floor((total % 3600) / 60);
    var s = total % 60;

    console.log(h + "h " + m + "m " + s + "s");
    rl.close();
});
