const btn = document.getElementById("btn");
const show = document.getElementById("show");

btn.addEventListener('click', function () {
    let array = ["大吉", "中吉", "吉", "凶", "大凶"];
    let n = Math.floor(Math.random() * 100);
    let word = [];

    if (n >= 90) {
        word.push(array[0]);
    }
    else if (n < 90 && n >= 60) {
        word.push(array[1]);
    }
    else if (n < 60 && n >= 40) {
        word.push(array[2]);
    }
    else if (n < 40 && n >= 10) {
        word.push(array[3]);
    }
    else {
        word.push(array[4]);
    }

    for(let i = 0; i < word.length; i++){
        show.textContent = word[i];
    }

})