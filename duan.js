/* ================= DỮ LIỆU CÂU HỎI ================= */
const questions = [
    { question: "Thủ đô của Việt Nam là gì?",
        a: "Hà Nội",
        b: "TP. Hồ Chí Minh",
        c: "Đà Nẵng", d: "Huế",
        correct: "a" },
    { question: "Quốc gia nào có diện tích lớn nhất thế giới?",
        a: "Mỹ",
        b: "Trung Quốc",
        c: "Nga", d: "Canada",
        correct: "c" },
    { question: "Ai là người sáng lập Facebook?",
        a: "Elon Musk",
        b: "Mark Zuckerberg",
        c: "Bill Gates",
        d: "Larry Page",
        correct: "b" },
    { question: "Kim loại nào nhẹ nhất thế giới?",
        a: "Sắt",
        b: "Nhôm",
        c: "Liti",
        d: "Đồng",
        correct: "c" },
    { question: "Trái Đất quay quanh cái gì?",
        a: "Mặt Trăng",
        b: "Sao Hỏa",
        c: "Mặt Trời",
        d: "Chính nó",
        correct: "c" },
    { question: "Động vật nào lớn nhất thế giới?",
        a: "Voi châu Phi",
        b: "Cá voi xanh",
        c: "Hà mã",
        d: "Khủng long bạo chúa",
        correct: "b" },
    { question: "Quốc gia nào tổ chức World Cup 2022?",
        a: "Nga",
        b: "Qatar",
        c: "Brazil",
        d: "Pháp",
        correct: "b" },
    { question: "HTML dùng để làm gì?",
        a: "Trang trí",
        b: "Lưu dữ liệu",
        c: "Tạo cấu trúc web",
        d: "Chạy chương trình",
        correct: "c" },
    { question: "Tác giả Truyện Kiều?",
        a: "Nguyễn Khuyến",
        b: "Ngô Tất Tố",
        c: "Nam Cao",
        d: "Nguyễn Du",
        correct: "d" },
    { question: "Nước đông dân nhất thế giới (2023)?",
        a: "Ấn Độ",
        b: "Trung Quốc",
        c: "Mỹ",
        d: "Indonesia",
        correct: "a" },
    { question: "Thuyết Tương đối rộng (General Relativity) của Einstein được công bố chính thức vào năm nào?",
        a: "1905",
        b: "1915",
        c: "1925",
        d: "1935",
        correct: "b" },
    { question: "Mặt trời chủ yếu được cấu tạo từ hai nguyên tố nào?",
        a: "Oxy và Carbon",
        b: "Heli và Oxy",
        c: "Hydrogen và Nitrogen",
        d: "Hydrogen và Heli",
        correct: "d" },
    { question: "Trong 'Thần khúc' (The Divine Comedy) của Dante Alighieri, Virgil dẫn dắt Dante qua địa điểm nào trước tiên?",
        a: "Thiên đàng (Paradiso)",
        b: "Luyện ngục (Purgatorio)",
        c: "Địa ngục (Inferno)",
        d: "Vườn Địa đàng (Garden of Eden)",
        correct: "c" },
    { question: "Tòa án Công lý Quốc tế (ICJ) đặt trụ sở tại thành phố nào?",
        a: "New York, Mỹ",
        b: "Geneva, Thụy Sĩ",
        c: "The Hague, Hà Lan",
        d: "Vienna, Áo",
        correct: "c" },
    { question: "Đơn vị đo lường nào được dùng để xác định độ sáng của một ngôi sao trong thiên văn học?",
        a: "Parsec",
        b: "Candela",
        c: "Jansky",
        d: "Magnitudo (Độ sáng biểu kiến)",
        correct: "d" }
];

const moneyLevel = [
    "200.000đ", "400.000đ", "600.000đ", "1.000.000đ", "2.000.000đ", // Mốc 1-5
    "3.000.000đ", "6.000.000đ", "10.000.000đ", "14.000.000đ", "22.000.000đ", // Mốc 6-10
    "30.000.000đ", "40.000.000đ", "60.000.000đ", "85.000.000đ", "100.000.000đ" // Mốc 11-15
];

