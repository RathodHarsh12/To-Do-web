let input = document.querySelector("#input-box");
let btn = document.querySelector("button");
let taskContainer = document.querySelector("ul");

function addTask() {
    if (input.value === '') {
        alert("You much write something hear");
    } else {
        let li = document.createElement("li");
        li.innerText = input.value;
        let span = document.createElement("span");
        span.innerHTML = "\u00d7";
        li.appendChild(span);
        taskContainer.appendChild(li);
        saveToData();
    }

    input.value = "";
    // saveToData()
}

btn.addEventListener("click", addTask);
input.addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
        addTask();
    }
})

taskContainer.addEventListener("click", function (e) {
    if (e.target.tagName == "LI") {
        e.target.classList.toggle("checked");
        console.dir(e.target.tagName);
        // saveToData();
    } else if (e.target.tagName == "SPAN") {
        e.target.parentElement.remove();
        // saveToData()
    }
}, false)

function saveToData() {
    localStorage.setItem("data", taskContainer.innerHTML);
}

function showList() {
    taskContainer.innerHTML = localStorage.getItem("data");
}

showList();