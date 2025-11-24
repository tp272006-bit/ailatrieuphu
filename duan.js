const questions = [
    {
        question: "Thủ đô của Việt Nam là gì?",
        a: "Hà Nội",
        b: "TP. Hồ Chí Minh",
        c: "Đà Nẵng",
        d: "Huế",
        correct : "a"
    },
    {
        question: "Quốc gia nào có diện tích lớn nhất thế giới?",
        a: "Mỹ ",
        b: "Trung Quốc",
        c: "Nga",
        d: "Canada",
        correct : "c"
    },
    {
        question: "Ai là người sáng lập Facebook?",
        a: "Elon Musk",
        b: "Mark Zuckerberg",
        c: "Bill gates",
        d: "larry Page",
        correct : "b ",
    },
    {
        question: "Kim loại nào nhẹ nhất thế giới?",
        a: "Sắt ",
        b: "Nhôm",
        c: "Liti",
        d:"Đồng",
        correct : "c",
    },
    {
        question: "Trái Đất quay quanh cái gì?",
        a: "Mặt Trăng",
        b: "Sao Hỏa",
        c: "Mặt Trời",
        d: "Chính nó",
        correct: "c"
    },
    {
        question: "Động vật nào lớn nhất thế giới?",
        a: "Voi châu Phi",
        b: "Cá voi xanh",
        c: "Hà mã",
        d: "Khủng long bạo chúa",
        correct: "b"
    },
    {
        question: "Quốc gia nào tổ chức World Cup 2022?",
        a: "Nga",
        b: "Qatar",
        c: "Brazil",
        d: "Pháp",
        correct: "b"
    },
    {
        question: "Trong Tin học, HTML dùng để làm gì?",
        a: "Trang trí trang web",
        b: "Lưu trữ dữ liệu",
        c: "Tạo cấu trúc trang web",
        d: "Chạy chương trình",
        correct: "c"
    },
    {
        question: "Tác giả của truyện Kiều là ai?",
        a: "Nguyễn Khuyến",
        b: "Ngô Tất Tố",
        c: "Nam Cao",
        d: "Nguyễn Du",
        correct: "d"
    },
    {
        question: "Nước nào có dân số đông nhất thế giới?",
        a: "Ấn Độ",
        b: "Trung Quốc",
        c: "Mỹ",
        d: "Indonesia",
        correct: "a"
    }
];

const moneyLevel = [
    "200.000đ","400.000đ","600.000đ","1.000.000đ","2.000.000đ",
    "3.000.000đ","6.000.000đ","10.000.000đ","14.000.000đ","22.000.000đ",
    "30.000.000đ","40.000.000đ","60.000.000","85.000.000đ","100.000.000đ"
];
// lấy thẻ HTML
const questionText = document.getElementById("question");
const  btnA = document.getElementById("btnA");
const btnB = document.getElementById("btnB");
const btnC = document.getElementById("btnC");
const btnD = document.getElementById("btnD");
const moneyDisplay = document.getElementById("money");  // hiển thị tiền hiện tại

const btn5050 = document.getElementById("help5050");
const btnAudienceHelp = document.getElementById("audienceBox");
const btnCallhelp = document.getElementById("helpcall");

const audienceBox = document.getElementById("audienceBox");
const callBox = document.getElementById("callBox");

let currentQuestion = 0;
let allowClick = true;
let used5050 = false;
let usedAudience = false;
let usedCall = false;

function loadQuestion() {
   // Reset trạng thái hiển thị của nút đáp án
    ["A", "B", "C", "D"].forEach(id => {
        let btn = document.getElementById("btn" + id);
        btn.disabled = false;   // bật lại để bấm được
        btn.style.opacity = 1;  // hiện rõ lại
        btn.style.background = "004488"  // màu nền ban đầu
        btn.style.color = "white"
    })
    // Hiển thị số tiền hiện tại
    if (currentQuestion === 0) {
        moneyDisplay.innerText = "0đ";
    } else {
        // Hiển thị tiền thưởng của câu hỏi đã vuợt qua
        moneyDisplay.innerText = moneyLevel[currentQuestion - 1] + " (Mục tiêu: " + moneyLevel[currentQuestion] + ")";
    }
    // Tải câu hỏi
    let q = questions[currentQuestion];
    questionText.innerText = q.question;
    btnA.innerText = "A. " + q.a;
    btnB.innerText = "B. " + q.b;
    btnC.innerText = "C. " + q.c;
    btnD.innerText = "D. " + q.d;
}

