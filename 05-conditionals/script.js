function checkNumber() {
    const input = document.getElementById("num").value;
    const result = document.getElementById("numResult");

    // 空欄のとき
    if (input === "") {
        result.textContent = "数値を入力してください";
        return;
    }

    const num = Number(input);

    // 数値の判定
    if (num < 0) {
        result.textContent = "負の数";
    } else if (num === 0) {
        result.textContent = "ゼロ";
    } else {
        result.textContent = "正の数";
    }
}

function checkDay() {
    const day = document.getElementById("day").value;
    const result = document.getElementById("dayResult");

    // 曜日の判定
    switch (day) {
        case "mon":
            result.textContent = "月曜日です";
            break;
        case "tue":
            result.textContent = "火曜日です";
            break;
        case "wed":
            result.textContent = "水曜日です";
            break;
        default:
            result.textContent = "不明な曜日です";
    }
}