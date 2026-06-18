let runTime = 50;
let score = 0;
let hitNumber;
let gameOver = false;


function increaseScore() {
    score += 4;
    document.querySelector("#scoreVal").textContent = score;
}


function getNewHit() {
    hitNumber = Math.floor(Math.random() * 10);
    document.querySelector("#hitVal").textContent = hitNumber;
}


function makeBubbles() {
    let clutter = "";

    for (let i = 0; i < 210; i++) {
        let randomNum = Math.floor(Math.random() * 10);

        clutter += `
            <div class="bubble">
                ${randomNum}
            </div>
        `;
    }

    document.querySelector("#pbtm").innerHTML = clutter;
}


function runTimer() {
    let timer = setInterval(() => {

        if (runTime > 0) {
            runTime--;
            document.querySelector("#timer").textContent = runTime;
        }
        else {
            clearInterval(timer);
            gameOver = true;

            document.querySelector("#pbtm").innerHTML = `
                <h1>GAME OVER</h1>
            `;
        }

    }, 1000);
}


document.querySelector("#pbtm").addEventListener("click", function (details) {

    if (gameOver) return;

    let clickedNumber = Number(details.target.textContent);

    if (clickedNumber === hitNumber) {
        increaseScore();
        makeBubbles();
        getNewHit();
    }

});


makeBubbles();
getNewHit();
runTimer();