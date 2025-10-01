
const gridContainer = document.getElementById("gridcontainer");
const changeGridSizeButton = document.getElementById('changeGridSize');
const currentGridSize = document.getElementById('gridSize');
const flatColorMode = document.getElementById('flatColorMode');
const gradualDarkenMode = document.getElementById('gradualDarkenMode');

flatColorMode.addEventListener('click', colorFlat);
gradualDarkenMode.addEventListener('click', progressiveDarken);

addGrids(16);
progressiveDarken();

function addGrids (n){
    
    const parentWidth = gridContainer.clientWidth;
    divSize = parentWidth / n;

    for (i = 0; i < n; i++){
        let divRow = document.createElement("div");
        divRow.style.display = "flex";
        divRow.style.flexDirection = "row";
        divRow.style.height = `${divSize}px`;
        //divRow.style.backgroundColor = "rgba(0,0,255,0.1)";
        divRow.style.border = '1px solid #000000';
        divRow.style.width = parentWidth;
        gridContainer.appendChild(divRow);

        for (j = 0; j < n; j++){
            let newDiv = document.createElement("div");
            newDiv.style.backgroundColor = "rgba(0,0,255,0.1)";
            newDiv.style.border = '1px solid #000000';
            newDiv.style.width = `${divSize}px`;
            newDiv.style.height = `${divSize}px`;
            newDiv.classList.add('gridboxes');
            divRow.appendChild(newDiv);
            
            /* newDiv.addEventListener('mouseover', function() {
            newDiv.style.backgroundColor = 'darkblue'; // Set the desired hover color
            }); */
        }
    }

}







changeGridSizeButton.addEventListener('click', function() {

    const userInput = prompt('Please enter Grid Size', '16');

    if (userInput !== null && userInput !== '' && userInput < 100) {
        currentGridSize.textContent = `${userInput}`;
        gridContainer.replaceChildren();
        addGrids(userInput);
        progressiveDarken();
    }
});



function progressiveDarken(){
    const grids = document.querySelectorAll('.gridboxes');

    grids.forEach(div => {
        div.addEventListener('mouseover', function () {
            const backgroundColor = div.style.backgroundColor;
            const rgbaValues = backgroundColor.substring(5, backgroundColor.length - 1).split(",");
            const alpha = parseFloat(rgbaValues[3]);

        div.style.backgroundColor = `rgba(0,0,255,${alpha + 0.1})`;
    });
    })
}

function colorFlat(){
    const grids = document.querySelectorAll('.gridboxes');
    
    grids.forEach(div => {
        div.addEventListener('mouseover', function () {
        div.style.backgroundColor = 'darkblue';
    });
    })
}