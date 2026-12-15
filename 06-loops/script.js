// (1) for文：1〜10を表示
let text1 = "";

for (let i = 1; i <= 10; i++) {
    text1 += i + " ";
    console.log(i);
}

document.getElementById("result1").textContent = text1;


// (2) while文：10〜1を逆順に表示
let text2 = "";
let j = 10;

while (j >= 1) {
    text2 += j + " ";
    console.log(j);
    j--;
}

document.getElementById("result2").textContent = text2;


// (3) for文：1〜20の偶数だけを表示
let text3 = "";

for (let i = 1; i <= 20; i++) {
    if (i % 2 === 0) {
        text3 += i + " ";
        console.log(i);
    }
}

document.getElementById("result3").textContent = text3;


// (4) do...while文：5〜1をカウントダウン
let text4 = "1回は必ず実行される: ";

let i = 5;

do {
    text4 += i + " ";
    console.log(i);
    i--;
} while (i >= 1);

document.getElementById("result4").textContent = text4;