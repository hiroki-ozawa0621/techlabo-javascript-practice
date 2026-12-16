// ユーザー情報を持つオブジェクトの配列
const users = [
   {
        name: '山田 太郎',
        age: 20,
        skills: ['HTML', 'CSS']
    },
    {
        name: '鈴木 花子',
        age: 19,
        skills: ['Git']
    },
   
];

// スプレッド構文で配列をコピー
const newUsers = {
        name: "田中 一郎",
        age: 23,
        skills: ['JavaScript', 'React']
    };

const allUsers = [...users, newUsers];

// 自己紹介カードを作成するアロー関数
const createCard = ({ name, age, skills }) => {
    return `
        <div class="card">
            <h2>${name}</h2>
            <p>年齢：${age}歳</p>
            <p>スキル：${skills.join(", ")}</p>
        </div>
    `;
};

// カードをHTMLに表示
const container = document.getElementById('cards');
container.innerHTML = allUsers.map(createCard).join('');