// Chỉ số mảng của câu an toàn: câu 5 (index 4) và câu 10 (index 9)
const safeLevels = [4, 9];

/* ================= KHAI BÁO BIẾN & DOM ================= */
// Lấy các thẻ HTML bằng ID để thao tác
const questionText = document.getElementById("question");
const btnA = document.getElementById("btnA");
const btnB = document.getElementById("btnB");
const btnC = document.getElementById("btnC");
const btnD = document.getElementById("btnD");

const btn5050 = document.getElementById("help5050");
const btnAudienceHelp = document.getElementById("helpAudience");
const btnCallhelp = document.getElementById("helpCall");

const audienceBox = document.getElementById("audienceBox");
const callBox = document.getElementById("callBox");
const moneyLadderList = document.getElementById("moneyLadder");
const finalResultBox = document.getElementById("finalResult");
const resultText = document.getElementById("resultText");
const timerBox = document.getElementById("timerBox");

// Biến trạng thái game
let currentQuestion = 0; // Câu hỏi hiện tại (bắt đầu từ 0)
let allowClick = true;   // Cho phép click hay không (chặn khi hết giờ hoặc đã chọn)
let used5050 = false;    // Đã dùng trợ giúp 50:50 chưa?
let usedAudience = false;
let usedCall = false;
let countdownTimer;      // Biến chứa đồng hồ đếm ngược
const TIME_LIMIT = 30;   // Thời gian mỗi câu

/* ================= HÀM XỬ LÝ GAME ================= */

// 1. Tạo bảng tiền thưởng (Chạy 1 lần đầu game)
function createMoneyLadder() {
    moneyLadderList.innerHTML = ""; // Xóa nội dung cũ
    // Duyệt ngược từ câu 15 về câu 1
    for (let i = moneyLevel.length - 1; i >= 0; i--) {
        const li = document.createElement("li");
        li.innerText = `Câu ${i + 1}: ${moneyLevel[i]}`;
        li.setAttribute("data-index", i); // Lưu chỉ số câu hỏi vào thẻ li
        moneyLadderList.appendChild(li);
    }
}

// 2. Cập nhật màu sắc bảng tiền khi qua câu mới
function updateMoneyLadder() {
    const listItems = moneyLadderList.querySelectorAll("li");
    listItems.forEach(li => {
        const index = parseInt(li.getAttribute("data-index"));
        li.classList.remove('current', 'passed'); // Reset class cũ

        if (index === currentQuestion) {
            li.classList.add('current'); // Câu đang chơi -> Màu vàng
        } else if (index < currentQuestion) {
            li.classList.add('passed'); // Câu đã qua -> Màu xanh
        }
    });
}

// 3. Tải câu hỏi ra màn hình
function loadQuestion() {
    // Kiểm tra nếu hết câu hỏi (Chiến thắng)
    if (currentQuestion >= questions.length) {
        winGame();
        return;
    }

    // Reset giao diện nút bấm về ban đầu (bao gồm ẩn hộp kết quả)
    resetUI();

    // Lấy nội dung câu hỏi
    let q = questions[currentQuestion];
    questionText.innerText = `Câu ${currentQuestion + 1}: ${q.question}`;
    btnA.innerText = "A. " + q.a;
    btnB.innerText = "B. " + q.b;
    btnC.innerText = "C. " + q.c;
    btnD.innerText = "D. " + q.d;

    // Cập nhật cây tiền
    updateMoneyLadder();

    // Cho phép click và BẮT ĐẦU ĐẾM NGƯỢC LẠI
    allowClick = true;
    startTimer();
}

