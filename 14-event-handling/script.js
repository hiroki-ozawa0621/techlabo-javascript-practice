const text = document.getElementById("text");
const input = document.getElementById("inputText");
const keyResult = document.getElementById("keyResult");
const colorBtn = document.getElementById("colorBtn");

// (1) マウスを乗せたとき・離したとき
text.addEventListener("mouseover", () => {
    text.style.color = "blue";
});

text.addEventListener("mouseout", () => {
    text.style.color = "";
});

// (2) キーが押されたとき
input.addEventListener("keydown", (event) => {
    const message = "押されたキー: " + event.key;

    console.log(message);
    keyResult.textContent = message;
});

// (3) ボタンをクリックしたとき
let isRed = false;

colorBtn.addEventListener("click", function () {

    isRed = !isRed;

    if (isRed) {
        this.style.backgroundColor = "red";
        this.textContent = "元に戻す";
    } else {
        this.style.backgroundColor = "";
        this.textContent = "色を変える";
    }

});