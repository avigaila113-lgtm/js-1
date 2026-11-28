//ג
let playAgain = true;

while (playAgain) {
  const secretNumber = Math.floor(Math.random() * 20) + 1;
  let attempts = 0;
  let guess;

  while (true) {
    const input = prompt("נחשי מספר בין 1 ל-20:");

    if (input === null) {
      alert("המשחק הנוכחי בוטל.");
      break;
    }

    guess = Number(input);

    if (Number.isNaN(guess) || input.trim() === "") {
      alert("אנא הזיני מספר תקין.");
      continue;
    }

    attempts++;

    if (guess === secretNumber) {
      break;
    } else if (guess > secretNumber) {
      alert("גבוה מדי");
    } else {
      alert("נמוך מדי");
    }
  }

  if (guess === secretNumber) {
    let rating = "";

    if (attempts <= 3) {
      rating = "מדהים!";
    } else if (attempts <= 6) {
      rating = "יפה מאוד";
    } else {
      rating = "אפשר לשפר";
    }

    const finalMessage = `${rating} ניחשת אחרי ${attempts} ניסיונות`;
    console.log(finalMessage);
    alert(finalMessage);
  }

  playAgain = confirm("לשחק שוב?");
}