// Hàm phụ: Reset giao diện nút bấm
function resetUI() {
    ["A", "B", "C", "D"].forEach(id => {
        let btn = document.getElementById("btn" + id);
        btn.disabled = false;
        btn.style.opacity = 1;
        btn.style.background = "#004488"; // Màu xanh mặc định
        btn.style.color = "white";
    });
    audienceBox.style.display = 'none';
    callBox.style.display = 'none';
    finalResultBox.style.display = 'none'; // Đảm bảo hộp kết quả bị ẩn

    // Cập nhật trạng thái nút trợ giúp (mờ đi nếu đã dùng)
    btn5050.disabled = used5050;
    btnAudienceHelp.disabled = usedAudience;
    btnCallhelp.disabled = usedCall;

    btn5050.style.opacity = used5050 ? 0.5 : 1;
    btnAudienceHelp.style.opacity = usedAudience ? 0.5 : 1;
    btnCallhelp.style.opacity = usedCall ? 0.5 : 1;
}

/* ================= HÀM XỬ LÝ TRẢ LỜI (ĐÃ SỬA LỖI SO SÁNH) ================= */

function checkAnswer(ans) {
    if (!allowClick) return;

    stopTimer();
    allowClick = false;

    // Đáp án đúng (ở dạng chữ thường)
    let correct = questions[currentQuestion].correct.trim().toLowerCase();
    // Đáp án đúng (ở dạng chữ hoa: A, B, C, D)
    let correctKey = correct.toUpperCase();

    let btnSelected = document.getElementById("btn" + ans.toUpperCase());
    let btnCorrect = document.getElementById("btn" + correctKey);

    // Bước 1: Hiện màu vàng (Đang kiểm tra)
    btnSelected.style.background = "#ffcc00";
    btnSelected.style.color = "#001f3f";

    // Bước 2: Sau 1.5s thì hiện Kết quả
    setTimeout(() => {
        if (ans === correct) { // <-- Sửa lỗi: So sánh chữ thường với chữ thường
            // --- ĐÚNG ---
            btnSelected.style.background = "green";
            btnSelected.style.color = "white";

            // Chuyển câu sau 1.5s
            setTimeout(() => {
                currentQuestion++;
                saveGame();
                loadQuestion(); // Tải câu hỏi tiếp theo và reset đồng hồ
            }, 1500);
        } else {
            // --- SAI ---
            btnSelected.style.background = "red";
            btnSelected.style.color = "white";
            btnCorrect.style.background = "green"; // Hiện đáp án đúng
            btnCorrect.style.color = "white";

            // Kết thúc game sau 2s
            setTimeout(() => {
                let money = getWinnings();
                gameOver(`Rất tiếc! Đáp án đúng là ${correctKey}.`, money);
            }, 2000);
        }
    }, 1500);
}

/* ================= HÀM XỬ LÝ THỜI GIAN (ĐÃ SỬA LỖI RESET) ================= */

function startTimer() {
    stopTimer(); // Xóa bộ đếm cũ

    let timeLeft = TIME_LIMIT; // <--- Dùng biến TIME_LIMIT (30s)
    timerBox.innerText = timeLeft;
    timerBox.style.background = "#222";

    countdownTimer = setInterval(() => {
        timeLeft--;
        timerBox.innerText = timeLeft;

        if (timeLeft <= 5) {
            timerBox.style.background = "red";
        }

        if (timeLeft <= 0) {
            stopTimer();
            allowClick = false;
            let money = getWinnings();
            gameOver("HẾT GIỜ!", money);
        }
    }, 1000);
}

function stopTimer() {
    clearInterval(countdownTimer);
}

/* ================= CÁC HÀM TRỢ GIÚP (Không thay đổi) ================= */

// Nút 50:50
btn5050.onclick = function() {
    if (used5050 || !allowClick) return;
    used5050 = true;
    this.disabled = true;

    let correct = questions[currentQuestion].correct;
    let wrongAnswers = ["a", "b", "c", "d"].filter(x => x !== correct);

    wrongAnswers.sort(() => Math.random() - 0.5);

    document.getElementById("btn" + wrongAnswers[0].toUpperCase()).style.opacity = 0;
    document.getElementById("btn" + wrongAnswers[0].toUpperCase()).disabled = true;

    document.getElementById("btn" + wrongAnswers[1].toUpperCase()).style.opacity = 0;
    document.getElementById("btn" + wrongAnswers[1].toUpperCase()).disabled = true;
}

