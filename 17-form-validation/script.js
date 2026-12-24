let registerForm = document.getElementById("registerForm");
let uName = document.getElementById("uName");
let uEmail = document.getElementById("uEmail");
let uPassword = document.getElementById("uPassword");
let msg = document.getElementById("msg");

// メールアドレスの正規表現チェック
let mailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

registerForm.addEventListener("submit", function(event) {

    // フォームの送信を止める
    event.preventDefault();

    if (uName.value === "") {
        showError("名前を入力してください");
    } else if (!mailPattern.test(uEmail.value)) {
        showError("メールアドレスが無効です");
    } else if (uPassword.value.length < 6) {
        showError("パスワードは6文字以上必要です");
    } else {
        msg.style.color = "green";
        msg.textContent = "こんにちは " + uName.value + " さん、登録が完了しました";
    }
});

// エラーメッセージを表示
function showError(message) {
    msg.style.color = "red";
    msg.textContent = message;
}