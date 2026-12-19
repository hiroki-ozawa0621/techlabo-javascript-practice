// HTML要素を取得
const btn = document.getElementById("btn");
const result = document.getElementById("result");

const inputText = document.getElementById("inputText");
const preview = document.getElementById("preview");

const list = document.getElementById("list");
const addBtn = document.getElementById("addBtn");

const img = document.getElementById("img");

// 1. ボタンをクリックしたとき
btn.addEventListener("click", function () {
    result.textContent = "Hello JavaScript!";
});

// 2. テキストを入力したとき
inputText.addEventListener("input", function () {
    preview.textContent = inputText.value;
});

// 3. ボタンをクリックしてリストに追加
addBtn.addEventListener("click", function () {
    const li = document.createElement("li");
    li.textContent = "追加アイテム " + (list.children.length + 1);
    list.appendChild(li);
});

// 4. 画像にマウスを乗せたとき
img.addEventListener("mouseover", function () {
    img.style.width = "200px";
});

// 画像からマウスを外したとき
img.addEventListener("mouseout", function () {
    img.style.width = "100px";
});