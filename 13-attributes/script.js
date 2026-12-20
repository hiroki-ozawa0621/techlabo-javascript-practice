// メイン画像・キャプション・リンクを取得
const main = document.getElementById("main");
const caption = document.getElementById("caption");
const openLink = document.getElementById("open-link");

// すべてのサムネイルを取得
const thumbs = document.querySelectorAll(".thumb");

// サムネイルにクリックイベントを登録
thumbs.forEach((thumb) => {
    thumb.addEventListener("click", () => {

        // data属性の値を取得
        const src = thumb.dataset.src;
        const text = thumb.dataset.caption;

        // メイン画像を切り替える
        main.src = src;
        main.alt = text;

        // キャプションを切り替える
        caption.textContent = text;

        // すべてのサムネイルからactiveを外す
        thumbs.forEach((t) => {
            t.classList.remove("active");
        });

        // クリックしたサムネイルにactiveを付ける
        thumb.classList.add("active");

        // リンク先を選択した画像に変更
        openLink.setAttribute("href", src);

        // disabled用のclassを外してリンクを有効にする
        openLink.classList.remove("is-disabled");
    });
});