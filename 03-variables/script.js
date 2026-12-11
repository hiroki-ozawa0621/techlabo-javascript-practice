function introduce() {
    const name = "太郎";
    const age = 19;
    const isStudent = true;

    let message = "私は " + name + "、年齢は " + age + " 歳です。";

    const nextAge = age + 1;
    message = message + " 来年は " + nextAge + " 歳になります。";

    if (isStudent) {
        message = message + " 学生です。";
    }

    document.getElementById("output").textContent = message;
}