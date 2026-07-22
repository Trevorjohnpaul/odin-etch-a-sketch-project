// Select elements
const container = document.getElementById("grid-container");
const resizeBtn = document.getElementById("resize-btn");

// Function to create a grid
function createGrid(size) {

    // Remove previous grid
    container.innerHTML = "";

    // Calculate cell size
    const cellSize = 960 / size;

    // Create cells
    for(let i = 0; i < size * size; i++){

        const cell = document.createElement("div");

        cell.classList.add("cell");

        cell.style.width = `${cellSize}px`;
        cell.style.height = `${cellSize}px`;

        // Hover effect
        cell.addEventListener("mouseover", () => {
            cell.style.backgroundColor = "black";
        });

        container.appendChild(cell);
    }
}

// Default grid
createGrid(16);

// Button click
resizeBtn.addEventListener("click", () => {

    let size = prompt("Enter number of squares per side (Maximum 100)");

    // Cancel pressed
    if(size === null) return;

    size = Number(size);

    if(isNaN(size) || size < 1 || size > 100){

        alert("Please enter a number between 1 and 100.");

        return;
    }

    createGrid(size);

});