var Student = /** @class */ (function () {
    function Student(name, marks) {
        this.name = name;
        this.marks = marks;
    }
    Student.prototype.getResult = function () {
        if (this.marks >= 40) {
            return "Pass";
        }
        else {
            return "Fail";
        }
    };
    Student.prototype.display = function () {
        return "Name: ".concat(this.name, "\nMarks: ").concat(this.marks, "\nResult: ").concat(this.getResult());
    };
    return Student;
}());
function createStudent() {
    var nameInput = document.getElementById("name");
    var marksInput = document.getElementById("marks");
    var resultArea = document.getElementById("result");
    var student = new Student(nameInput.value, Number(marksInput.value));
    resultArea.textContent = student.display();
}
