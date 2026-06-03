const form = document.getElementById("attendanceForm");

const subjectInput = document.getElementById("subjectName");

const totalInput = document.getElementById("total");

const attendedInput = document.getElementById("attendedClasses");

const tableBody =
document.getElementById("attendanceTableBody");

const totalSubjectsElement =
document.getElementById("totalSubjects");

const averageAttendanceElement =
document.getElementById("averageAttendance");

const eligibleSubjectsElement =
document.getElementById("eligibleSubjects");

const criticalSubjectsElement =
document.getElementById("criticalSubjects");


const subjects = [];


/* ==========================
   SAVE TO LOCAL STORAGE
========================== */

function saveSubjects() {

    localStorage.setItem(
        "subjects",
        JSON.stringify(subjects)
    );

}


/* ==========================
   LOAD FROM LOCAL STORAGE
========================== */

function loadSubjects() {

    const storedSubjects =
    localStorage.getItem("subjects");

    if (storedSubjects) {

        subjects.push(
            ...JSON.parse(storedSubjects)
        );

    }

}


/* ==========================
   UPDATE DASHBOARD
========================== */

function updateDashboard() {

    totalSubjectsElement.textContent =
    subjects.length;

    let totalPercentage = 0;

    let eligibleCount = 0;

    let criticalCount = 0;

    subjects.forEach(function(subject) {

        const percentage =
        (subject.attended / subject.total) * 100;

        totalPercentage += percentage;

        if (percentage >= 75) {

            eligibleCount++;

        } else if (percentage < 65) {

            criticalCount++;

        }

    });

    let average = 0;

    if (subjects.length > 0) {

        average =
        totalPercentage / subjects.length;

    }

    averageAttendanceElement.textContent =
    average.toFixed(2) + "%";

    eligibleSubjectsElement.textContent =
    eligibleCount;

    criticalSubjectsElement.textContent =
    criticalCount;

}


/* ==========================
   RENDER TABLE
========================== */

function renderTable() {

    tableBody.innerHTML = "";

    subjects.forEach(function(subject, index) {

        const percentage =
        (subject.attended / subject.total) * 100;

        let status = "";

        let badgeClass = "";

        if (percentage >= 75) {

            status = "Eligible";

            badgeClass = "eligible";

        } else if (percentage >= 65) {

            status = "Warning";

            badgeClass = "warning";

        } else {

            status = "Critical";

            badgeClass = "critical";

        }

        const row = `
        <tr>

            <td>${subject.subject}</td>

            <td>${subject.total}</td>

            <td>${subject.attended}</td>

            <td>${percentage.toFixed(2)}%</td>

            <td>
                <span class="badge ${badgeClass}">
                    ${status}
                </span>
            </td>

            <td>
                <button
                    class="dlt-btn"
                    onclick="deleteSubject(${index})"
                >
                    Delete
                </button>
            </td>

        </tr>
        `;

        tableBody.innerHTML += row;

    });

}


/* ==========================
   DELETE SUBJECT
========================== */

function deleteSubject(index) {

    subjects.splice(index, 1);

    saveSubjects();

    renderTable();

    updateDashboard();

}


/* ==========================
   ADD SUBJECT
========================== */

form.addEventListener("submit", function(event) {

    event.preventDefault();


    if (
        subjectInput.value === "" ||
        totalInput.value === "" ||
        attendedInput.value === ""
    ) {

        alert("Please fill all fields");

        return;

    }


    if (
        Number(attendedInput.value) >
        Number(totalInput.value)
    ) {

        alert(
            "Attended classes cannot exceed total classes"
        );

        return;

    }


    const subjectData = {

        subject: subjectInput.value,

        total: Number(totalInput.value),

        attended: Number(attendedInput.value)

    };


    subjects.push(subjectData);

    saveSubjects();

    renderTable();

    updateDashboard();


    subjectInput.value = "";

    totalInput.value = "";

    attendedInput.value = "";

});


/* ==========================
   INITIAL LOAD
========================== */

loadSubjects();

renderTable();

updateDashboard();