// 結果を表示するリストを取得
const output = document.getElementById("output");

// 結果をコンソールとページのリストの両方に表示
function showResult(message) {
    console.log(message);

    const li = document.createElement("li");
    li.textContent = message;
    output.appendChild(li);
}

// (1) 配列から2番目の要素を取り出す
const colors = ["赤", "青", "緑"];

showResult(`2番目の色: ${colors[1]}`);


// (2) オブジェクトから趣味を取り出す
const person = {
    name: "花子",
    age: 20,
    hobby: "音楽"
};

showResult(`${person.name}さんの趣味: ${person.hobby}`);


// (3) オブジェクト配列を for...of で繰り返す
const users = [
    { name: "太郎", age: 25 },
    { name: "花子", age: 20 },
    { name: "次郎", age: 30 }
];

for (let user of users) {
    showResult(`${user.name}（${user.age}歳）`);
}


// (4) カートの合計金額を計算する
const cart = [
    { name: "本", price: 500 },
    { name: "ノート", price: 200 },
    { name: "鉛筆", price: 100 }
];

// 合計金額を計算する関数
const calcTotal = (items) => {
    let total = 0;

    for (const item of items) {
        total += item.price;
    }

    return total;
};

// 最初の合計金額を表示
showResult(`合計金額は ${calcTotal(cart)}円です。`);

// 商品を追加して配列の変化を確認する
cart.push({ name: "定規", price: 150 });

showResult(`商品の数: ${cart.length}個`);

// 追加後の合計金額を表示
showResult(`追加後の合計金額は ${calcTotal(cart)}円です。`);