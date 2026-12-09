function calculate(operation) {

    // 入力欄の値を取得して数値に変換
    const number1 = parseFloat(document.getElementById("number1").value);
    const number2 = parseFloat(document.getElementById("number2").value);

    // 結果を表示する要素を取得
    const result = document.getElementById("result");

    // 入力が空、または数値に変換できない場合
    if (
        document.getElementById("number1").value.trim() === "" ||
        document.getElementById("number2").value.trim() === "" ||
        Number.isNaN(number1) ||
        Number.isNaN(number2)
    ) {
        result.textContent = "エラー: 両方の数値を入力してください";
        result.className = "error";
        return;
    }

    // 計算結果と演算記号を格納する変数
    let answer;
    let symbol;

    // 引数に応じて計算方法を切り替える
    switch (operation) {

        case "add":
            answer = number1 + number2;
            symbol = "+";
            break;

        case "subtract":
            answer = number1 - number2;
            symbol = "-";
            break;

        case "multiply":
            answer = number1 * number2;
            symbol = "×";
            break;

        case "divide":

            // 0で割る場合のエラー処理
            if (number2 === 0) {
                result.textContent = "エラー: 0で割ることはできません";
                result.className = "error";
                return;
            }

            answer = number1 / number2;
            symbol = "÷";
            break;
    }

    // 計算結果を表示
    result.textContent = `${number1} ${symbol} ${number2} = ${answer}`;

    // 正常な結果は緑色で表示
    result.className = "success";
}
