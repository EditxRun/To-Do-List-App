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
