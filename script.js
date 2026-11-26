// Student List
let studentsList = [];


// Student Class
class Student {

    #grade1;
    #grade2;
    #grade3;
    #attendance;

    constructor(name, grade1, grade2, grade3, attendance) {

        if (!name || !name.trim()) {
            throw new Error("من فضلك أدخل اسم الطالب");
        }

        this.name = name.trim();

        this.grade1 = grade1;
        this.grade2 = grade2;
        this.grade3 = grade3;
        this.attendance = attendance;
    }


    // Validation
    validate(value, field) {

        if (value === "" || value === null || value === undefined) {
            throw new Error("حقل " + field + " مطلوب");
        }

        let number = Number(value);

        if (!Number.isFinite(number) || number < 0 || number > 100) {
            throw new Error(field + " يجب أن تكون بين 0 و100");
        }

        return number;
    }


    // Setters
    set grade1(value) {
        this.#grade1 = this.validate(value, "المادة الأولى");
    }

    set grade2(value) {
        this.#grade2 = this.validate(value, "المادة الثانية");
    }

    set grade3(value) {
        this.#grade3 = this.validate(value, "المادة الثالثة");
    }

    set attendance(value) {
        this.#attendance = this.validate(value, "نسبة الحضور");
    }


    // Getters
    get grade1() {
        return this.#grade1;
    }

    get grade2() {
        return this.#grade2;
    }

    get grade3() {
        return this.#grade3;
    }

    get attendance() {
        return this.#attendance;
    }


    // Average
    getAverage() {
        return (this.grade1 + this.grade2 + this.grade3) / 3;
    }

}



// DOM Elements
const studentName = document.getElementById("studentName");
const grade1 = document.getElementById("grade1");
const grade2 = document.getElementById("grade2");
const grade3 = document.getElementById("grade3");
const attendance = document.getElementById("attendance");

const addStudent = document.getElementById("addStudent");
const mercyButton = document.getElementById("mercyButton");

const errorBox = document.getElementById("errorBox");
const studentsTable = document.getElementById("studentsTable");
const studentCount = document.getElementById("studentCount");

const totalStudents = document.getElementById("totalStudents");
const passedStudents = document.getElementById("passedStudents");
const failedStudents = document.getElementById("failedStudents");

const reportBox = document.getElementById("reportBox");



// Escape HTML
function escapeHTML(value) {

    return String(value).replace(/[&<>"']/g, function(char) {

        return {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        }[char];

    });

}



// Display Students
function displayStudents() {

    if (studentsList.length === 0) {

        studentsTable.innerHTML = `
            <tr>
                <td colspan="8" class="empty">
                    <i class="fa-solid fa-folder-open"></i>
                    <p>لا يوجد طلاب حتى الآن</p>
                </td>
            </tr>
        `;

        return;
    }


    studentsTable.innerHTML = studentsList.map((student, index) => {

        let average = student.getAverage();

        let status = average >= 50
            ? `<span class="status-pass">ناجح</span>`
            : `<span class="status-fail">متعثر</span>`;

        return `

            <tr>

                <td>${index + 1}</td>

                <td>${escapeHTML(student.name)}</td>

                <td>${student.grade1}</td>

                <td>${student.grade2}</td>

                <td>${student.grade3}</td>

                <td>${student.attendance}%</td>

                <td>${average.toFixed(2)}</td>

                <td>${status}</td>

            </tr>

        `;

    }).join("");

}



// Update Statistics
function updateStatistics() {

    let passed = studentsList.filter(student => {
        return student.getAverage() >= 50;
    });

    let failed = studentsList.filter(student => {
        return student.getAverage() < 50;
    });

    totalStudents.textContent = studentsList.length;
    passedStudents.textContent = passed.length;
    failedStudents.textContent = failed.length;

    studentCount.textContent = studentsList.length + " طالب";

}



// Add Student
addStudent.onclick = function() {

    try {

        errorBox.style.display = "none";

        let student = new Student(
            studentName.value,
            grade1.value,
            grade2.value,
            grade3.value,
            attendance.value
        );

        studentsList.push(student);

        displayStudents();

        updateStatistics();

        studentName.value = "";
        grade1.value = "";
        grade2.value = "";
        grade3.value = "";
        attendance.value = "";

        reportBox.innerHTML = `
            <p style="color:#00e5a0">
                <i class="fa-solid fa-circle-check"></i>
                تمت إضافة الطالب بنجاح
            </p>
            <p style="color:#a8bfdf">
                اضغط على تفعيل لجنة الرأفة لتحديث التقرير
            </p>
        `;

    }

    catch(error) {

        errorBox.style.display = "block";
        errorBox.textContent = error.message;

    }

};



// Mercy Committee
mercyButton.onclick = function() {

    // Filter
    let strugglingStudents = studentsList.filter(student => {

        let average = student.getAverage();

        return average >= 40 && average <= 49;

    });


    // Map
    let updatedStudents = strugglingStudents.map(student => {

        return {

            name: student.name,

            oldAverage: student.getAverage(),

            newAverage: student.getAverage() + 5

        };

    });


    // Reduce
    let totalAverage = updatedStudents.reduce((total, student) => {

        return total + student.newAverage;

    }, 0);


    // General Average
    let generalAverage = updatedStudents.length > 0
        ? totalAverage / updatedStudents.length
        : 0;


    // Empty Report
    if (updatedStudents.length === 0) {

        reportBox.innerHTML = `

            <div style="color:#ffc857; padding:15px">

                <i class="fa-solid fa-circle-info"></i>

                لا يوجد طلاب متوسط درجاتهم بين 40 و49.

            </div>

        `;

        return;
    }


    // Final Report
    reportBox.innerHTML = `

        <div class="report-result">

            <h5>
                <i class="fa-solid fa-chart-column"></i>
                التقرير النهائي للجنة الرأفة
            </h5>

            <p style="color:#d8eaff; margin-top:15px">

                عدد الطلاب المتعثرين:
                <strong>${updatedStudents.length}</strong>

            </p>

            <hr style="border-color:#315a75">

            <h6 style="color:#42dcb1">
                أسماء الطلاب ونتائجهم:
            </h6>

            <ul style="color:#e0efff; line-height:2.2">

                ${updatedStudents.map(student => `

                    <li>

                        <strong>${escapeHTML(student.name)}</strong>

                        <br>

                        المتوسط قبل الرأفة:
                        ${student.oldAverage.toFixed(2)}

                        <br>

                        المتوسط بعد الرأفة:
                        <strong style="color:#00e5a0">
                            ${student.newAverage.toFixed(2)}
                        </strong>

                    </li>

                `).join("")}

            </ul>

            <div style="
                background:#075d4c;
                padding:15px;
                border-radius:10px;
                color:white;
                font-weight:bold;
                text-align:center;
            ">

                المتوسط العام بعد الرأفة:

                ${generalAverage.toFixed(2)}

            </div>

        </div>

    `;

};