const cells = document.querySelectorAll(".cell");
const statusText = document.querySelector(".statusText");
const restart = document.querySelector(".game-restart");

const winConditions = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6],
]


let options = ["","","","","","","","",""];
let currentPlayer = "X";
let running = false;

initializeGame();
function initializeGame(){
cells.forEach(cell => cell.addEventListener("click", cellClick));
restart.addEventListener("click", restartGame);
statusText.textContent = `${currentPlayer}'s turn`
    running = true;
}
function cellClick(){
    const cellIndex = this.getAttribute("cellIndex");
    if(options[cellIndex] != "" || !running){
        return;
    }
    updateCell(this,cellIndex);
    checkWinner();
}
function updateCell(cell, index){
        options[index] = currentPlayer;
        cell.textContent = currentPlayer;
}
function changeplayer(){
     currentPlayer = currentPlayer === "X" ?"O" :"X";
    statusText.textContent = `${currentPlayer}'s turn`
}
function checkWinner(){
    let roundWon = false;
    for(let i = 0; i<winConditions.length; i++){
        let condition = winConditions[i];
        let rowA = options[condition[0]];
        let rowB = options[condition[1]];
        let rowC = options[condition[2]];

        if(rowA == "" || rowB == "" || rowC == ""){
            continue
        }
        if(rowA == rowB && rowB == rowC){
            roundWon = true;
            break;
        }
    }
    if(roundWon){
        statusText.textContent = `${currentPlayer} wins`
        running = false;
    }else if(!options.includes("")){
        statusText.textContent = "tie no winners";
        running = false;
    }else{
        changeplayer();
    }

}
function restartGame(){
    
    options = ["","","","","","","","",""];
    currentPlayer = "X";
    statusText.textContent = `${currentPlayer}'s turn`
    for(let i = 0; i< cells.length; i++){
        cells[i].textContent = "";
    }
    running = true;

}