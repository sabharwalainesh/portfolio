// Coordinates in the original 1672 x 941 artwork, including a few faint
// stars below the menu bar that remain visible on narrow screens.
{
  const sky = document.querySelector(".sky");
  const stars = [
    [48, 8], [363, 11], [490, 42], [565, 64], [690, 41], [710, 67],
    [784, 45], [819, 85], [883, 124], [944, 83], [981, 66], [1022, 45],
    [1073, 56], [1081, 89], [1111, 58], [1150, 144], [1207, 103],
    [1230, 93], [1243, 57], [1290, 81], [1328, 127], [1363, 89],
    [1411, 64], [1440, 28], [1461, 109], [1517, 70], [1649, 47],
    [644, 104], [748, 120], [998, 157], [1260, 175], [1050, 198]
  ];
  for (const [x, y] of stars) {
    const star = document.createElement("i");
    star.className = "star";
    star.style.left = `calc(${x / 1672 * 100}% - 1px)`;
    star.style.top = `calc(${y / 941 * 100}% - 1px)`;
    star.style.setProperty("--period", 3 + Math.random() * 5 + "s");
    star.style.setProperty("--phase", -Math.random() * 8 + "s");
    star.style.setProperty("--peak", .6 + Math.random() * .8);
    sky.append(star);
  }
}

// The time in Berkeley, wherever the visitor is.
function berkeleyTime() {
  const format = (options) => new Date().toLocaleString("en-US", { timeZone: "America/Los_Angeles", ...options });
  const [hour, minute] = format({ hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).split(":").map(Number);
  return { hour, minute, label: format({ hour: "numeric", minute: "2-digit" }) };
}

// The Campanile's clock is painted at two o'clock. Cover those hands with
// ones that keep time, on the same pixel grid as the artwork.
{
  const size = 27, middle = 13;
  const clock = document.createElement("canvas");
  clock.className = "clock";
  clock.width = clock.height = size;
  clock.setAttribute("aria-hidden", "true");
  document.querySelector(".sky").append(clock);
  const g = clock.getContext("2d");
  const hand = (turn, length) => {
    for (let r = 0; r <= length; r += .5) {
      g.fillRect(Math.round(middle + Math.sin(turn * Math.PI * 2) * r) - .5, Math.round(middle - Math.cos(turn * Math.PI * 2) * r) - .5, 2, 2);
    }
  };
  const paint = () => {
    const { hour, minute } = berkeleyTime();
    g.clearRect(0, 0, size, size);
    g.fillStyle = "#fbdd72";
    g.beginPath(); g.arc(size / 2, size / 2, 13, 0, Math.PI * 2); g.fill();
    g.fillStyle = "#2a1429";
    hand(minute / 60, 11.5);
    hand((hour % 12 + minute / 60) / 12, 7);
    g.fillRect(middle - 1, middle - 1, 3, 3);
  };
  paint();
  setInterval(paint, 10000);
}

// Shown at night only, a few seconds out of every cycle.
{
  const meteor = document.createElement("i");
  meteor.className = "meteor";
  document.querySelector(".sky").append(meteor);
}
