
const zenitsu = document.querySelector('.zenitsu');
const muzan = document.querySelector('.muzan');
const scoreElement = document.getElementById('score');
const youLose = document.getElementById('lose');
const restartGame = document.getElementById('restart')

let score = 0;
let muzanAnimationDuration = 2;
const increaseMuzanAnimation = 0.0001;

const jump = () => {
    zenitsu.classList.add('jump');

    setTimeout(() => {
        zenitsu.classList.remove('jump');
    }, 500);
}

const loop = setInterval(() => {

    const muzanPosition = muzan.offsetLeft;
    const zenitsuPosition = +window.getComputedStyle(zenitsu).bottom.replace('px', '');
    
    if (muzanPosition <= 30 && muzanPosition > 0 && zenitsuPosition < 100) {

        muzan.style.animation = 'none';
        muzan.style.left = `${muzanPosition}px`;

        zenitsu.style.animation = 'none';
        zenitsu.style.bottom = `${zenitsuPosition}px`;

        zenitsu.src = 'images/game-over-zenitsu.png'
        zenitsu.style.width = '200px'
        zenitsu.style.marginLeft = '50px'
        zenitsu.style.marginBottom = '80px'

        youLose.innerHTML = "MATOU ZENITSU!!!";
        restartGame.innerHTML = "RECOMEÇAR";
        restartGame.style.display = 'block';

        clearInterval(loop);
        clearInterval(scoreInterval);
    }

}, 10);

const scoreInterval = setInterval(() => {

    score++;

    const formattedScore = score.toString().padStart(5, '0');

    scoreElement.innerHTML = "SCORE: " + formattedScore;

}, 100);

function increaseMuzanSpeed() {
  muzanAnimationDuration -= increaseMuzanAnimation;
    if (muzanAnimationDuration < 0.9) muzanAnimationDuration = 0.9;
}

function gameLoop() {

    increaseMuzanSpeed();

    muzan.style.animationDuration = muzanAnimationDuration + 's';
    requestAnimationFrame(gameLoop);
}

if (window.innerWidth < 768) {
    // Código para adaptar elementos para telas menores (celulares)
    console.log("Visualização mobile");
} else {
    console.log("Visualização desktop");
}


muzan.style.animationDuration = muzanAnimationDuration + 's';
requestAnimationFrame(gameLoop);

restartGame.addEventListener('click', function() {window.location.reload()});
document.addEventListener('keydown', jump);
document.addEventListener('click', jump);