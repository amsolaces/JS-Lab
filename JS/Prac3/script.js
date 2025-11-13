let studentCount = 0;
let students = [];

function addStudentRow() {
    studentCount++;
    const table = document.getElementById('input-table');
    const row = table.insertRow();
    row.innerHTML = `
        <td>${studentCount}</td>
        <td><input type="text" placeholder="Name"></td>
        <td><input type="text" placeholder="PRN"></td>
        <td><input type="number" placeholder="Marks" min="0" max="100"></td>
    `;
}

function calculateGrades() {
    // Read inputs & calculate grades
    students = [];
    const table = document.getElementById('input-table');
    for (let i = 1; i < table.rows.length; i++) { // Skip header row
        let name = table.rows[i].cells[1].children[0].value.trim();
        let prn = table.rows[i].cells[2].children[0].value.trim();
        let marks = table.rows[i].cells[3].children[0].value;
        marks = marks === "" ? null : parseInt(marks);

        if (!name || !prn || marks === null || isNaN(marks) || marks < 0 || marks > 100) {
            alert(`Please enter valid details for student ${i}.`);
            return;
        }
        students.push({srno:i, name, prn, marks, grade: getGrade(marks)});
    }
    showResults();
}

function getGrade(marks) {
    // Grading scheme
    if (marks >= 90) return 'A+';
    if (marks >= 80) return 'A';
    if (marks >= 70) return 'B+';
    if (marks >= 60) return 'B';
    if (marks >= 50) return 'C';
    return 'F';
}

function showResults() {
    const resultSection = document.getElementById('result-section');
    const resultTable = document.getElementById('result-table');
    // Remove old rows except header
    resultTable.innerHTML = `
        <tr>
            <th>Sr No.</th>
            <th>Name</th>
            <th>PRN</th>
            <th>Marks</th>
            <th>Grade</th>
        </tr>
    `;
    students.forEach(stu => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${stu.srno}</td>
            <td>${stu.name}</td>
            <td>${stu.prn}</td>
            <td>${stu.marks}</td>
            <td>${stu.grade}</td>
        `;
        resultTable.appendChild(tr);
    });
    resultSection.style.display = 'block';
}

function clearAll() {
    document.getElementById('input-table').innerHTML = `
        <tr>
            <th>Sr No.</th>
            <th>Name</th>
            <th>PRN</th>
            <th>Marks</th>
        </tr>
    `;
    studentCount = 0;
    students = [];
    document.getElementById('result-section').style.display = 'none';
}

// Initialize first row
window.onload = function() {
    addStudentRow();
}
