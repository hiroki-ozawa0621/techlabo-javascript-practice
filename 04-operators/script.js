const x = 8;
const y = 3;

function show(text) {
    const li = document.createElement("li");
    li.textContent = text;
    document.getElementById("output").appendChild(li);
    console.log(text);
}

// 算術演算子
show("和: " + (x + y));
show("差: " + (x - y));
show("積: " + (x * y));
show("商: " + (x / y));
show("余り: " + (x % y));

// 比較演算子
show("x は y より大きい？ " + (x > y));

// 論理演算子
show("x は 5 より大きく、y は 5 より小さい？ " + (x > 5 && y < 5));