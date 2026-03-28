let gameSeq=[];
let userSeq=[];
let idx=["yellow","pink","red","green"];
let started=false;
let level=0;
let body=document.querySelector("body");
let h3=document.querySelector("h3");
body.addEventListener("keypress",()=>{
    if(started==false){
        console.log("game is started");
        started=true;
        levelUp();
    }
})
function btnFlash(btn){
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash")
    },250);
}
function flash(btn){
    btn.classList.add("userFlash");
    setTimeout(function(){
        btn.classList.remove("userFlash")
    },250)
}
function wrong(){
    body.classList.add("over");
    setTimeout(function(){
        body.classList.remove("over")
    },250);
}
function levelUp(){
    userSeq=[];
    level++;
    h3.innerText=`Level ${level}`;
    let random=Math.floor(Math.random()*3);
    let color=idx[random];
    let randBtn=document.querySelector(`.${color}`);
    gameSeq.push(color);
    btnFlash(randBtn);
}
function checkAns(idx){
    if(userSeq[idx]===gameSeq[idx]){
        if(userSeq.length===gameSeq.length){
            setTimeout(levelUp,1000);
        }
    }else{
        wrong();
     h3.innerHTML=`Game over!<b>Your score was:${level}</b><br>Press any key to start`;
     reset();
     }
    }


function btnPress(){
    let btn=this;
    flash(btn);
    let userColor=btn.getAttribute("id");
    userSeq.push(userColor);
    console.log(userSeq);
    checkAns(userSeq.length-1);
}
let allbtns=document.querySelectorAll(".btn");
for(btn of allbtns){
    btn.addEventListener("click",btnPress);
}
function reset(){
    started=false;
    gameSeq=[];
    userSeq=[];
    level=0
}