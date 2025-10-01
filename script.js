

//const gridCount = prompt ("How many grids?");

const gridContainer = document.getElementById("gridcontainer");
addGrids(16);


function addGrids (n){
    
    const parentWidth = gridContainer.clientWidth;
    divSize = parentWidth / n;

    for (i = 0; i < n; i++){
        let divRow = document.createElement("div");
        divRow.style.display = "flex";
        divRow.style.flexDirection = "row";
        divRow.style.height = `${divSize}px`;
        divRow.style.backgroundColor = "lightblue";
        divRow.style.border = '1px solid #000000';
        divRow.style.width = parentWidth;
        gridContainer.appendChild(divRow);

        for (j = 0; j < n; j++){
            let newDiv = document.createElement("div");
            newDiv.style.backgroundColor = "lightblue";
            newDiv.style.border = '1px solid #000000';
            newDiv.style.width = `${divSize}px`;
            newDiv.style.height = `${divSize}px`;
            divRow.appendChild(newDiv);
            
            newDiv.addEventListener('mouseover', function() {
            newDiv.style.backgroundColor = 'darkblue'; // Set the desired hover color
            });
        }
    }

}

// Get a reference to the button element
const changeGridSizeButton = document.getElementById('changeGridSize');
// Get a reference to the paragraph element for output
const currentGridSize = document.getElementById('gridSize');

// Attach an event listener to the button
changeGridSizeButton.addEventListener('click', function() {
    // Display a prompt dialog and store the user's input
    const userInput = prompt('Please enter Grid Size', '16');

    // Check if the user entered something or clicked Cancel
    if (userInput !== null && userInput !== '' && userInput < 100) {
        currentGridSize.textContent = `GridSize: ${userInput}`;
        gridContainer.replaceChildren();
        addGrids(userInput);
    }
});
