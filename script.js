const canvas = document.getElementById("flightCanvas");
const ctx = canvas.getContext("2d");

const cellSize = 10;

const fontMap = {
  A: ["01110", "10001", "10001", "11111", "10001", "10001", "10001"],
  B: ["11110", "10001", "11110", "10001", "10001", "10001", "11110"],
  C: ["01110", "10001", "10000", "10000", "10000", "10001", "01110"],
  J: ["00001", "00001", "00001", "00001", "10001", "10001", "01110"],
  K: ["10001", "10010", "10100", "11000", "10100", "10010", "10001"],
  M: ["10001", "11011", "10101", "10001", "10001", "10001", "10001"],
  N: ["10001", "11001", "10101", "10011", "10001", "10001", "10001"],
  O: ["01110", "10001", "10001", "10001", "10001", "10001", "01110"],
  R: ["11110", "10001", "10001", "11110", "10100", "10010", "10001"],
  T: ["11111", "00100", "00100", "00100", "00100", "00100", "00100"],
  U: ["10001", "10001", "10001", "10001", "10001", "10001", "01110"],
  Y: ["10001", "10001", "10001", "01010", "00100", "00100", "00100"],
  1: ["00100", "01100", "00100", "00100", "00100", "00100", "01110"],
  2: ["01110", "10001", "00001", "00110", "01000", "10000", "11111"],
  3: ["11110", "00001", "00001", "01110", "00001", "00001", "11110"],
  4: ["00010", "00110", "01010", "10010", "11111", "00010", "00010"],
  5: ["11111", "10000", "11110", "00001", "00001", "10001", "01110"],
  6: ["00110", "01000", "10000", "11110", "10001", "10001", "01110"],
  7: ["11111", "00001", "00010", "00100", "01000", "10000", "10000"],
  8: ["01110", "10001", "01110", "10001", "10001", "10001", "01110"],
  9: ["01110", "10001", "10001", "01111", "00001", "00010", "11100"],
  0: ["01110", "10001", "10011", "10101", "11001", "10001", "01110"],
  ":": ["00000", "00100", "00100", "00000", "00100", "00100", "00000"],
  " ": ["00000", "00000", "00000", "00000", "00000", "00000", "00000"],
};

function drawCharacter(ch, x, y, color = "#ccc") {
  const grid = fontMap[ch.toUpperCase()];
  if (!grid) return;

  for (let row = 0; row < grid.length; row++) {
    for (let col = 0; col < grid[row].length; col++) {
      ctx.fillStyle = grid[row][col] === "1" ? color : "#2d2d2d";
      ctx.fillRect(
        x + col * cellSize,
        y + row * cellSize,
        cellSize - 1,
        cellSize - 1
      );
    }
  }
}

function drawRow(textArray, y, color = "#ccc") {
  const spacing = 2;
  const charWidth = 5 * cellSize;
  const charSpacing = spacing + (cellSize - 1);
  const totalWidth =
    textArray.length * charWidth + (textArray.length - 1) * charSpacing;

  let x = (canvas.width - totalWidth) / 2;

  textArray.forEach((char) => {
    drawCharacter(char, x, y, color);
    x += charWidth + charSpacing;
  });
}

function getCurrentTimeDigits(includeSeconds = false) {
  const now = new Date();
  const hours = now.getHours().toString().padStart(2, "0");
  const minutes = now.getMinutes().toString().padStart(2, "0");
  const seconds = now.getSeconds().toString().padStart(2, "0");

  return includeSeconds
    ? [...hours, ":", ...minutes, ":", ...seconds]
    : [...hours, ":", ...minutes];
}

function getCurrentDateDigits() {
  const now = new Date();
  const day = now.getDate().toString().padStart(2, "0");
  const monthNames = [
    "JAN",
    "FEB",
    "MAR",
    "APR",
    "MAY",
    "JUN",
    "JUL",
    "AUG",
    "SEP",
    "OCT",
    "NOV",
    "DEC",
  ];
  const month = monthNames[now.getMonth()];
  return ["", ...(day + " "), ...month];
}

function drawFlightPanel() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  drawRow(["T", "O", "K", "Y", "O"], 0, "#d4f075"); // Şehir
  drawRow(getCurrentDateDigits(), 90, "#eee"); // Gün - Ay
  drawRow(getCurrentTimeDigits(false), 180, "#eee"); // Saat: Dakika
  drawRow(getCurrentTimeDigits(true).slice(-2), 270, "#eee"); // Saniye
}

drawFlightPanel();
setInterval(drawFlightPanel, 1000);
