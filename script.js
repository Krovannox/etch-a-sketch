// Object styles
const mainContainerStyle = {
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    height: "100vh",
    gap: "5px"
}

const gridContainerStyle = {
    display: "flex",
    flexWrap: "wrap",
    border: "5px solid #4f8f6f",
    backgroundColor: "white",
    width: "80vmin",
    height: "80vmin",
    flex: "0 1 auto"
}

const buttonStyle = {
    backgroundColor: "#ACE1AF",
    color: "#043927",
    border: "none",
    padding: "8px 14px",
    fontWeight: "600",
    borderRadius: "6px",
    cursor: "pointer"
}

const pageTitleStyle = {
    margin: "0",
    color: "#D0F0C0",
    letterSpacing: "2px"
}

// mainContainer is used to align the gridContainer in the center of the page using flexbox
const mainContainer = document.querySelector("#main-container");
Object.assign(mainContainer.style, mainContainerStyle);

// gridContainer is used to wrap the grid and adjust the size of the boxes using aspect ratio
const gridContainer = document.querySelector("#grid-container");

// Create the grid boxes and assign the style before being appended
function generateGrid(gridSize = 16) {
    
    for (let i = 0; i < (gridSize * gridSize); i++) {
        console.log(gridSize);
        const gridBox = document.createElement("div");
        gridBox.classList.add("grid-box");

        const gridBoxStyle = {
            border: "1px solid  #D0F0C0",
            width: `calc(100% / ${gridSize})`,
            aspectRatio: "1 / 1",
        }

        Object.assign(gridBox.style, gridBoxStyle);

        gridContainer.appendChild(gridBox);
    }

    Object.assign(gridContainer.style, gridContainerStyle);
}

generateGrid();

// RGB randomizer
function randomizeRGB() {
    let r = Math.floor(Math.random() * 256);
    let g = Math.floor(Math.random() * 256);
    let b = Math.floor(Math.random() * 256);
    return `rgb(${r}, ${g}, ${b})`;
}

// Event listener for the boxes in the grid
gridContainer.addEventListener("mouseover", (e) => {
    if (!e.target.classList.contains("grid-box")) return;

    if (!e.target.style.backgroundColor) {
        e.target.style.backgroundColor = randomizeRGB();
    }

    let currentOpacity = Number(e.target.style.opacity) || 0;
    if (currentOpacity < 1) {
        e.target.style.opacity = currentOpacity + 0.1;
    }
});

// Create button for changing the grid size and insert it in mainContainer before the the gridContainer
const button = document.createElement("button");
button.textContent = "Change the grid size";
button.setAttribute("type", "button");
button.setAttribute("id", "button-grid");

Object.assign(button.style, buttonStyle);

mainContainer.insertBefore(button, gridContainer);

// Event listener for creating a new grid using the button
button.addEventListener("click", () => {
    let newGridSize = Number(prompt("Chose the size of the grid: "));
    
    if (!Number.isInteger(newGridSize) || newGridSize <= 0 || newGridSize > 100) {
        alert("Please introduce a number between 1 and 100");
    } else {
        gridContainer.innerHTML = "";
        generateGrid(newGridSize);
    }
});

const pageTitle = document.createElement("h1");
pageTitle.textContent = "ETCH-A-SKETCH";
Object.assign(pageTitle.style, pageTitleStyle)

mainContainer.insertBefore(pageTitle, button);