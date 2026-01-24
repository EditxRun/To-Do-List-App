<<<<<<< HEAD
const tasks = document.querySelector(".tasks");
const taskDiv = document.querySelector(".task div");
let taskArray = [];
document.querySelector(".createBtn").addEventListener("click", function () {
    const value = document.querySelector("#myInput").value;
    if (value) {
        const el = document.createElement("div");
        el.textContent = value;
        const remove = document.createElement("span");
        remove.style.cursor = "pointer"
        remove.innerHTML = `<i class="fa-solid fa-trash" style=";"></i>`;
        remove.style.paddingLeft = "6px"
        remove.style.fontSize = "smaller"
        el.append(remove);
        tasks.prepend(el);
        document.querySelector("#myInput").value = null;
        remove.addEventListener("click", function () {
            el.remove();
            taskArray = taskArray.filter(
                task => task !== el.textContent.replace(/\s*$/, "")
            );
            localStorage.setItem("tasks", JSON.stringify(taskArray));
        })
        taskFunction(el);
    }
})
function taskFunction(val) {
    taskArray.push(val.textContent);
    localStorage.setItem("tasks", JSON.stringify(taskArray));
}
let savedTasks = JSON.parse(localStorage.getItem("tasks")) || [];
taskArray = savedTasks;
savedTasks.forEach((text) => {
    const el = document.createElement("div");
    el.textContent = text;

    const remove = document.createElement("span");
    remove.innerHTML = `<i class="fa-solid fa-trash"></i>`;
    remove.style.cursor = "pointer";
    remove.style.paddingLeft = "6px";
    remove.style.fontSize = "smaller";

    el.append(remove);
    tasks.prepend(el);

    remove.addEventListener("click", function () {
        el.remove();
        taskArray = taskArray.filter(
            task => task !== el.textContent.replace(/\s*$/, "")
        );
        localStorage.setItem("tasks", JSON.stringify(taskArray));
    })
});
let i = 0;
let text = "Turn Plans Into Action...";
function typeWriter() {
    if (i < text.length) {
        document.querySelector("h1").innerHTML += text.charAt(i);
        i++;
        setTimeout(typeWriter, 50);
    }
    if (i == text.length - 1) {
        document.querySelector("p").style.display = "none";
    }
}
setTimeout(function () {
    typeWriter(i);
}, 500);

if (!localStorage.getItem("mode")) {
    localStorage.setItem("mode", "dark");
}
if (localStorage.getItem("mode") === "light") {
    document.querySelector("body").classList.add("light");
    document.querySelector(".darkMode").style.display = "block";
    document.querySelector(".lightMode").style.display = "none";
}
document.querySelector(".mode").addEventListener("click", function () {
    if (window.localStorage.getItem("mode") === "dark") {
        document.querySelector("body").classList.add("light");
        document.querySelector(".darkMode").style.display = "block";
        document.querySelector(".lightMode").style.display = "none";
        window.localStorage.setItem("mode", "light");
    } else {
        document.querySelector("body").classList.remove("light");
        document.querySelector(".darkMode").style.display = "none";
        document.querySelector(".lightMode").style.display = "block";
        window.localStorage.setItem("mode", "dark");
    }
})
=======
let tasks = document.querySelector(".tasks")
document.querySelector(".createBtn").addEventListener("click", function () {
    const value = document.querySelector("#myInput").value;
    if (value) {
        const el = document.createElement("div");
        el.textContent = value;
        const remove = document.createElement("span");
        remove.style.cursor = "pointer"
        remove.innerHTML = `<i class="fa-solid fa-trash" style="background-color: transparent; color: #711616;"></i>`;
        remove.style.paddingLeft = "6px"
        remove.style.fontSize = "smaller"
        remove.style.backgroundColor = "#828281";
        el.append(remove);
        tasks.prepend(el);
        document.querySelector("#myInput").value = null;
        remove.addEventListener("click", function () {
            el.style.display = "none";
        })
    }
})
let i = 0;
let text = "Turn Plans Into Action...";
function typeWriter() {
    if (i < text.length) {
        document.querySelector("h1").innerHTML += text.charAt(i);
        i++;
        setTimeout(typeWriter, 50);
    }
    if (i == text.length - 1) {
        document.querySelector("p").style.display = "none";
    }
}
setTimeout(function () {
    typeWriter(i);
}, 500);
>>>>>>> 1af6237977a146ef8a42ed2862e695ff0157c41e
