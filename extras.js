/* ============================================================
   EXTRAS: the Campanile, the search box and the game.
   Loads after script.js and reuses its helpers and data.
   ============================================================ */

// Keep input inside a pop-up from also driving the desktop behind it.
// Backdrop clicks close it, the way clicking away from a menu would.
function wirePopup(dialog) {
  for (const type of ["wheel", "touchstart", "touchend", "keydown"]) {
    dialog.addEventListener(type, (e) => e.stopPropagation(), { passive: true });
  }
  dialog.addEventListener("click", (e) => { if (e.target === dialog) dialog.close(); });
  $$("[data-close]", dialog).forEach((b) => b.addEventListener("click", () => dialog.close()));
}

/* ---------- the Campanile: click it and it rings the current hour ---------- */
const tower = (() => {
  const button = $("#tower"), note = $("#towerNote"), glow = $("#belfry");
  let run = 0, noteTimer = 0;

  const say = (text) => {
    note.textContent = text;
    note.classList.add("is-on");
    clearTimeout(noteTimer);
    noteTimer = setTimeout(() => note.classList.remove("is-on"), 4200);
  };

  function birds() {
    if (reduced) return;
    for (let i = 0; i < 11; i++) {
      const bird = document.createElement("i");
      bird.className = "bird";
      bird.style.setProperty("--flap", .22 + Math.random() * .14 + "s");
      const dir = i % 3 ? -1 : 1;
      const far = 160 + Math.random() * 420, up = 70 + Math.random() * 190;
      $("#belfry").parentElement.append(bird);
      bird.animate([
        { transform: "translate(0, 0) scale(.6)", opacity: 0 },
        { transform: `translate(${dir * far * .2}px, ${-up * .55}px) scale(1)`, opacity: 1, offset: .2 },
        { transform: `translate(${dir * far}px, ${-up}px) scale(.7)`, opacity: 0 }
      ], { duration: 2600 + Math.random() * 1900, delay: Math.random() * 380, easing: "cubic-bezier(.2,.6,.5,1)", fill: "both" })
        .onfinish = () => bird.remove();
    }
  }

  async function strike(count) {
    const mine = ++run;
    for (let i = 0; i < count && mine === run; i++) {
      SFX.bell();
      if (!reduced) glow.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 1100, easing: "ease-out" });
      await sleep(1250);
    }
  }

  function ring() {
    const now = berkeleyTime();
    birds();
    strike(now.hour % 12 || 12);
    say(`${now.label} in Berkeley${SFX.on ? "" : ". Turn sound on to hear the bells"}`);
  }

  button.addEventListener("click", ring);
  // with sound on, it also rings by itself at the top of the hour
  let lastHour = berkeleyTime().hour;
  setInterval(() => {
    const now = berkeleyTime();
    if (now.hour === lastHour) return;
    lastHour = now.hour;
    if (SFX.on && now.minute === 0 && !document.hidden) ring();
  }, 5000);
  return { ring };
})();

