let userscore=0;
let compscore=0;
const choices=document.querySelectorAll(".choice");
const msg=document.querySelector("#msg");

const userscorepara=document.querySelector("#user-score");
const compscorepara=document.querySelector("#comp-score");

const gencompchoice=()=>{
    const options=["rock","paper","scissors"];
    const randid=Math.floor(Math.random()*3);
    return  options[randid];

};

const drawgame=()=>{
    msg.innerText="Game was Draw! Play again!.";
    msg.style.backgroundColor="#081b31";
};

const showwinner =(userwin,userchoice,compchoice)=>{
    if(userwin){
        userscore++;
        userscorepara.innerText=userscore;
        console.log("you win");
        msg.innerText=`You Win! Your ${userchoice} beats ${compchoice}`;
        msg.style.backgroundColor="green";
    }else{
        compscore++;
        compscorepara.innerText =compscore;
        msg.innerText=`Computer Wins! ${compchoice} beats  yours ${userchoice}`;
        msg.style.backgroundColor="red";
    }
};

const playgame=(userchoice)=>{
    console.log("user choice =",userchoice);
    const compchoice=gencompchoice();
    console.log("comp choice=",compchoice);
    if(userchoice===compchoice){
        drawgame();
    }else{
        let userwin=true;
        if(userchoice==="scissors"){
            userwin=compchoice==="rock"?false:true;
        }else if(userchoice==="rock"){
            userwin=compchoice==="paper"?false:true;
        }else{
            userwin=compchoice==="scissors"?false:true;
        }showwinner(userwin,userchoice,compchoice);
    }
    
};
choices.forEach((choice)=>{
    choice.addEventListener("click",()=>{
    const userchoice=choice.getAttribute("id");
    playgame(userchoice);
    });
});

