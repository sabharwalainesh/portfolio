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
