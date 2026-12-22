const header = document.getElementById("header");
const hamburger = document.getElementById("hamburger");
const navLinks = document.querySelectorAll(".nav-link");

const modal = document.getElementById("modal");
const modalOpen = document.getElementById("modal-open");
const modalClose = document.getElementById("modal-close");
const modalOverlay = document.getElementById("modal-overlay");


// ハンバーガーメニューを開閉する
function toggleMenu() {
    header.classList.toggle("is-open");

    // 開閉状態に合わせて aria-expanded を変更
    const isOpen = header.classList.contains("is-open");

    hamburger.setAttribute("aria-expanded", isOpen);
}


// ハンバーガーメニューを閉じる
function closeMenu() {
    header.classList.remove("is-open");
    hamburger.setAttribute("aria-expanded", "false");
}


// ハンバーガーボタンをクリックしたとき
hamburger.addEventListener("click", toggleMenu);


// メニュー内のリンクをクリックしたとき
navLinks.forEach((link) => {
    link.addEventListener("click", closeMenu);
});


// モーダルを開く
function openModal() {
    modal.classList.add("is-open");
    document.body.classList.add("is-modal-open");
}


// モーダルを閉じる
function closeModal() {
    modal.classList.remove("is-open");
    document.body.classList.remove("is-modal-open");
}


// ご予約・お問い合わせボタンをクリックしたとき
modalOpen.addEventListener("click", openModal);


// 閉じるボタンをクリックしたとき
modalClose.addEventListener("click", closeModal);


// 背景の暗い部分をクリックしたとき
modalOverlay.addEventListener("click", closeModal);


// Esc キーを押したとき
document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        closeMenu();
        closeModal();
    }
});