

//const gridCount = prompt ("How many grids?");

addGrids(64);

function addGrids (n){
    const gridContainer = document.getElementById("gridcontainer");
    const parentWidth = gridContainer.clientWidth;
    divSize = parentWidth / n;
    console.log (divSize);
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