/* ---------- search: everything on the site, one box ---------- */
const search = (() => {
  const dialog = $("#search"), input = $("#searchInput"), list = $("#searchList");
  const icon = (id) => `assets/icons/${id}.svg`;
  const visit = (url) => window.open(url, "_blank", "noopener");
  const c = DATA.contact;

  const items = [
    ...[["about", "About me", "bio berkeley"], ["experience", "Work", "experience jobs research icode locus"],
      ["projects", "Projects", "apps code"], ["skills", "Skills", "languages stack python swift"],
      ["honors", "Honors", "awards hackutd fbla eagle scout"], ["ask", "Ask AI", "chat claude"],
      ["contact", "Contact", "email github activity"], ["hero", "Terminal", "home shell"]]
      .map(([id, name, words]) => ({ name, words, kind: "Open", icon: icon(id), run: () => showApp(id) })),
    { name: "Copy my email", words: `contact ${c.email}`, kind: "Copy", icon: icon("contact"), stay: true, run: copyEmail },
    { name: "GitHub", words: "code repos", kind: "Link", icon: icon("links"), run: () => visit(c.github) },
    { name: "LinkedIn", words: "", kind: "Link", icon: icon("links"), run: () => visit(c.linkedin) },
    ...DATA.projects.map((p, i) => ({ name: p.name, words: `${p.tag} ${p.meta}`, kind: "Project", icon: icon("projects"),
      run: () => { showApp("projects"); setTimeout(() => window.__openProject(i), reduced ? 0 : 380); } })),
    { name: "Play Late to 61A", words: "game bear run", kind: "Game", icon: icon("game"), run: () => game.open() },
    { name: "Ring the Campanile", words: "bells clock tower time", kind: "Do", icon: icon("bell"), run: () => { showApp("hero"); tower.ring(); } },
    { name: "Switch to night", words: "dark theme moon", kind: "Theme", icon: icon("bell"), run: () => setTheme("night") },
    { name: "Switch to sunset", words: "light theme day", kind: "Theme", icon: icon("bell"), run: () => setTheme("sunset") },
  ];
  let shown = [], at = 0;

  async function copyEmail(row) {
    const label = $(".search__kind", row);
    try { await navigator.clipboard.writeText(c.email); label.textContent = "Copied"; }
    catch { label.textContent = c.email; }
  }

  // names first, then tags and keywords, then a match in the middle of a word
  const rank = (item, q) => {
    const name = " " + item.name.toLowerCase(), all = `${name} ${item.words.toLowerCase()} ${item.kind.toLowerCase()}`;
    if (name.includes(" " + q)) return 0;
    if (all.includes(" " + q)) return 1;
    return q.split(/\s+/).every((w) => all.includes(w)) ? 2 : -1;
  };
  const point = (i) => {
    if (!shown.length) return input.removeAttribute("aria-activedescendant");
    at = (i + shown.length) % shown.length;
    [...list.children].forEach((li, k) => li.setAttribute("aria-selected", String(k === at)));
    input.setAttribute("aria-activedescendant", `found${at}`);
    list.children[at].scrollIntoView({ block: "nearest" });
  };
  const draw = () => {
    const q = input.value.trim().toLowerCase();
    shown = !q ? items : items.map((item) => [rank(item, q), item]).filter(([r]) => r >= 0)
      .sort((a, b) => a[0] - b[0]).map(([, item]) => item);
    list.innerHTML = shown.map((item, i) => `<li role="option" id="found${i}" data-i="${i}">
      <img src="${item.icon}" alt=""><span class="search__name">${esc(item.name)}</span><span class="search__kind">${esc(item.kind)}</span></li>`).join("");
    $("#searchNone").hidden = shown.length > 0;
    point(0);
  };
  const choose = (i) => {
    const item = shown[i];
    if (!item) return;
    if (!item.stay) dialog.close();
    item.run(list.children[i]);
  };

  input.addEventListener("input", draw);
  input.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown") { e.preventDefault(); point(at + 1); }
    else if (e.key === "ArrowUp") { e.preventDefault(); point(at - 1); }
    else if (e.key === "Enter" && !e.isComposing) { e.preventDefault(); choose(at); }
  });
  list.addEventListener("click", (e) => { const li = e.target.closest("li"); if (li) choose(+li.dataset.i); });
  list.addEventListener("pointermove", (e) => {
    const li = e.target.closest("li");
    if (li && +li.dataset.i !== at) point(+li.dataset.i);
  });
  wirePopup(dialog);

  const open = () => {
    if (dialog.open) return dialog.close();
    if ($("dialog[open]")) return;
    input.value = "";
    dialog.showModal();
    draw();
    input.focus();
  };
  $("#searchToggle").addEventListener("click", open);
  // capture, so the shortcut still closes the box while it has focus
  document.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && !e.shiftKey && !e.altKey && e.key.toLowerCase() === "k") { e.preventDefault(); open(); }
  }, true);
  return { open };
})();

