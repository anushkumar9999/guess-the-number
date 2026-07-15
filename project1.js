
let number=Math.floor(Math.random()*100)+1;
let attempts=0;

function checkGuess(){

let guess=parseInt(document.getElementById("guess").value);

if(isNaN(guess)){
show("Enter a valid number.","orange");
return;
}

attempts++;

if(guess>number){
show("📉 LOWER","yellow");
shake();
}
else if(guess<number){
show("📈 UPPER","cyan");
shake();
}
else{
show("🎉 YOU WON THE GAME DUDE! 🎉","white");
document.getElementById("message").classList.add("win");
document.getElementById("restart").style.display="inline-block";
}

document.getElementById("attempts").innerHTML="Attempts : "+attempts;

document.getElementById("guess").value="";
document.getElementById("guess").focus();

}

function show(text,color){
let msg=document.getElementById("message");
msg.innerHTML=text;
msg.style.color=color;
}

function shake(){
let card=document.querySelector(".card");
card.classList.add("shake");

setTimeout(()=>{
card.classList.remove("shake");
},300);
}

function restartGame(){

number=Math.floor(Math.random()*100)+1;
attempts=0;

document.getElementById("message").innerHTML="";
document.getElementById("attempts").innerHTML="";
document.getElementById("restart").style.display="none";
document.getElementById("message").classList.remove("win");
document.getElementById("guess").value="";
document.getElementById("guess").focus();

}
document.getElementById("guess").addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        event.preventDefault();

        if (document.getElementById("restart").style.display === "inline-block") {
            restartGame();
        } else {
            checkGuess();
        }
    }

});