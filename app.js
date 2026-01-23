let tasks = document.querySelector(".tasks")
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
let mode = "dark";
document.querySelector(".mode").addEventListener("click", function () {
    if (mode == "dark"){
        document.querySelector("body").classList.add("light");
        mode = "light";
        document.querySelector(".darkMode").style.display = "block";
        document.querySelector(".lightMode").style.display = "none";
    } else {
        document.querySelector("body").classList.remove("light");
        mode = "dark";
        document.querySelector(".darkMode").style.display = "none";
        document.querySelector(".lightMode").style.display = "block";
    }
})