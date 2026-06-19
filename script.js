//Array of student objects attending classes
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

//Array of available classes object
const classes = {
    mathclass,
    politicsclass,
    englishclass
};

function displayClass(classId) {
    const list = document.getElementById(classId);

    if (!list) return;

    list.innerHTML = "";

    classes[classId].forEach(student => {
        const li = document.createElement("li");
        li.textContent = `${student.name} - ${student.timestamp}`;
        list.appendChild(li);
    });
}

//For refresh function button
function refresh() {
    displayClass("mathclass");
    displayClass("politicsclass");
    displayClass("englishclass");
}

//Function for attend button
function attend() {
    const name = document.getElementById("name").value.trim();
    const time = document.getElementById("time").value.trim();
    const course = document.getElementById("class").value;

    const student = {
        name,
        timestamp: time
    };

    if (course === "mathclass") {
        mathclass.push(student);
    } 
    else if (course === "politicsclass") {
        politicsclass.push(student);
    } 
    else if (course === "englishclass") {
        englishclass.push(student);
    } 
    else {
        alert("Invalid class selected.");
        return;
    }

    refresh();

    // Clear inputs
    document.getElementById("name").value = "";
    document.getElementById("time").value = "";
}


window.onload = function () {
    refresh();
};