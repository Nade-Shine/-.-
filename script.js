
function startTimer(minutes) {
  let totalSeconds = minutes * 60; 
  
  const display = document.getElementById("timerDisplay");

  function updateDisplay() {
    let mins = Math.floor(totalSeconds / 60);
    let secs = totalSeconds % 60;
    
    let formattedMins = mins < 10 ? "0" + mins : mins;
    let formattedSecs = secs < 10 ? "0" + secs : secs;
    
    display.textContent = `${formattedMins}:${formattedSecs}`;
  }

  const intervalId = setInterval(() => {
    totalSeconds--; 
    updateDisplay(); 

  
    if (totalSeconds > 0 && totalSeconds % 60 === 0) {
      alert("На 1 минуту стало меньше!");
    }

    if (totalSeconds <= 0) {
      clearInterval(intervalId); 
      alert("Время вышло!");
    }
  }, 1000);
}

startTimer(5);
