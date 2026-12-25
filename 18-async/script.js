const loadBtn = document.querySelector("#loadBtn");
const failCheck = document.querySelector("#failCheck");
const log = document.querySelector("#log");

// 指定した時間だけ待つ
function wait(ms) {
    return new Promise(resolve => {
        setTimeout(resolve, ms);
    });
}

// 2秒後にデータを返す
function loadData() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (failCheck.checked) {
                reject("サーバーエラー！");
            } else {
                resolve("Hello, Promise!");
            }
        }, 2000);
    });
}

// リストにメッセージを追加
function addLog(message, isError = false) {
    const li = document.createElement("li");
    li.textContent = message;

    if (isError) {
        li.style.color = "red";
    }

    log.appendChild(li);
}

// 読み込み処理
async function startLoading() {
    log.innerHTML = "";

    // ボタンを無効にする
    loadBtn.disabled = true;

    try {
        // 読み込み開始
        addLog("データ読み込み中...");

        // データを取得するまで待つ
        const result = await loadData();

        // 取得したデータを表示
        addLog(result);
        await wait(1000);
        // 読み込み完了
        addLog("読み込み完了！");

    } catch (error) {
        // エラーが発生した場合
        addLog("エラー：" + error, true);

    } finally {
        // 成功・失敗に関係なくボタンを有効にする
        loadBtn.disabled = false;
    }
}

// ボタンが押されたら実行
loadBtn.addEventListener("click", startLoading);