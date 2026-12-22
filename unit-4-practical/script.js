
document.getElementById("calculate")
.addEventListener("click", function() {

    let name = document.getElementById("name").value;

    let marks = [
        document.getElementById("m1").value,
        document.getElementById("m2").value,
        document.getElementById("m3").value,
        document.getElementById("m4").value,
        document.getElementById("m5").value
    ];

    let result = document.getElementById("result");

    if (name.trim() === "" || marks.some(m => m === "")) {
        result.innerHTML = "Please fill all fields!";
        return;
    }

    marks = marks.map(Number);

    if (marks.some(m => m < 0 || m > 100)) {
        result.innerHTML = "Marks must be between 0 and 100!";
        return;
    }

    let total = marks.reduce((a, b) => a + b, 0);
    let percentage = total / 5;
    let grade;

    if (percentage >= 90) {
        grade = "A+";
    }
    else if (percentage >= 80) {
        grade = "A";
    }
    else if (percentage >= 70) {
        grade = "B";
    }
    else if (percentage >= 60) {
        grade = "C";
    }
    else if (percentage >= 40) {
        grade = "D";
    }
    else {
        grade = "F";
    }

    result.innerHTML =
        "Student Name: " + name + "<br><br>" +
        "Total Marks: " + total + " / 500<br><br>" +
        "Percentage: " + percentage + "%<br><br>" +
        "Grade: " + grade;
});
