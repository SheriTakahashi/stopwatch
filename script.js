// 時間の表示
const stopwatch = document.querySelector(".stopwatch");
// 切り替えボタン
const changeBtn = document.querySelector(".change");
// リセットボタン
const resetBtn = document.querySelector(".reset");

// 開始時間
let startTime;
// 経過時間
let elapsedTime = 0;
// タイマー
let intervalTimer;

function start() {
  intervalTimer = setInterval(() => {
    elapsedTime = Date.now() - startTime;
    //ミリ秒から分を計算
    let minutes = Math.floor((elapsedTime / 1000 / 60) % 60);
    //ミリ秒から秒を計算
    let seconds = Math.floor((elapsedTime / 1000) % 60);
    //ミリ秒のミリ秒の2桁を表示
    let milliseconds = Math.floor((elapsedTime % 1000) / 10);

    // pad()関数を使って1桁の数字を0埋めする
    let displayMinutes = pad(minutes);
    let displaySeconds = pad(seconds);
    let displayMilliseconds = pad(milliseconds);

    // ストップウォッチの表示
    stopwatch.textContent = `${displayMinutes} : ${displaySeconds} . ${displayMilliseconds}`;
  }, 10);
}

// 00表示にする
function pad(number) {
  return number.toString().padStart(2, "0");
}

// 開始と停止を切り替える
function startStop() {
  if (changeBtn.textContent === "START") {
    startTime = Date.now() - elapsedTime;
    start();
    changeBtn.textContent = "STOP";
  } else {
    clearInterval(intervalTimer);
    changeBtn.textContent = "START";
  }
}

// ストップウォッチをリセット
function reset() {
  clearInterval(intervalTimer);
  elapsedTime = 0;
  stopwatch.textContent = "00 : 00 . 00";
  changeBtn.textContent = "START";
}

changeBtn.addEventListener("click", startStop);
resetBtn.addEventListener("click", reset);
