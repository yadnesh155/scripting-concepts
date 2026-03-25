function processNumbers(n) {
    var output = document.getElementById("output");
    output.innerHTML = "";
    for (var i = 1; i <= n; i++) {
        if (i > 15) {
            output.innerHTML += "Stopped at " + i + "\n";
            break;
        }
        if (i % 4 === 0) {
            continue; // skip multiples of 4
        }
        if (i % 2 === 0) {
            output.innerHTML += i + " is EVEN\n";
        }
        else {
            output.innerHTML += i + " is ODD\n";
        }
    }
}
