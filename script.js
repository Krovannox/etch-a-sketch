const mainContainer = document.querySelector("#container");

for (let i = 0; i < (16 * 16); i++) {
    const box = document.createElement("div");
    box.style.width = "calc(100% / 16)";
    box.style.height = "100px";
    box.style.border = "2px solid red";
    mainContainer.appendChild(box);
}

mainContainer.style.display = "flex";
mainContainer.style.flexWrap = "wrap";
mainContainer.style.margin = "0px";
mainContainer.style.padding = "0px";