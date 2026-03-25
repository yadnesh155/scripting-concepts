function calculateFactorial() {
    var input = document.getElementById("number");
    var resultArea = document.getElementById("result");
    var num = Number(input.value);
    // Validation
    if (isNaN(num) || num < 0) {
        resultArea.textContent = "Please enter a valid positive number.";
        return;
    }
    var factorial = 1;
    // Loop to calculate factorial
    for (var i = 1; i <= num; i++) {
        factorial *= i;
    }
    resultArea.textContent = "Factorial of ".concat(num, " is ").concat(factorial);
}
