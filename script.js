const mainContainer = document.querySelector("#container");

for (let i = 0; i < 16; i++) {
    const box = document.createElement("div");
    box.style.width = "100px";
    box.style.height = "100px";
    box.style.border = "2px solid red";
    mainContainer.appendChild(box);
}

mainContainer.style.display = "flex";