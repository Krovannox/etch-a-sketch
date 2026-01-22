// Object styles
const mainContainerStyle = {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    height: "100vh"
}

const gridContainerStyle = {
    display: "flex",
    flexWrap: "wrap",
    border: "5px solid black",
    width: "90vmin",
    height: "90vmin"
}

// mainContainer is used to align the gridContainer in the center of the page using flexbox
const mainContainer = document.querySelector("#main-container");
Object.assign(mainContainer.style, mainContainerStyle);

// gridContainer is used to wrap the grid and adjust the size of the boxes using aspect ratio
const gridContainer = document.querySelector("#grid-container");

// This variable needs to be editable in the future by the user to define the grid size
let gridSize = 16;

// Create the grid boxes and asign the style before being appended
for (let i = 0; i < (gridSize * gridSize); i++) {
    const gridBox = document.createElement("div");
    gridBox.classList.add("grid-box");

    const gridBoxStyle = {
        border: "1px solid green",
        width: `calc(100% / ${gridSize})`,
        aspectRatio: "1 / 1",
    }

    Object.assign(gridBox.style, gridBoxStyle);

    gridContainer.appendChild(gridBox);
}

Object.assign(gridContainer.style, gridContainerStyle);

// Event listener for the boxes in the grid
const boxes = document.querySelectorAll(".grid-box");
boxes.forEach((box) => {
    box.addEventListener("mouseenter", (e) => {
        console.log("Entering box");
        box.style.backgroundColor = "black";
    });
});