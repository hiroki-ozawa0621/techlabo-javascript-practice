const omikujiButton = document.getElementById("btn-omikuji");
const jankenButton = document.getElementById("btn-janken");
const resetButton = document.getElementById("btn-reset");
const result = document.getElementById("result");


// おみくじ
omikujiButton.addEventListener("click", function () {

    const list = ["大吉", "中吉", "小吉", "凶"];

    // ランダムに1つ選ぶ
    const fortune = list[Math.floor(Math.random() * list.length)];

    // 現在の日付を取得
    const d = new Date();
    const text = d.getFullYear() + "年" +
        (d.getMonth() + 1) + "月" +
        d.getDate() + "日";

    // 結果を表示
    result.textContent = text + "のおみくじ：" + fortune;
});


// じゃんけん
jankenButton.addEventListener("click", function () {

    const hands = ["グー", "チョキ", "パー"];

    const player = prompt("グー・チョキ・パーを入力してください。");

    // キャンセルまたは空欄の場合
    if (player === null || player.trim() === "") {
        alert("入力がありません。");
        return;
    }

    const playerHand = player.trim();

    const playerIndex = hands.indexOf(playerHand);

    // 正しい入力か確認
    if (playerIndex === -1) {
        alert("グー・チョキ・パーを入力してください。");
        return;
    }

    // コンピュータの手をランダムに決める
    const computerIndex = Math.floor(Math.random() * hands.length);
    const computerHand = hands[computerIndex];

    // 勝敗を判定
    const resultIndex = (playerIndex - computerIndex + 3) % 3;

    let message = "";

    if (resultIndex === 0) {
        message = "あいこです！";
    } else if (resultIndex === 2) {
        message = "あなたの勝ちです！";
    } else {
        message = "あなたの負けです！";
    }

    // 結果を表示
    const finalResult = "あなた：" + playerHand +
        " / コンピュータ：" + computerHand +
        " / " + message;

    alert(finalResult);
    result.textContent = finalResult;
});


// リセット
resetButton.addEventListener("click", function () {

    if (confirm("表示をリセットしますか？")) {
        result.textContent = "";
    }
});