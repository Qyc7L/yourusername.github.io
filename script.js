// 获取DOM元素
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const scoreElement = document.getElementById('score');
const startBtn = document.getElementById('startBtn');
const pauseBtn = document.getElementById('pauseBtn');

// 游戏参数
const gridSize = 20;
const tileSize = canvas.width / gridSize;

// 贪吃蛇初始状态
let snake = [
    {x: 10, y: 10},
    {x: 9, y: 10},
    {x: 8, y: 10}
];

// 食物初始位置
let food = {x: 15, y: 10};

// 游戏状态
let direction = 'right';
let nextDirection = 'right';
let score = 0;
let gameLoop;
let isPaused = false;
let isGameOver = true;

// 颜色定义
const snakeColor = '#4CAF50';
const foodColor = '#f44336';
const headColor = '#2E7D32';

// 绘制函数
function draw() {
    // 清空画布
    ctx.fillStyle = '#eee';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // 绘制贪吃蛇
    snake.forEach((segment, index) => {
        ctx.fillStyle = index === 0 ? headColor : snakeColor;
        ctx.fillRect(segment.x * tileSize, segment.y * tileSize, tileSize - 1, tileSize - 1);
    });

    // 绘制食物
    ctx.fillStyle = foodColor;
    ctx.fillRect(food.x * tileSize, food.y * tileSize, tileSize - 1, tileSize - 1);
}

// 更新游戏状态
function update() {
    if (isPaused || isGameOver) return;

    // 更新方向
    direction = nextDirection;

    // 获取蛇头
    const head = {x: snake[0].x, y: snake[0].y};

    // 根据方向移动蛇头
    switch (direction) {
        case 'up':
            head.y--;
            break;
        case 'down':
            head.y++;
            break;
        case 'left':
            head.x--;
            break;
        case 'right':
            head.x++;
            break;
    }

    // 边界检测
    if (head.x < 0 || head.x >= gridSize || head.y < 0 || head.y >= gridSize) {
        gameOver();
        return;
    }

    // 检测是否吃到自己
    for (let i = 0; i < snake.length; i++) {
        if (head.x === snake[i].x && head.y === snake[i].y) {
            gameOver();
            return;
        }
    }

    // 添加新头部
    snake.unshift(head);

    // 检测是否吃到食物
    if (head.x === food.x && head.y === food.y) {
        // 增加分数
        score += 10;
        scoreElement.textContent = score;

        // 生成新食物
        generateFood();
    } else {
        // 移除尾部
        snake.pop();
    }

    // 绘制
    draw();
}

// 生成食物
function generateFood() {
    let newFood;
    let onSnake;

    do {
        onSnake = false;
        newFood = {
            x: Math.floor(Math.random() * gridSize),
            y: Math.floor(Math.random() * gridSize)
        };

        // 检查食物是否出现在蛇身上
        for (let i = 0; i < snake.length; i++) {
            if (newFood.x === snake[i].x && newFood.y === snake[i].y) {
                onSnake = true;
                break;
            }
        }
    } while (onSnake);

    food = newFood;
}

// 游戏结束
function gameOver() {
    isGameOver = true;
    clearInterval(gameLoop);
    alert(`游戏结束! 你的得分是: ${score}`);
}

// 开始游戏
function startGame() {
    if (!isGameOver && !isPaused) return;

    if (isGameOver) {
        // 重置游戏
        snake = [
            {x: 10, y: 10},
            {x: 9, y: 10},
            {x: 8, y: 10}
        ];
        direction = 'right';
        nextDirection = 'right';
        score = 0;
        scoreElement.textContent = score;
        isGameOver = false;
        generateFood();
    }

    if (isPaused) {
        isPaused = false;
    }

    // 启动游戏循环
    gameLoop = setInterval(update, 100);
}

// 暂停游戏
function pauseGame() {
    if (isGameOver) return;

    isPaused = !isPaused;

    if (isPaused) {
        clearInterval(gameLoop);
    } else {
        gameLoop = setInterval(update, 100);
    }
}

// 键盘控制
document.addEventListener('keydown', (e) => {
    switch (e.key) {
        case 'ArrowUp':
            if (direction !== 'down') {
                nextDirection = 'up';
            }
            break;
        case 'ArrowDown':
            if (direction !== 'up') {
                nextDirection = 'down';
            }
            break;
        case 'ArrowLeft':
            if (direction !== 'right') {
                nextDirection = 'left';
            }
            break;
        case 'ArrowRight':
            if (direction !== 'left') {
                nextDirection = 'right';
            }
            break;
        case ' ': // 空格键暂停/继续
            if (!isGameOver) {
                pauseGame();
            }
            break;
        case 'Enter': // 回车键开始游戏
            if (isGameOver) {
                startGame();
            }
            break;
    }
});

// 按钮事件监听
startBtn.addEventListener('click', startGame);
pauseBtn.addEventListener('click', pauseGame);

// 初始绘制
 draw();