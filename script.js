const introBtn = document.getElementById('intro-btn');
const secondBtn = document.getElementById('second-btn');

const introScreen = document.getElementById('intro-screen');
const secondScreen = document.getElementById('second-screen');

const mainContent = document.getElementById('main-content');
const mainContent2 = document.getElementById('main-content-2');

const envelope = document.querySelector('.envelope-wrapper');
const heartButton = document.querySelector('.heart');

let heartClicked = false;


introBtn.addEventListener('click', () => {
    introScreen.style.display = 'none';
    secondScreen.style.display = 'flex';
});


secondBtn.addEventListener('click', () => {
    secondScreen.style.display = 'none';
    mainContent.style.display = 'flex';
    mainContent2.style.display = 'flex';
});


heartButton.addEventListener('click', () => {
    heartClicked = true;
    heartButton.style.transform = 'rotate(90deg)';
});


envelope.addEventListener('click', () => {
    if (heartClicked) {
        envelope.classList.toggle('flap');
    }
});