function checkAnswer(ans) {
    if (!allowClick) return; // Nếu chưa cho phép click - dừng
    allowClick = false;

    // SỬA LỖI Ở ĐÂY: Lấy đáp án đúng và dùng .trim() để loại bỏ khoảng trắng thừa
    let correct = questions[currentQuestion].correct.trim(); // <--- ĐÃ THÊM .trim()

    highlight(ans, "#ffcc00"); // Tô màu vàng tạm thời cho đáp án được chọn

    setTimeout(() => {
        if (ans === correct) { // So sánh đáp án đã được làm sạch
            highlight(ans, "green"); // Tô màu xanh khi trả lời đúng
            setTimeout(() => nextQuestion(), 1500) ; //1.5 giây chuyển câu
        } else {
            highlight(ans, "red"); // Tô màu đỏ khi sai
            highlight(correct, "green") // Tô màu xanh cho đáp án đúng
            setTimeout(() => {
                alert("Game over")
                resetGame()
            }, 2500)
        }
    } , 1000);
}
function highlight(a ,  color) {
    const btnId = "btn" + a.toString().trim().toUpperCase();
    let btn = document.getElementById(btnId);
    if (btn) { // Kiểm tra null tránh lỗi
        btn.style.background = color;
        btn.style.color = "white";
    }


}

function nextQuestion() {
    currentQuestion++;
    if (currentQuestion >= questions.length) { // Nếu hết câu
        alert("Bạn đã thắng 150trẹo")
        resetGame();
        return;

    }
    allowClick = true;
    loadQuestion();
}
function resetGame() {
    currentQuestion = 0; //Quay lại câu 1
    allowClick = true; // Cho phép click
    used5050 = false;  // reset trợ giúp 5050
    usedAudience = false; // reset hỏi khán giả
    usedCall = false; // reset gọi điện
    btn5050.disabled = false;
    btnAudienceHelp.disabled = false;
    btnCallhelp.disabled = false;
    btn5050.style.background = "#444444";
    btnAudienceHelp.style.background = "#444444";
    btnCallhelp.style.color = "#444444";

    audienceBox.style.display = "none";
    callBox.style.display = "none";
    loadQuestion()

}
btn5050.onclick = function() {
    if (used5050) return;  // Nếu đã dùng không cho dùng nữa
    used5050 = true;
    btn5050.disabled = true;
    btn5050.style.background = "#003366";  // Đổi màu khi đã dùng

    let correct = questions[currentQuestion].correct;
    let incorrectAnswers = ["a", "b", "c" , "d"].filter(x => x !== correct );

    // Chọn ngẫu nhiên 2 đáp án sai để loại bỏ
    let removeIndices = [];
    while (removeIndices.length < 2) {
        let index = Math.floor(Math.random() * incorrectAnswers.length);
        if (!removeIndices.includes(index)) {
            removeIndices.push(index);
        }
    }
    let remove1 = incorrectAnswers[removeIndices[0]]
    let remove2 = incorrectAnswers[removeIndices[1]];
    // Vô hiệu hóa và làm mờ 2 nút sai
    document.getElementById("btn" + remove1.toUpperCase()).disabled = true;
    document.getElementById("btn" + remove1.toUpperCase()).style.opacity = 0.3;
    document.getElementById("btn" + remove2.toUpperCase()).disabled = true;
    document.getElementById("btn" + remove2.toUpperCase()).style.opacity = 0.3;
};
btnAudienceHelp.onclick = function() {
    if (usedAudience) return;
    usedAudience = true;
    btnAudienceHelp.disabled = true;
    btnAudienceHelp.style.background = "#003366";

    let correct = questions[currentQuestion].correct;
    audienceBox.innerText = "Khán giả gợi ý chọn đáp án " + correct.toUpperCase();
    audienceBox.style.display = "block";
};
callBox.onclick = function() {
    if (usedCall) return;
    usedCall = true;
    btnCallhelp.disabled = true;
    btnCallhelp.style.background = "#003366";

    let correct = questions[currentQuestion].correct;
    callBox.innerText = "Bạn của bạn nghĩ đáp án là: " + correct.toUpperCase();
    callBox.style.display = "block";
}
document.addEventListener('DOMContentLoaded', (event) => {

    loadQuestion();
});
