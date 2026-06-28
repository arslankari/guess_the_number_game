
// let message = document.querySelector(".message").textContent = "😂🤣 i am using this emoji for the first time"

let secretNumber = Math.trunc(Math.random()*20) + 1;


let score = 20 ; 
let highScore = 0;

document.querySelector(".check").addEventListener("click", function(){
    const guess = Number(document.querySelector(".guess").value);
    console.log(guess, typeof guess);

    // For not entering any number in the input field!
    if(!guess){
        document.querySelector(".message").textContent  = "⛔ No Number Entered...";
    }
    // When entered the correct number
    else if( guess === secretNumber){
        document.querySelector(".message").textContent  = "✅ Correct Number!";
        document.querySelector(".number").textContent = secretNumber ;

        document.querySelector("body").style.backgroundColor = "#60b347";
        document.querySelector(".number").style.width = "30rem" 
        
        if(score > highScore){
            highScore = score;
            document.querySelector(".highscore").textContent = highScore;
        };
    } 
    // When entered too high number
    else if( guess > secretNumber){ 
        if(score > 1 ){
        document.querySelector(".message").textContent  = "👆 Too High!";
        score --;
        document.querySelector(".score").textContent = score;
        } else {
            document.querySelector(".score").textContent = 0;
        }
        // When entered too low number
    } else if( guess < secretNumber){
        if(score > 1 ){
        document.querySelector(".message").textContent  = "👇 Too Low!";
        score --;
        document.querySelector(".score").textContent = score;
        } else {
            document.querySelector(".score").textContent = 0;
        }
    }
  
});

// for resetting the game
document.querySelector(".again").addEventListener("click", function(){
    score = 20;
    secretNumber = Math.trunc(Math.random()*20) + 1;

    document.querySelector(".score").textContent = score;
    document.querySelector(".message").textContent  = "Start guessing...";
    document.querySelector(".guess").value = "";
    document.querySelector(".number").textContent = "?";
    document.querySelector("body").style.backgroundColor = "#222";
    document.querySelector(".number").style.width = "15rem"
})
