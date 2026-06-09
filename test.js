const images = [
    'dice1.png',
    'dice2.png',
    'dice3.png',
    'dice4.png',
    'dice5.png',
    'dice6.png'
];

window.onload = function() {

    const randomIndex1 = Math.floor(Math.random() * images.length);
    const randomIndex2 = Math.floor(Math.random() * images.length);

    document.getElementById('dice1').src = images[randomIndex1];
    document.getElementById('dice2').src = images[randomIndex2];

    document.getElementById('diceContainer').style.display = 'flex';

    const player1 = randomIndex1 + 1;
    const player2 = randomIndex2 + 1;

    const result = document.getElementById('result');

    if (player1 > player2) {
        result.innerHTML = ' Player 1 Wins!';
    } else if (player2 > player1) {
        result.innerHTML = ' Player 2 Wins!';
    } else {
        result.innerHTML = "It's a Draw!";
    }

};