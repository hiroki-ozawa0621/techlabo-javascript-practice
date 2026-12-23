// ===== ふわっと表示 =====

// 1 監視するセクションをすべて取得
const fadeElements = document.querySelectorAll(".fade-in");

// 2 IntersectionObserverで監視する仕組みを作る
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        // 3 セクションが画面内に入ったら
        if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");

            // 一度表示したら監視をやめる
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.2
});

// 4 セクションを1つずつ監視する
fadeElements.forEach((element) => {
    observer.observe(element);
});


// ===== ヘッダーとトップへ戻るボタン =====

// 1 要素を取得
const header = document.getElementById("header");
const toTop = document.getElementById("to-top");

// 2 スクロールイベント
window.addEventListener("scroll", () => {

    // 50pxを超えたらヘッダーに影を付ける
    header.classList.toggle("is-scrolled", window.scrollY > 50);

    // 300pxを超えたらトップへ戻るボタンを表示
    toTop.classList.toggle("is-visible", window.scrollY > 300);

});


// ===== トップへ戻る =====

toTop.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});