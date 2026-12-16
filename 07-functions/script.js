// 2倍にする関数
function double(num) {
    return num * 2;
}

// 計算するボタンの処理
function showDouble() {
    const num = Number(document.getElementById("number").value);
    const result = double(num);

    document.getElementById("doubleResult").textContent =
        "計算結果：" + result;
}


// 自己紹介の関数
function introduce(name, age) {
    return "私は" + name + "です。" + age + "歳です。";
}

// 自己紹介するボタンの処理
const showIntroduction = () => {
    const name = document.getElementById("name").value;
    const age = Number(document.getElementById("age").value);
    const message = introduce(name, age);

    document.getElementById("introduceResult").textContent = message;
};


// スコープの確認
function testScope() {
    let localMessage = "ローカル変数です";
}

// 確認するボタンの処理
function checkScope() {
    testScope();
    try {
        console.log(localMessage);
    } catch (e) {
        document.getElementById("scopeResult").textContent =
            e.message + "：関数の中で宣言した変数は外から使えない";
    }
}