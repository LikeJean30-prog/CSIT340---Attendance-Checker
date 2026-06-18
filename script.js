
const mathclass=[
    {
        name : "von",
        timestamp: "1:00PM"
    }, 
    {
        name: "jason",
        timestamp: "2:00PM"
    }, 
    {
        name: "james",
        timestamp: "3:00PM"
    }     
    
]

const politicsclass=[
    {
        name : "von",
        timestamp: "8:00AM"
    }, 
    {
        name: "jason",
        timestamp: "8:01AM"
    }, 
    {
        name: "james",
        timestamp: "8:02AM"
    }

    
]
const englishclass=[
    {
        name : "von",
        timestamp: "1:00PM"
    }, 
    {
        name: "jason",
        timestamp: "2:00PM"
    }, 
    {
        name: "james",
        timestamp: "3:00PM"
    }

      
]

function getClass(className){
    if(className === "mathclass"){
        return mathclass;
    } else if(className === "politicsclass"){
        return politicsclass;
    } else if(className === "englishclass"){
        return englishclass;
    }
    return null;
}

function displayClass(className){
    const classData = getClass(className);
    if (!classData) return;

    ["mathclass","politicsclass","englishclass"].forEach(id => {
        const div = document.getElementById(id);
        if (div) div.innerHTML = "";
    });

    const classContainer = document.getElementById(className);
    if (!classContainer) return;
    classData.forEach(student => {
        const item = document.createElement('div');
        item.textContent = student.name + '   ' + student.timestamp;
        classContainer.appendChild(item);
    });
}

function select(){
    const classSelect = document.getElementById("classSelect");
    if (!classSelect) return;
    const selectedClass = classSelect.value;
    displayClass(selectedClass);
}
