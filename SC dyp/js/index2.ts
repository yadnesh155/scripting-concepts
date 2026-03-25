class Student {
    name: string;
    marks: number;

    constructor(name: string, marks: number) {
        this.name = name;
        this.marks = marks;
    }

    getResult(): string {
        if (this.marks >= 40) {
            return "Pass";
        } else {
            return "Fail";
        }
    }

    display(): string {
        return `Name: ${this.name}
Marks: ${this.marks}
Result: ${this.getResult()}`;
    }
}

function createStudent(): void {
    const nameInput = document.getElementById("name") as HTMLInputElement;
    const marksInput = document.getElementById("marks") as HTMLInputElement;
    const resultArea = document.getElementById("result") as HTMLElement;

    const student = new Student(nameInput.value, Number(marksInput.value));
    resultArea.textContent = student.display();
}