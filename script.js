// Lấy các thành phần từ HTML
const card = document.getElementById('card');
const playButton = document.getElementById('playButton');
const gameContainer = document.getElementById('game-container');
const gameArea = document.getElementById('game-area');
const scoreDisplay = document.getElementById('score');
const winMessage = document.getElementById('win-message');

let score = 0;
const targetScore = 15; // Mục tiêu cần đạt
let gameInterval; // Đổi tên biến cho rõ ràng

// 1. Bắt đầu trò chơi
playButton.addEventListener('click', startGame);

function startGame() {
    // Ẩn thiệp, hiện game
    card.classList.add('hidden');
    gameContainer.classList.remove('hidden');

    // Reset điểm
    score = 0;
    scoreDisplay.innerText = score;

    // Bắt đầu tạo vật thể rơi (tim hoặc bom)
    // SỬA ĐỔI: Gọi hàm createFallingObject thay vì createHeart
    gameInterval = setInterval(createFallingObject, 800);
}

// 2. TẠO HÀM MỚI: Tạo ra vật thể rơi (Tim hoặc Bom)
function createFallingObject() {
    const element = document.createElement('div');
    element.classList.add('heart'); // Dùng chung class 'heart' để có hiệu ứng rơi

    // Quyết định ngẫu nhiên tạo tim hay bom
    // Math.random() trả về số từ 0 đến 1
    // Tỉ lệ: 70% là tim, 30% là bom
    if (Math.random() < 0.7) { 
        element.innerText = '❤️';
        element.dataset.type = 'heart'; // Đặt "loại" cho vật thể
    } else {
        element.innerText = '💣';
        element.dataset.type = 'bomb'; // Đặt "loại" là bom
    }

    // Đặt vị trí rơi ngẫu nhiên
    const gameAreaWidth = gameArea.clientWidth;
    element.style.left = Math.random() * (gameAreaWidth - 30) + 'px';

    // Thêm vật thể vào khu vực chơi
    gameArea.appendChild(element);

    // SỬA ĐỔI: Thêm sự kiện click để gọi hàm clickObject
    element.addEventListener('click', clickObject);

    // Tự động xóa vật thể sau 5 giây (khi nó rơi hết)
    setTimeout(() => {
        element.remove();
    }, 5000);
}

// 3. TẠO HÀM MỚI: Xử lý khi click vào vật thể
function clickObject(event) {
    // Lấy "loại" của vật thể đã được gán lúc tạo
    const type = event.target.dataset.type;

    if (type === 'heart') {
        // Nếu là tim, tăng điểm
        score++;
    } else if (type === 'bomb') {
        // Nếu là bom, trừ điểm
        score--;
        // Ngăn điểm bị âm
        if (score < 0) {
            score = 0;
        }
    }

    // Cập nhật điểm số lên màn hình
    scoreDisplay.innerText = score;

    // Xóa vật thể đã click
    event.target.remove();

    // Kiểm tra điều kiện chiến thắng
    if (score >= targetScore) {
        endGame();
    }
}

// 4. Kết thúc trò chơi và hiển thị lời nhắn cuối
function endGame() {
    // Dừng việc tạo vật thể mới
    clearInterval(gameInterval);

    // Xóa hết các vật thể còn lại trên màn hình
    gameArea.innerHTML = '';

    // Ẩn game, hiện lời nhắn chiến thắng
    gameContainer.classList.add('hidden');
    winMessage.classList.remove('hidden');
}