function calculateFactorial(): void {

    const input = document.getElementById("number") as HTMLInputElement;
    const resultArea = document.getElementById("result") as HTMLElement;

    const num: number = Number(input.value);

    
    if (isNaN(num) || num < 0) {
        resultArea.textContent = "Please enter a valid positive number.";
        return;
    }

    let factorial: number = 1;

    
    for (let i: number = 1; i <= num; i++) {
        factorial *= i;
    }

    resultArea.textContent = `Factorial of ${num} is ${factorial}`;
}