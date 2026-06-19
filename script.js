// Array of student objects attending classes
const mathclass = [
    { name: "von", timestamp: "1:00PM" },
    { name: "jason", timestamp: "2:00PM" },
    { name: "james", timestamp: "3:00PM" }
];

const politicsclass = [
    { name: "von", timestamp: "8:00AM" },
    { name: "jason", timestamp: "8:01AM" },
    { name: "james", timestamp: "8:02AM" }
];

const englishclass = [
    { name: "von", timestamp: "1:00PM" },
    { name: "jason", timestamp: "2:00PM" },
    { name: "james", timestamp: "3:00PM" }
];

const classes = {
    mathclass,
    politicsclass,
    englishclass
};

let selectedClass = "mathclass";
const classIds = ["mathclass", "politicsclass", "englishclass"];
const sidebarMap = {
    p1: "mathclass",
    p2: "politicsclass",
    p3: "englishclass"
};

const classLabels = {
    mathclass: "Math",
    politicsclass: "Politics",
    englishclass: "English"
};

function getClass(className) {
    return classes[className] || null;
}

function renderClass(className) {
    const classData = getClass(className);
    const container = document.getElementById(className);
    if (!container || !classData) return;

    container.innerHTML = "";
    classData.forEach(student => {
        const item = document.createElement("li");
        item.textContent = student.name + " - " + student.timestamp;
        container.appendChild(item);
    });
}

function renderSelectedClass() {
    classIds.forEach(id => {
        const container = document.getElementById(id);
        if (!container) return;

        if (id === selectedClass) {
            container.style.display = "block";
            renderClass(id);
        } else {
            container.style.display = "none";
        }
    });

    const title = document.getElementById("attendance-title");
    if (title) {
        title.textContent = classLabels[selectedClass] + " Attendance";
    }
}

function showForm() {
    const form = document.getElementById("form-container");
    const attendance = document.getElementById("attendance-content");
    if (form) form.style.display = "block";
    if (attendance) attendance.style.display = "none";
}

function showAttendanceView() {
    const form = document.getElementById("form-container");
    const attendance = document.getElementById("attendance-content");
    if (form) form.style.display = "none";
    if (attendance) attendance.style.display = "block";
    renderSelectedClass();
}

function highlightSelectedClass() {
    Object.entries(sidebarMap).forEach(([sidebarId, className]) => {
        const item = document.getElementById(sidebarId);
        if (!item) return;
        item.style.color = className === selectedClass ? "yellow" : "white";
    });
}

function displayClass(className) {
    if (!getClass(className)) return;
    selectedClass = className;
    showAttendanceView();
    highlightSelectedClass();
}

function refresh() {
    const attendance = document.getElementById("attendance-content");
    if (attendance && attendance.style.display === "block") {
        renderSelectedClass();
    } else {
        renderAllClasses();
    }
    highlightSelectedClass();
}

function attend() {
    const name = document.getElementById("name").value.trim();
    const time = document.getElementById("time").value.trim();

    if (!name || !time) {
        alert("Please enter both a name and a time.");
        return;
    }

    const classData = getClass(selectedClass);
    if (!classData) {
        alert("Invalid class selected.");
        return;
    }

    classData.push({ name, timestamp: time });
    renderSelectedClass();  

    document.getElementById("name").value = "";
    document.getElementById("time").value = "";
}

window.onload = function () {
    showForm();
    refresh();
    highlightSelectedClass();
};