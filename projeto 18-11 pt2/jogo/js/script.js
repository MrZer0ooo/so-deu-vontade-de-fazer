const inputs = document.querySelector(".inputs");
const resetBtn = document.querySelector(".reset-btn");
const hint = document.querySelector(".hint span");
const guessLeft = document.querySelector(".guess-left span");
const typingInput = document.querySelector(".typing-input");
const wrongLetter = document.querySelector(".wrong-letter span");
const chancesLeft = document.querySelector (".chancesLeft span")
let word,
  maxGuesses,
  corrects = [],
  incorrects = [];
  askCorrects = 0;

function randomWord() {
  let ranObj = wordList[Math.floor(Math.random() * wordList.length)];
  word = ranObj.word;
  maxGuesses = 8;
  corrects = [];
  incorrects = [];
  //   console.log(word);

  hint.innerText = ranObj.hint;
  guessLeft.innerText = maxGuesses;
  wrongLetter.innerText = incorrects;
 

  let html = "";
  for (let i = 0; i < word.length; i++) {
    html += `<input type="text" disabled>`;
  }
  inputs.innerHTML = html;
}
randomWord();

function initGame(e) {
  let key = e.target.value;
  if (
    key.match(/^[A-Za-z]+$/) &&
    !incorrects.includes(` ${key}`) &&
    !corrects.includes(key)
  ) {
    // console.log(key);
    if (word.includes(key)) {
      for (let i = 0; i < word.length; i++) {
        if (word[i] === key) {
          corrects.push(key);
          inputs.querySelectorAll("input")[i].value = key;
        }
      }
    } else {
      maxGuesses--;
      incorrects.push(` ${key}`);
    }
    guessLeft.innerText = maxGuesses;
    wrongLetter.innerText = incorrects;
  }
  typingInput.value = "";

if (corrects.length === word.length){
  askCorrects ++;
  alert('Parabens, descubra mais palavras para ganhar o jogo');
} if (askCorrects === 3) {
      alert(`Parabéns, para continuar sua jornada, essas são suas próximas letras: {I, I}`);}

 chancesLeft.innerText = askCorrects;

  setTimeout(() => {
    if (askCorrects === 3) {
      randomWord();
    } else if (maxGuesses < 1) {
      alert("NUM CREIO, NEGOCIO FACIL DESSE, TENTA MAIS UMA VEZ VAI.");
      for (let i = 0; i < word.length; i++) {
        inputs.querySelectorAll("input")[i].value = word[i];
      }
    }
  }, 100);
}

resetBtn.addEventListener("click", randomWord);
typingInput.addEventListener("input", initGame);
inputs.addEventListener("click", () => typingInput.focus());
document.addEventListener("keydown", () => typingInput.focus());
