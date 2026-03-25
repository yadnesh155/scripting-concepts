function processNumbers(n: number): void {
    const output = document.getElementById("output") as HTMLElement;
    output.innerHTML = "";

    for (let i: number = 1; i <= n; i++) {

        if (i > 15) {
            output.innerHTML += "Stopped at " + i + "\n";
            break;
        }

        if (i % 4 === 0) {
            continue; 
        }

        if (i % 2 === 0) {
            output.innerHTML += i + " is EVEN\n";
        } else {
            output.innerHTML += i + " is ODD\n";
        }
    }
}