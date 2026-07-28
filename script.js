// Student Grade Calculator

function calculateGrade() {

    // Check if any field is empty
    if (
        document.getElementById("english").value.trim() === "" ||
        document.getElementById("maths").value.trim() === "" ||
        document.getElementById("science").value.trim() === "" ||
        document.getElementById("hindi").value.trim() === "" ||
        document.getElementById("computer").value.trim() === ""
    ) {
        alert("Please enter marks for all subjects.");
        return;
    }

    // Get Marks
    let english = Number(document.getElementById("english").value);
    let maths = Number(document.getElementById("maths").value);
    let science = Number(document.getElementById("science").value);
    let hindi = Number(document.getElementById("hindi").value);
    let computer = Number(document.getElementById("computer").value);

    // Validate Marks
    if (
        english < 0 || english > 100 ||
        maths < 0 || maths > 100 ||
        science < 0 || science > 100 ||
        hindi < 0 || hindi > 100 ||
        computer < 0 || computer > 100
    ) {
        alert("Marks should be between 0 and 100.");
        return;
    }

    // Calculate Total
    let total = english + maths + science + hindi + computer;

    // Calculate Percentage
    let percentage = total / 5;

    // Grade Calculation
    let grade = "";

    if (percentage >= 90) {
        grade = "A+";
    } else if (percentage >= 80) {
        grade = "A";
    } else if (percentage >= 70) {
        grade = "B";
    } else if (percentage >= 60) {
        grade = "C";
    } else if (percentage >= 50) {
        grade = "D";
    } else if (percentage >= 40) {
        grade = "E";
    } else {
        grade = "F";
    }

    // Display Result
    document.getElementById("total").innerHTML = total + " / 500";
    document.getElementById("percentage").innerHTML = percentage.toFixed(2) + " %";
    document.getElementById("grade").innerHTML = grade;

}