/* ---------- Late to 61A: a bear, a backpack and a lot of squirrels ---------- */
const game = (() => {
  const W = 360, H = 180, GROUND = 152, STEP = 1000 / 60;
  const dialog = $("#game"), canvas = $("#gameCanvas"), ctx = canvas.getContext("2d");
  const panel = $("#gamePanel"), title = $("#gameTitle"), text = $("#gameText"), go = $("#gameGo");
  const scoreEl = $("#gameScore"), bestEl = $("#gameBest"), toast = $("#gameToast");

  const INK = { k: "#1d1430", b: "#a9673a", t: "#e8b98a", n: "#1d1430", w: "#fff5dd", y: "#ffc94d", u: "#1f5fae", r: "#c4623c", c: "#f0b27d", g: "#8d93b8", s: "#cdd1ea" };
  const sprite = (rows) => {
    const s = document.createElement("canvas");
    s.width = Math.max(...rows.map((r) => r.length)); s.height = rows.length;
    const g = s.getContext("2d");
    rows.forEach((row, y) => [...row].forEach((ch, x) => { if (INK[ch]) { g.fillStyle = INK[ch]; g.fillRect(x, y, 1, 1); } }));
    return s;
  };
  const BODY = [
    "...........kk...kk..",
    "..........kbbkkkbbk.",
    "..........kbbbbbbbk.",
    "..........kbbbbwkbk.",
    "...kkkk...kbbbbkkbtk",
    "..kuuuuk..kbbbbbttnk",
    ".kuuuuuukkkbbbbbtttk",
    ".kuuuuuuybbbbbbbkkk.",
    ".kuyyyuuybbbbbbk....",
    ".kuyyyuuybbbbbbbk...",
    ".kuuuuuuybbbbkbbbk..",
    "..kkuuuuybbbbbkkk...",
    "....kkkkbbbbbbk.....",
    "......kbbbbbbbk.....",
    "......kbbbbbbbk.....",
  ];
  const bear = [
    sprite([...BODY, ".....kbbbkkbbbk.....", "....kbbk....kbbk....", "....kkk......kkk...."]),
    sprite([...BODY, "......kbbbbbbk......", ".......kbbkbbk......", ".......kkk.kkk......"]),
    sprite([...BODY, "....kbbbkkkbbbk.....", "...kbbk.....kkk.....", "...kkk.............."]),
  ];
  const LOW = [
    "......kkkkk.............",
    ".....kuuuuuk...kk...kk..",
    "....kuyyyuuyk.kbbkkkbbk.",
    "...kkuyyyuuybkkbbbbbbbk.",
    "..kbbkuuuuuybbbbbbbwkbk.",
    ".kbbbbkkkkkybbbbbbbkkbtk",
    ".kbbbbbbbbbbbbbbbbbbttnk",
    ".kbbbbbbbbbbbbbbbbbtttk.",
    "..kkbbbbkkkkkbbbbkkkkk..",
  ];
  const lowBear = [
    sprite([...LOW, "...kbbkk.....kkbbk......", "...kkk.........kkk......"]),
    sprite([...LOW, "....kkbbk...kbbkk.......", "......kkk...kkk........."]),
  ];
  const things = {
    squirrel: { why: "You tripped over a squirrel.", img: sprite([
      "..kkkk.........", ".krccrk...k.k..", "krccccrk.krkrk.", "krcckcrk.krrrrk", "krckkccrkrrrkrk", "krccrkrkkrrrrrk",
      ".krrrkkrrrrrkk.", "..krrkrrrccrk..", "...kkrrrrccrk..", "....krrkkrrk...", "....kkkkkkkk..."]) },
    scooter: { why: "You ran into a parked scooter.", img: sprite([
      "............kkkk...", "............kwwwk..", ".............kyk...", ".............kyk...", ".............kyk...", ".............kyk...",
      ".............kyk...", ".............kyk...", ".............kyk...", ".............kyk...", "..............kyk..", "..............kyk..",
      ".kkkkkkkkkkkkkkyk..", "kyyyyyyyyyyyyyyykk.", ".kkkkkkkkkkkkkkkwk.", ".kwwk.........kwwk.", ".kwwk.........kwwk.", "..kk...........kk.."]) },
    board: { why: "You ran into a club flyer board.", img: sprite([
      "kkkkkkkkkkkkkkk", "kwwwwwwwwwwwwwk", "kwuuuuuwwyyyywk", "kwuuuuuwwyyyywk", "kwuuuuuwwwwwwwk", "kwwwwwwwwrrrrwk",
      "kwrrrrrwwrrrrwk", "kwrrrrrwwrrrrwk", "kwwwwwwwwwwwwwk", "kkkkkkkkkkkkkkk", "..kk.......kk..", "..kk.......kk..", ".kk.........kk.", ".kk.........kk."]) },
    frisbee: { why: "You jumped into a frisbee.", air: 35, img: sprite(["...kkkkkkk...", ".kkyyyyyyykk.", "kyywwwwwwyyyk", ".kkkkkkkkkkk."]) },
    // these two hang at head height, so the bear has to duck
    banner: { why: "You ran into a low banner.", air: 13, still: true, img: sprite([...Array(GROUND - 13 - 52).fill("....k.........k...."),
      "kkkkkkkkkkkkkkkkkkk", "kuuuuuuuuuuuuuuuuuk", "kuuuuuuuuuuuuuuuuuk", "kuuuuuuuuuuuuuuuuuk",
      "kuuuuuuuuuuuuuuuuuk", "kuuuuuuyyyyyuuuuuuk", "kuuuuuuyyuuuuuuuuuk", "kuuuuuuyyuuuuuuuuuk",
      "kuuuuuuyyyyyuuuuuuk", "kuuuuuuyyuyyuuuuuuk", "kuuuuuuyyuyyuuuuuuk", "kuuuuuuyyyyyuuuuuuk",
      "kuuuuuuuuuuuuuuuuuk", "kuuuuuuuuuuuuuuuuuk", "kuuuuuuuuuuuuuuuuuk", "kuuuuuuuuuuuuuuuuuk",
      "kuuuuuuuuuuuuuuuuuk", "kuuuuuuuuyyuuuuuuuk", "kuuuuuuuyyyuuuuuuuk", "kuuuuuuuuyyuuuuuuuk",
      "kuuuuuuuuyyuuuuuuuk", "kuuuuuuuuyyuuuuuuuk", "kuuuuuuuuyyuuuuuuuk", "kuuuuuuuyyyyuuuuuuk",
      "kuuuuuuuuuuuuuuuuuk", "kuuuuuuuuuuuuuuuuuk", "kuuuuuuuuuuuuuuuuuk", "kuuuuuuuuuuuuuuuuuk",
      "kuuuuuuuuuuuuuuuuuk", "kuuuuuuuyyyuuuuuuuk", "kuuuuuuyyuyyuuuuuuk", "kuuuuuuyyuyyuuuuuuk",
      "kuuuuuuyyyyyuuuuuuk", "kuuuuuuyyuyyuuuuuuk", "kuuuuuuyyuyyuuuuuuk", "kuuuuuuyyuyyuuuuuuk",
      "kuuuuuuuuuuuuuuuuuk", "kuuuuuuuuuuuuuuuuuk", "kuuuuuuuuuuuuuuuuuk", "kuuuuuuuuuuuuuuuuuk",
      "kuuuuuuuuuuuuuuuuuk", "kuuuuuuuuuuuuuuuuuk", "kuuuuuuuuuuuuuuuuuk", "kuuuuuuuuuuuuuuuuuk",
      "kuuuuuuuuuuuuuuuuuk", "kuuuuuuuuuuuuuuuuuk", "kuuuuuuuuuuuuuuuuuk", "kuuuuuuuuuuuuuuuuuk",
      "kuuuuuuuuuuuuuuuuuk", "kuuuuuuuuuuuuuuuuuk", "kuuuuuuuuuuuuuuuuuk", "kkkkkkkkkkkkkkkkkkk"]) },
    pigeon: { why: "A low pigeon got you.", air: 14, img: sprite([
      ".......kkk.....", "......kggk.....", ".kkk.kggk......", "kkwgkgggk...kk.", "yyggkggggk.kssk", ".kggggggggkssk.", "..ksssssssskk..", "...kkkkkkkk....", "..............."]),
      flap: sprite([
      ".kkk...........", "kkwgk..........", "yyggkkkkkk..kk.", "kggggggggk.kssk", ".kssgkggkgkssk.", ".kkssskggkskk..", "...kkkkkggk....", "........kgk....", ".........k....."]) },
    coffee: { bonus: 25, air: 34, img: sprite([".kkkkkkk.", "kwwwwwwwk", ".kkkkkkk.", ".kwwwwwk.", ".krrrrrk.", ".krrrrrk.", ".krrrrrk.", "..kwwwk..", "..kkkkk.."]) },
  };

  // the backdrop is the desktop's own wallpaper, scaled down once per theme
  let scene = null, sceneSrc = "";
  async function loadScene() {
    const src = document.body.dataset.theme === "night" ? "assets/berkeley-night.webp" : "assets/berkeley.webp";
    if (src === sceneSrc) return;
    const img = new Image();
    img.src = src;
    try { await img.decode(); } catch { return; }
    const s = document.createElement("canvas");
    s.width = 836; s.height = H;
    const g = s.getContext("2d");
    g.imageSmoothingQuality = "high";
    g.drawImage(img, 0, 330, 1672, 360, 0, 0, 836, H);
    scene = s; sceneSrc = src;
    if (state !== "run") draw();
  }

  let state = "ready", raf = 0, last = 0, bank = 0;
  let speed, dist, bonus, y, vy, holding, ducking = false, buffered, frame, stuff, nextAt, made;
  let best = 0;
  try { best = +localStorage.getItem("late-best") || 0; } catch {}

  const reset = () => {
    speed = 2.5; dist = 0; bonus = 0; y = 0; vy = 0; holding = false; buffered = 0;
    frame = 0; stuff = []; nextAt = 230; made = false;
  };
  const score = () => Math.floor(dist / 12) + bonus;

  const say = (msg) => {
    toast.textContent = msg;
    if (toast.animate) toast.animate([{ opacity: 0 }, { opacity: 1, offset: .12 }, { opacity: 1, offset: .75 }, { opacity: 0 }], 1600);
  };

  function spawn() {
    const s = score(), pool = ["squirrel", "squirrel", "scooter", "board"];
    if (s > 60) pool.push("banner");
    if (s > 130) pool.push("pigeon");
    if (s > 220) pool.push("frisbee", "board");
    const kind = pool[Math.random() * pool.length | 0];
    const add = (k, dx = 0) => stuff.push({ k, x: W + 10 + dx, ...things[k] });
    add(kind);
    if (kind === "squirrel" && s > 350 && Math.random() < .4) add("squirrel", 17);
    // coffee sits at jump height over something worth jumping, never by something in the air
    if (!things[kind].air && Math.random() < .35) add("coffee", 3);
    nextAt = dist + speed * (41 + Math.random() * (44 - Math.min(20, s / 60))) + 14;
  }

  function tick() {
    frame++;
    speed = Math.min(7.6, speed + .0015);
    dist += speed;
    if (buffered) buffered--;
    if (y === 0 && buffered && !ducking) { vy = 5.5; buffered = 0; SFX.hover(); }
    if (vy || y) {
      if (!holding && vy > 2.4) vy = 2.4;             // a short press is a short hop
      if (ducking) vy = Math.min(vy, 0) - .6;         // ducking in the air drops the bear fast
      y += vy; vy -= .31;
      if (y <= 0) { y = 0; vy = 0; }
    }
    if (dist > nextAt) spawn();
    for (const o of stuff) {
      o.x -= speed + (o.k === "frisbee" ? .7 : 0);
      const top = GROUND - (o.air || 0) - o.img.height, bottom = top + o.img.height;
      const bx = 43, tall = ducking && y === 0 ? 10 : 16, by = GROUND - y - tall;            // hit boxes are a little smaller than the art
      const pad = o.bonus ? -2 : 3;
      if (o.x + pad < bx + 13 && o.x + o.img.width - pad > bx && top + pad < by + tall && bottom > by) {
        if (!o.bonus) return over(o.why);
        bonus += o.bonus; o.x = -99; SFX.ding(); say("+25");
      }
    }
    stuff = stuff.filter((o) => o.x > -30);
    if (!made && score() >= 1000) { made = true; SFX.bell(); say("You made it to class. Keep going!"); }
  }

  function draw() {
    const night = document.body.dataset.theme === "night";
    if (scene) ctx.drawImage(scene, -Math.min(836 - W, dist * .035), 0);
    else { ctx.fillStyle = "#4b2f73"; ctx.fillRect(0, 0, W, H); }
    // hedge, then path, each a step closer and faster
    ctx.fillStyle = night ? "#0b0e26" : "#241a3d";
    for (let i = -1; i < 14; i++) {
      const slot = Math.floor(dist * .45 / 30) + i, x = Math.round(slot * 30 - dist * .45);
      const h = 9 + Math.abs(slot * 7919 % 9);
      ctx.fillRect(x, GROUND - h, 31, h);
      ctx.fillRect(x + 4, GROUND - h - 3, 20, 3);
      ctx.fillRect(x + 9, GROUND - h - 5, 9, 2);
    }
    ctx.fillStyle = night ? "#59659c" : "#e2a08c"; ctx.fillRect(0, GROUND - 1, W, 2);
    ctx.fillStyle = night ? "#38427a" : "#a7677f"; ctx.fillRect(0, GROUND + 1, W, H);
    ctx.fillStyle = night ? "#2c3565" : "#8c5273";
    ctx.fillRect(0, GROUND + 10, W, 1);
    for (let i = 0; i < 10; i++) {
      const x = Math.round(i * 44 - dist % 44);
      ctx.fillRect(x, GROUND + 1, 1, 9);
      ctx.fillRect(x + 20, GROUND + 11, 1, H);
    }
    for (const o of stuff) ctx.drawImage(o.flap && frame % 20 < 10 ? o.flap : o.img, Math.round(o.x), GROUND - (o.air || 0) - o.img.height + (o.air && !o.still ? Math.round(Math.sin(frame / 9) * 1.5) : 0));
    const pose = y > 0 ? 2 : state === "run" ? [0, 1, 2, 1][Math.floor(dist / 13) % 4] : 1;
    ctx.fillStyle = "#1a102b66"; ctx.fillRect(43, GROUND, 15, 2);
    if (ducking && y === 0) ctx.drawImage(lowBear[Math.floor(dist / 13) % 2], 38, GROUND - 11);
    else ctx.drawImage(bear[pose], 40, Math.round(GROUND - y) - 18);
    scoreEl.textContent = score();
    bestEl.textContent = best;
  }

  function loop(now) {
    if (state !== "run") return;
    raf = requestAnimationFrame(loop);
    bank += Math.min(100, now - last); last = now;    // after a stall, continue from where it was
    while (bank >= STEP && state === "run") { tick(); bank -= STEP; }
    draw();
  }

  const show = (head, body, button) => {
    title.textContent = head; text.textContent = body; go.textContent = button;
    panel.hidden = false;
    go.focus({ preventScroll: true });
  };
  function start() {
    cancelAnimationFrame(raf);
    reset(); state = "run"; panel.hidden = true;
    canvas.focus({ preventScroll: true });
    last = performance.now(); bank = 0;
    raf = requestAnimationFrame(loop);
  }
  let endedAt = 0;
  function over(why) {
    state = "over"; endedAt = performance.now();
    SFX.err();
    const s = score(), record = s > best;
    if (record) { best = s; try { localStorage.setItem("late-best", s); } catch {} }
    show(why, record ? `${s} points, your best so far.` : `${s} points. Your best is ${best}.`, "Run again");
  }
  const pause = () => {
    if (state !== "run") return;
    state = "paused"; ducking = false; cancelAnimationFrame(raf);
    show("Paused", "Class can wait a minute.", "Keep going");
  };
  const act = () => {
    if (state === "paused") {
      state = "run"; panel.hidden = true; canvas.focus({ preventScroll: true });
      last = performance.now(); bank = 0; raf = requestAnimationFrame(loop);
    } else if (state !== "run" && performance.now() - endedAt > 350) start();   // ignore the jump you died on
  };
  const jump = () => { holding = true; buffered = 7; };
  const JUMP = [" ", "ArrowUp", "w"], DUCK = ["ArrowDown", "s"];

  go.addEventListener("click", act);
  dialog.addEventListener("keydown", (e) => {
    if (e.key === "p" && !e.repeat) return state === "run" ? pause() : state === "paused" && act();
    if (state !== "run" || ![...JUMP, ...DUCK].includes(e.key)) return;
    e.preventDefault();
    if (DUCK.includes(e.key)) ducking = true;
    else if (!e.repeat) jump();
  });
  dialog.addEventListener("keyup", (e) => {
    if (DUCK.includes(e.key)) ducking = false;
    if (!JUMP.includes(e.key)) return;
    if (state === "run") e.preventDefault();
    holding = false;
  });
  canvas.addEventListener("pointerdown", (e) => { if (state === "run") { e.preventDefault(); jump(); } });
  // on a phone, ducking is a button under the game
  const duckBtn = $("#gameDuck");
  duckBtn.addEventListener("pointerdown", (e) => { e.preventDefault(); duckBtn.setPointerCapture(e.pointerId); if (state === "run") ducking = true; });
  duckBtn.addEventListener("lostpointercapture", () => { ducking = false; });
  duckBtn.addEventListener("contextmenu", (e) => e.preventDefault());
  for (const type of ["pointerup", "pointercancel"]) addEventListener(type, () => { holding = false; });
  document.addEventListener("visibilitychange", () => { if (document.hidden) pause(); });
  addEventListener("blur", pause);
  dialog.addEventListener("close", () => { cancelAnimationFrame(raf); state = "ready"; ducking = false; });
  wirePopup(dialog);

  function open() {
    if (dialog.open) return;
    reset(); state = "ready"; endedAt = 0;
    dialog.showModal();
    loadScene();
    draw();
    const touch = matchMedia("(pointer: coarse)").matches;
    show("Late to 61A", `Get the bear to class. ${touch ? "Tap to jump and hold the button below to duck." : "Press space to jump and hold the down arrow to duck."} Hold a jump to go higher. Coffee is worth 25.`, "Start running");
  }
  $("#gameShortcut").addEventListener("click", open);
  return { open };
})();
