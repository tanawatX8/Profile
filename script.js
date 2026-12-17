const button = document.getElementById('btn');
const message = document.getElementById('message');
let count = 0;

button.addEventListener('click', () => {
    count++;
    message.textContent = `คุณกดปุ่มไปแล้ว ${count} ครั้ง!`;
});
