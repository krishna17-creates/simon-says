let userSeq = [];
let gameSeq = [];

let level = 0;
let started = false;
let h2 = document.querySelector("h2");
let hs = document.querySelector("span");

let allbtns = document.querySelectorAll(".box");
for (btn of allbtns) {
    btn.addEventListener("click", keypress);
}


let colors = ["orange", "blue", "green", "yellow"];

document.addEventListener("keypress", () => {
    if (started == false) {
            document.querySelector("body").style.backgroundColor = "white";
            console.log("Game is started");
            if (Array.from(allbtns).some(btn => btn.classList.contains('disabledbutton'))) {
                allbtns.forEach(btn => btn.classList.remove("disabledbutton"));
        }
        started = true;
        setTimeout(levelUp, 400);
    } else {
        h2.innerHTML = `<div class="warn">Game is On !!! </div>`
        setTimeout(() => { h2.innerText = `You are on level ${level}` }, 1000)
        console.log("Game is already started");
    }

});

function levelUp() {
    userSeq = [];
    level++;
    h2.innerText = `You are on level ${level}`;

    let randIdx = Math.floor(Math.random() * 4);
    let color = colors[randIdx];
    let ranClr = document.querySelector(`.${color}`);
    // console.log(randIdx)
    // console.log(color)
    // console.log(ranClr)
    gameSeq.push(color);
    console.log(gameSeq);
    btnFlash(ranClr);
}

function checkAns(idx) {
    if (userSeq[idx] === gameSeq[idx]) {
        if (userSeq.length == gameSeq.length) {
            setTimeout(levelUp, 700);
        }
    } else {
        if (idx > parseInt(hs.innerText)) {
            hs.innerHTML = `<b><i>${idx}</i></b>`
        }
        h2.innerHTML = `<span>Game over!</span>
    Your Score is <span>${level}</span> <br> Press any key to start again`;
        document.querySelector("body").style.backgroundColor = "red";
        reset();
    }
}

// function highs(idx){
    
// }

function btnFlash(btn) {
    btn.classList.add("flash");
    setTimeout(() => {
        btn.classList.remove("flash");
    }, 250);
}

function userFlash(btn) {
    if(started == true){
    btn.classList.add("userFlash");
    setTimeout(() => {
        btn.classList.remove("userFlash");
    }, 100);

    let userClr = btn.getAttribute("id");
    userSeq.push(userClr);
    console.log(userSeq);
    checkAns(userSeq.length - 1);
}
}

function keypress() {
    let btn = this;
    userFlash(btn);
}

function reset() {
    userSeq = [];
    gameSeq = [];
    level = 0;
    started = false;
    allbtns.forEach(btn => btn.classList.add("disabledbutton"));
}
