// 背景色と文字を変更する関数
function changeBackground() {

    // ページの背景色を水色に変更する
    document.body.style.backgroundColor = "lightblue";

    // idがmessageの段落を取得して文字を変更する
    document.getElementById("message").textContent = "背景が水色になりました！";

}