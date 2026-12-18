// 商品リスト
const products = [
    { name: "りんご", price: 300, category: "食品" },
    { name: "みかん", price: 250, category: "食品" },
    { name: "ペン", price: 150, category: "文房具" },
    { name: "ノート", price: 200, category: "文房具" },
    { name: "バッグ", price: 1200, category: "日用品" },
    { name: "タオル", price: 500, category: "日用品" }
];

// HTML要素を取得
const ul = document.getElementById("list");
const message = document.getElementById("message");
const search = document.getElementById("search");

// 商品リストを表示
const render = (list) => {
    ul.innerHTML = list.map(p =>
        `<li>${p.name} / <span class="price">${p.price}円</span> / ${p.category}</li>`
    ).join("");

    if (list.length === 0) {
        message.textContent = "見つかりません";
    } else {
        message.textContent = "";
    }
};

// すべて表示
document.getElementById("btn-all").addEventListener("click", () => {
    search.value = "";
    render(products);
});

// 500円以下だけ表示
document.getElementById("btn-cheap").addEventListener("click", () => {
    render(products.filter(p => p.price <= 500));
});

// 安い順に表示
document.getElementById("btn-sort").addEventListener("click", () => {
    render([...products].sort((a, b) => a.price - b.price));
});

// 商品名で検索
document.getElementById("btn-search").addEventListener("click", () => {
    const found = products.find(p => p.name.includes(search.value.trim()));

    if (!found) {
        render([]);
        return;
    }

    render([found]);
});

// 最初にすべての商品を表示
render(products);