// Nút Hỏi Khán Giả
function useAudienceHelp() {
    if (usedAudience || !allowClick) return;
    usedAudience = true;
    btnAudienceHelp.disabled = true;

    let correct = questions[currentQuestion].correct.toUpperCase();
    audienceBox.innerText = ` Khảo sát khán giả: 75% chọn ${correct}, các đáp án còn lại rải rác.`;
    audienceBox.style.display = 'block';
    callBox.style.display = 'none';
}

// Nút Gọi Điện Thoại
function useCallHelp() {
    if (usedCall || !allowClick) return;
    usedCall = true;
    btnCallhelp.disabled = true;

    let correct = questions[currentQuestion].correct.toUpperCase();
    callBox.innerText = ` Người thân: "Alo, mình nghĩ chắc chắn là ${correct} cậu nhé!"`;
    callBox.style.display = 'block';
    audienceBox.style.display = 'none';
}

/* ================= HÀM HỆ THỐNG (ĐÃ SỬA LỖI LOGIC VÀ LOCAL STORAGE) ================= */

// Tính tiền thưởng mang về (theo mốc an toàn)
function getWinnings() {
    let answeredCorrectly = currentQuestion;

    // Mốc an toàn 2: Đã qua câu 10 (index 9)
    if (answeredCorrectly > safeLevels[1]) {
        return moneyLevel[safeLevels[1]]; // Nhận 22.000.000đ (index 9)
    }
    // Mốc an toàn 1: Đã qua câu 5 (index 4)
    else if (answeredCorrectly > safeLevels[0]) {
        return moneyLevel[safeLevels[0]]; // Nhận 2.000.000đ (index 4)
    }
    // Dưới mốc an toàn 1
    else {
        return "0đ";
    }
}

function gameOver(message, money) {
    if(finalResultBox) {
        resultText.innerText = `${message} Bạn ra về với tiền thưởng: ${money}`;
        finalResultBox.style.display = "block";
    }
    localStorage.removeItem('altp_save');
}

function winGame() {
    stopTimer();
    resultText.innerText = `XUẤT SẮC! Bạn là TRIỆU PHÚ với ${moneyLevel[14]}!`;
    finalResultBox.style.display = "block";
    localStorage.removeItem('altp_save');
}

function resetGame(newGame = false) {
    if (newGame) {
        currentQuestion = 0;
        used5050 = false;
        usedAudience = false;
        usedCall = false;
        localStorage.removeItem('altp_save');
    }
    loadQuestion();
    createMoneyLadder();
}

// Lưu game vào trình duyệt (ĐÃ SỬA LỖI CHÍNH TẢ BIẾN)
function saveGame() {
    let gameState = {
        q: currentQuestion,
        u50: used5050, // Đã sửa
        uAu: usedAudience,
        uCall: usedCall
    };
    localStorage.setItem('altp_save', JSON.stringify(gameState));
}

// Tải game từ trình duyệt (ĐÃ SỬA LỖI CHÍNH TẢ BIẾN)
function loadGame() {
    let saved = localStorage.getItem('altp_save');
    if (saved) {
        let s = JSON.parse(saved);
        currentQuestion = s.q;
        used5050 = s.u50; // Đã sửa
        usedAudience = s.uAu;
        usedCall = s.uCall;

        // Cập nhật giao diện trợ giúp đã dùng
        resetUI();
    }
}

// CHẠY KHI TRANG WEB TẢI XONG (ĐÃ SẮP XẾP LẠI THỨ TỰ TẢ)
document.addEventListener("DOMContentLoaded", () => {
    createMoneyLadder();
    loadGame();
    loadQuestion();
});