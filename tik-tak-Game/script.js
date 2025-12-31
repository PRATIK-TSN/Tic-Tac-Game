let boxes = document.querySelectorAll(".box");
let flashWinner = document.querySelector(".flashWinner");
let msg = document.querySelector("p");
let subMsg = document.querySelector(".subMsg");
let reset = document.querySelector(".reset");
let newGame = document.querySelector(".newGame");
let turnO=true;
let count=0;

const winpattern=[
  [0, 1, 2],
  [0, 3, 6],
  [0, 4, 8],
  [1, 4, 7],
  [2, 5, 8],
  [2, 4, 6],
  [3, 4, 5],
  [6, 7, 8],
];

// -----------------------------------------------------------------------------------------------------------

boxes.forEach((box) => {

  box.addEventListener("click", () => {
    subMsg.style.display="none";
    if (turnO) {
      //playerO
      box.innerText = "O";
      turnO = false;
    } else {
      //playerX
      box.innerText = "X";
      turnO = true;
    }
    box.disabled = true;
    count++;
    let isWinner = checkWinner();

    if (count === 9 && !isWinner) {
      gameDraw();
    }
  });
});

// ---------------------------------------------------------------------------------------------------------

const checkWinner = () =>{
    for(let pattern of winpattern){
    let pos1Val = boxes[pattern[0]].innerText;
    let pos2Val = boxes[pattern[1]].innerText;
    let pos3Val = boxes[pattern[2]].innerText;

    if (pos1Val != "" && pos2Val != "" && pos3Val != "") {
      if (pos1Val === pos2Val && pos2Val === pos3Val) {
        showWinner(pos1Val);
        return true;
      }
    }
    }
};
checkWinner ();

// ----------------------------------------------------------------------------------------------------------

function showWinner(winner){
    flashWinner.style.display = "initial";
    msg.textContent=`Congratulations! ${winner} is Winner`;
    newGame.style.display = "none";
    

};

// ---------------------------------------------------------------------------------------------------------

function resetButton (){
    reset.addEventListener("click",function(evt){
        subMsg.style.display="initial";
        flashWinner.style.display ="none";
        newGame.style.display = "initial";
         boxes.forEach(function(box){
            box.innerText="";
            box.disabled = false;
            count=0;
         });
       
    });
};
 resetButton ();

//  ---------------------------------------------------------------------------------------------------------

 function reStartGame (){
    newGame.addEventListener("click",function(evt){
        subMsg.style.display="initial";
        count=0;
        boxes.forEach(function(box){
            box.innerText="";
             box.disabled = false;
             
        });
        
    });
 };
 reStartGame();

//  --------------------------------------------------------------------------------------------------------

 function gameDraw (){
    flashWinner.style.display = "initial";
    msg.textContent="Game Draw";
    newGame.style.display = "none";
    count=0;

 };

