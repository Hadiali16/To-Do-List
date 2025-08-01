const button = document.querySelector(".button");
const taskBox = document.querySelector(".container");
const addSound = document.getElementById("addSound");
const checkSound = document.getElementById("checkSound");



button.addEventListener("click", () => {
    const x = prompt("Enter Your Task");
    if (!x) return;

    addSound.currentTime = 0;
    addSound.play().catch(err => console.log("Add sound error:", err));

    const newTask = document.createElement("div");
    const checkbox = document.createElement("input");
    const label = document.createElement("label");
    const trashIcon = document.createElement("i"); // 🗑 create trash icon

    checkbox.type = "checkbox";
    label.textContent = x;
    label.classList.add("cbs");

    trashIcon.className = "fa-solid fa-trash"; // Font Awesome class
    trashIcon.style.cursor = "pointer";
    trashIcon.style.marginLeft = "auto";
    trashIcon.style.color = "red";

    newTask.classList.add("task");
    newTask.appendChild(checkbox);
    newTask.appendChild(label);
    newTask.appendChild(trashIcon);
    taskBox.appendChild(newTask);

    checkbox.addEventListener("change", () => {
        checkSound.currentTime = 0;
        checkSound.play().catch(err => console.log("Check sound error:", err));

        if (checkbox.checked) {
            label.classList.add("checked");
            label.classList.remove("nchecked");
        } else {
            label.classList.add("nchecked");
            label.classList.remove("checked");
        }
    });

    trashIcon.addEventListener("click", () => {
        taskBox.removeChild(newTask);
    });
});
