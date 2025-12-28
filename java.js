const noBtn = document.getElementById('l');
const yesBtn = document.getElementById('a');

let clickCount = 0;
let moveInterval = null;

function moveButton() {
    const maxX = window.innerWidth - noBtn.offsetWidth;
    const maxY = window.innerHeight - noBtn.offsetHeight;

    const x = Math.floor(Math.random() * maxX);
    const y = Math.floor(Math.random() * maxY);

    noBtn.style.left = x + 'px';
    noBtn.style.top = y + 'px';
}


noBtn.addEventListener('click', function() {
    clickCount++;

    if (clickCount < 2) {
        alert(`ยังไม่เป็นหรออ 😆 ${2 - clickCount} ครั้ง`);
        moveButton();
    } else if (clickCount < 3) {
        alert(`เป็นเถอะะะ ${3 - clickCount} ครั้ง`);
        moveButton();
    } else {
        noBtn.innerText = 'เป็นค่าาาา ❤️';
        noBtn.style.backgroundColor = '#ff4d6d';
        noBtn.style.color = 'white';
        alert('อืมมมม ❤️');
    }
});



yesBtn.addEventListener('click', function() {
    alert('เป็นแล้วนะะ ❤️');
});