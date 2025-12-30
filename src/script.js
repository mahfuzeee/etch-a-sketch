
//Eelements variable
const mainContainer = document.querySelector(".main-container");
const gridContainer = document.querySelector(".grid-container");
const resizeBtn = document.createElement('button');
const clearBtn = document.createElement('button');
const showGrid = document.createElement('p');

//Assigning values and appending
resizeBtn.innerText = "Enter no of squares in each row";
resizeBtn.classList.add('btn');
resizeBtn.id = "grid-btn";
clearBtn.innerText = 'Clear';
clearBtn.classList.add('btn');
showGrid.id = "show-grid";
showGrid.innerText = "16x16";
mainContainer.insertBefore(resizeBtn, gridContainer);
mainContainer.insertBefore(clearBtn, gridContainer);
mainContainer.insertBefore(showGrid, gridContainer);

let gridInput = 16;

function createGrid(gridSize) {
    gridContainer.innerHTML = "";
    let divSize = parseInt(800/gridSize);

    for(let i = 1; i <= gridSize; i++) {
        for(let j = 1; j <= gridSize; j++) {
            const div = document.createElement("div");
            div.classList.add("items");
            div.style.height = divSize + 'px';
            div.style.width = divSize + 'px';
            gridContainer.appendChild(div);
            div.style.opacity = 0;
            div.addEventListener("mouseover", () => {
                div.style.backgroundColor = makeRandomColor();
                var currentOpacity = Number(div.style.opacity);
                if(currentOpacity <= 1) {
                    div.style.opacity = currentOpacity + 0.1;
                }
            });
        }
    }
}

function makeRandomColor() {
    let randomColor = Math.floor(Math.random() * 16777215).toString(16);
    randomColor = randomColor.padStart(6, '0');
    return `#${randomColor}`;
}


clearBtn.addEventListener('click', () => {
    const squares = document.querySelectorAll(".items");
    squares.forEach(square => {
        square.style.backgroundColor = "white";
        
    });
});

resizeBtn.addEventListener('click', () => {
    gridInput = prompt("Enter Number of grid in each row: (Max 100)");
    if(!Number(gridInput) || gridInput > 100 || gridInput < 1) {
        alert('Error: Please enter a number between 1 and 100')
    } else {
        console.log(gridInput);
        showGrid.innerText = gridInput + 'x' + gridInput;
        createGrid(gridInput);
    }
});

createGrid(gridInput);