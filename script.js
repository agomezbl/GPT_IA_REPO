const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const scoreEl = document.getElementById('score');
const livesEl = document.getElementById('lives');
const levelEl = document.getElementById('level');
const startButton = document.getElementById('startButton');
const messageEl = document.getElementById('message');

const paddleHeight = 14;
const paddleWidth = 110;
const ballRadius = 9;
const brickRowCount = 5;
const brickColumnCount = 10;
const brickPadding = 10;
const brickOffsetTop = 60;
const brickOffsetLeft = 32;
const brickHeight = 22;

let brickWidth = 0;
let score = 0;
let lives = 3;
let level = 1;
let rightPressed = false;
let leftPressed = false;
let animationId = null;
let isRunning = false;

let ballX;
let ballY;
let ballDX;
let ballDY;
let paddleX;

let bricks = [];

function initBricks() {
    brickWidth = (canvas.width - brickOffsetLeft * 2 - brickPadding * (brickColumnCount - 1)) / brickColumnCount;
    bricks = [];
    for (let c = 0; c < brickColumnCount; c += 1) {
        bricks[c] = [];
        for (let r = 0; r < brickRowCount; r += 1) {
            const colorHue = 200 + r * 12;
            bricks[c][r] = { x: 0, y: 0, status: 1, hue: colorHue };
        }
    }
}

function resetBall() {
    ballX = canvas.width / 2;
    ballY = canvas.height - 40;
    const speed = 3.5 + level * 0.5;
    ballDX = speed * (Math.random() > 0.5 ? 1 : -1);
    ballDY = -speed;
    paddleX = (canvas.width - paddleWidth) / 2;
}

function updateHUD() {
    scoreEl.textContent = score;
    livesEl.textContent = lives;
    levelEl.textContent = level;
}

function drawBall() {
    ctx.beginPath();
    ctx.arc(ballX, ballY, ballRadius, 0, Math.PI * 2);
    ctx.fillStyle = '#22d3ee';
    ctx.shadowColor = 'rgba(34, 211, 238, 0.45)';
    ctx.shadowBlur = 12;
    ctx.fill();
    ctx.closePath();
    ctx.shadowBlur = 0;
}

function drawPaddle() {
    ctx.beginPath();
    const gradient = ctx.createLinearGradient(paddleX, canvas.height - paddleHeight, paddleX + paddleWidth, canvas.height);
    gradient.addColorStop(0, '#7c3aed');
    gradient.addColorStop(1, '#22d3ee');
    ctx.fillStyle = gradient;
    ctx.roundRect(paddleX, canvas.height - paddleHeight - 10, paddleWidth, paddleHeight, 10);
    ctx.fill();
    ctx.closePath();
}

function drawBricks() {
    for (let c = 0; c < brickColumnCount; c += 1) {
        for (let r = 0; r < brickRowCount; r += 1) {
            if (bricks[c][r].status === 1) {
                const brickX = c * (brickWidth + brickPadding) + brickOffsetLeft;
                const brickY = r * (brickHeight + brickPadding) + brickOffsetTop;
                bricks[c][r].x = brickX;
                bricks[c][r].y = brickY;

                ctx.beginPath();
                const hue = bricks[c][r].hue + level * 3;
                ctx.fillStyle = `hsl(${hue}, 70%, 55%)`;
                ctx.roundRect(brickX, brickY, brickWidth, brickHeight, 8);
                ctx.fill();
                ctx.closePath();
            }
        }
    }
}

function collisionDetection() {
    for (let c = 0; c < brickColumnCount; c += 1) {
        for (let r = 0; r < brickRowCount; r += 1) {
            const brick = bricks[c][r];
            if (brick.status === 1) {
                if (
                    ballX > brick.x &&
                    ballX < brick.x + brickWidth &&
                    ballY > brick.y &&
                    ballY < brick.y + brickHeight
                ) {
                    ballDY = -ballDY;
                    brick.status = 0;
                    score += 10;
                    updateHUD();

                    if (score % (brickRowCount * brickColumnCount * 10) === 0) {
                        level += 1;
                        messageEl.textContent = `¡Nivel ${level}!`; // breve mensaje
                        initBricks();
                        resetBall();
                        updateHUD();
                    }
                }
            }
        }
    }
}

function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawBricks();
    drawBall();
    drawPaddle();
    collisionDetection();

    if (ballX + ballDX > canvas.width - ballRadius || ballX + ballDX < ballRadius) {
        ballDX = -ballDX;
    }
    if (ballY + ballDY < ballRadius) {
        ballDY = -ballDY;
    } else if (ballY + ballDY > canvas.height - ballRadius - paddleHeight - 10) {
        if (ballX > paddleX && ballX < paddleX + paddleWidth) {
            const hitPoint = ((ballX - paddleX) / paddleWidth - 0.5) * 2;
            ballDX = (3 + level * 0.4) * hitPoint;
            ballDY = -Math.abs(ballDY);
        } else if (ballY > canvas.height - ballRadius) {
            lives -= 1;
            updateHUD();
            if (lives <= 0) {
                messageEl.textContent = 'Juego terminado - pulsa Empezar para intentarlo de nuevo';
                stopGame();
                return;
            }
            resetBall();
        }
    }

    ballX += ballDX;
    ballY += ballDY;

    if (rightPressed && paddleX < canvas.width - paddleWidth) {
        paddleX += 7;
    } else if (leftPressed && paddleX > 0) {
        paddleX -= 7;
    }

    animationId = requestAnimationFrame(draw);
}

function stopGame() {
    isRunning = false;
    if (animationId) {
        cancelAnimationFrame(animationId);
        animationId = null;
    }
}

function startGame() {
    stopGame();
    score = 0;
    lives = 3;
    level = 1;
    initBricks();
    resetBall();
    updateHUD();
    messageEl.textContent = '';
    isRunning = true;
    animationId = requestAnimationFrame(draw);
}

function handleKeyDown(e) {
    if (e.key === 'Right' || e.key === 'ArrowRight') {
        rightPressed = true;
    } else if (e.key === 'Left' || e.key === 'ArrowLeft') {
        leftPressed = true;
    } else if (e.code === 'Space') {
        startGame();
    }
}

function handleKeyUp(e) {
    if (e.key === 'Right' || e.key === 'ArrowRight') {
        rightPressed = false;
    } else if (e.key === 'Left' || e.key === 'ArrowLeft') {
        leftPressed = false;
    }
}

startButton.addEventListener('click', startGame);
document.addEventListener('keydown', handleKeyDown);
document.addEventListener('keyup', handleKeyUp);

// arranque inicial
initBricks();
resetBall();
updateHUD();
messageEl.textContent = 'Pulsa "Empezar partida" para jugar';
