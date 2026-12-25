/* ============================================================
   PHOSPHOR OS v4, Ainesh Sabharwal
   Fullscreen snap "apps". Edit everything in DATA.
   ============================================================ */

const DATA = {
  name: "ainesh sabharwal",
  role: "cs @ uc berkeley",
  tagline: "cs student at berkeley. i make ios apps and ai tools,\nand do research on making local laws searchable.",

  skills: [
    { g: "lang",  pct: 92, v: "python · java · typescript · sql · swift" },
    { g: "web",   pct: 84, v: "html/css · full-stack apps · dashboards and analytics" },
    { g: "ai/ml", pct: 80, v: "pytorch · yolov8 / opencv · rag · on-device inference · core ml" },
    { g: "ds&a",  pct: 88, v: "stacks · queues · ring buffers · heaps · trees · greedy" },
    { g: "tools", pct: 82, v: "git / github · duckdb · postgres / supabase · vite · vercel · xcode" },
  ],

  tapes: [
    { role: "undergraduate research assistant", org: "local laws observatory (locus), uc berkeley", when: "sep 2026 - present", logo: "assets/logos/berkeley.png",
      note: "the lab is trying to make u.s. local laws searchable. i'm building a gemini pipeline that sorts municipal regulations from a 2.2m-row corpus into structured json, python and duckdb filters that turned up about 168k licensing and permitting sections we'd been missing, and a review tool so several people can check the model's labels against their own." },
    { role: "lead instructor", org: "icode school, cypress tx", when: "oct 2025 - mar 2026", logo: "assets/logos/icode.png",
      note: "part-time job teaching python, java and roblox to k-12 kids, mostly through projects. i also worked with the director on reworking the curriculum so it matched where students actually were." },
    { role: "teaching assistant (volunteer)", org: "bridgeland high school cs department", when: "aug 2025 - may 2026", logo: "assets/logos/bridgeland.png",
      note: "helped with the data structures and algorithms class my senior year. graded, recorded videos walking through algorithms, and wrote worksheets and practice problems." },
    { role: "student researcher", org: "algoverse ai research", when: "aug 2024 - may 2025", logo: "assets/logos/algoverse.png",
      note: "worked on a rag pipeline that writes multiple choice questions from textbook chapters (it's in projects as aqg rag pipeline)." },
    { role: "b.a. computer science", org: "uc berkeley (cdss)", when: "class of 2029", logo: "assets/logos/berkeley.png",
      note: "college of computing, data science, and society. first year, taking cs 61a." },
    { role: "bridgeland high school", org: "cypress, tx", when: "class of 2026", logo: "assets/logos/bridgeland.png",
      note: "salutatorian, 2 of 921. did fbla and tsa, took data structures and algorithms in java." },
  ],

  projects: [
    { name: "safenight", tag: "typescript · agents", meta: "hackathon, nov 2026",
      look: { tree: ["spacetimedb/", "web/", "mobile/", "bridge/", "docs/", "scripts/", "spacetime.json", "README.md"],
        langs: [["typescript", 92], ["css", 5], ["javascript", 1], ["swift", 1], ["other", 1]], stats: [["language", "typescript"], ["tests", "160+"], ["last push", "nov 2026"]] },
      body: "an app for getting a friend group home safe after a night out. you start\na group for the night, choose who can see your location, pick a driver,\nand check in when you're home.\n\nif someone reports a concern, or a friend stops responding, an nvidia\nnemotron agent figures out what to do next: call a buddy through an\nelevenlabs voice agent, try the backup buddy, look up a ride. it never\ncontacts real emergency services.\n\nthe whole backend is spacetimedb, with a react web app on top. two-person\nteam, i wrote most of the commits.",
      link: "https://github.com/sabharwalainesh/SafeNight",
      demo: "https://safenight-liart.vercel.app",
      loop: "assets/media/safenight-loop.mp4",
      media: [
        { type: "video", src: "assets/media/safenight.mp4", poster: "assets/media/safenight.jpg", cap: "alex reports a concern about sam, sam gets told not to drive, maya helps. three phones running in demo mode, so the people and the agent's messages are simulated" },
      ] },
    { name: "supertutor", tag: "typescript · mcp", meta: "mtc x grammarly hackathon",
      body: "ai tutor that looks at your own work before it helps. you import an\nassignment from canvas, write code, math or an essay in the editor, and ask\nthe tutor in superhuman go.\n\nit asks you a question first to see where you're stuck, and it won't just\ngive you the answer. there are nine mcp tools, and each student's data is\nlocked to them with hashed tokens they can revoke.\n\nbuilt over a weekend with two teammates. i did the shared types, auth,\nthe server and the mcp connection.",
      link: "https://github.com/sabharwalainesh/SuperTutor",
      demo: "https://www.youtube.com/watch?v=K8NShsITw6s",
      loop: "assets/media/supertutor-loop.mp4",
      media: [
        { type: "video", src: "assets/media/supertutor.mp4", poster: "assets/media/supertutor.jpg", cap: "the full walkthrough: assignment import, the workspace, and the tutor answering in go" },
        { type: "image", src: "assets/media/supertutor-editor.png", cap: "the editor the tutor reads from" },
      ] },
    { name: "age estimator", tag: "python · vision", meta: "oct 2026 - present",
      body: "guesses how old someone looks in a photo or video, and whether they're\nprobably under 18. it chains three models: yunet finds the face, a yolov8\nclassifier gives a spread of likely ages, and a body model takes over when\nthe face is too small.\n\nyou can't really tell a 17 year old from a 19 year old by their face, so\nit gives a range and says \"uncertain\" when it should.\n\ntrained on 100k+ images. error for 16-17 year olds went from 6.85 to 4.01\nyears, it catches 84.5% of minors with a 1.3% false flag rate, and\naveraging six views stopped mirrored images from flipping the result.",
      link: "https://github.com/sabharwalainesh/age-estimator",
      loop: "assets/media/age-estimator-loop.mp4",
      media: [
        { type: "video", src: "assets/media/age-estimator.mp4", poster: "assets/media/age-estimator.jpg", cap: "running a face through the pipeline: verdict, estimated age and the 80% range" },
      ] },
    { name: "drawly", tag: "swift / swiftui", meta: "iphone & mac",
      look: { tree: ["DrawlyiOS/", "DrawlyMacOS/", "Packages/", "  DrawlyCore/", "Drawly.xcodeproj", "project.yml", "README.md"],
        langs: [["swift", 100]], stats: [["language", "swift"], ["source", "142 kb"], ["last push", "jul 2026"]] },
      body: "notes app for iphone and mac. notes and sketches sync between your\ndevices directly over peer-to-peer, with icloud as a backup.\n\nhandwriting recognition, voice transcription and summaries run on the\ndevice. it also scans documents, and sketches export as svg.", link: "https://github.com/sabharwalainesh/drawly" },
    { name: "apathyai", tag: "python · contributor", meta: "jun - aug 2026",
      look: { tree: ["backend/", "desktop/", "  src/", "  src-tauri/", "research/", "memory/", "HOW-IT-WORKS.md", "README.md"],
        langs: [["python", 74], ["typescript", 10], ["css", 8], ["html", 5], ["rust", 4]], stats: [["language", "python + rust"], ["source", "254 kb"], ["last push", "jul 2026"]] },
      body: "desktop assistant that runs on local models, so your screen never gets\nsent anywhere. it reads what's on screen to summarize long documents and\nfill in spreadsheets and forms.\n\nco-built with one other person. i added the auth, rate limiting, and\nhiding sensitive info in what it captures.", link: "https://github.com/qurashisohaib/ApathyAI" },
    { name: "huddlehub", tag: "typescript", meta: "2nd in state, fbla 2026",
      look: { tree: ["src/", "  components/", "  pages/", "  contexts/", "  integrations/", "  test/", "scripts/", "README.md"],
        langs: [["typescript", 95], ["plpgsql", 2], ["javascript", 1], ["css", 1]], stats: [["language", "typescript"], ["source", "892 kb"], ["last push", "oct 2026"]] },
      body: "site for finding, reviewing and saving local businesses. owners get a\ndashboard to edit their listing and see their traffic.\n\nmade for fbla coding & programming. took 2nd in texas.", link: "https://github.com/sabharwalainesh/huddle",
      loop: "assets/media/huddlehub-loop.mp4",
      media: [
        { type: "video", src: "assets/media/huddlehub.mp4", poster: "assets/media/huddlehub.jpg", cap: "searching, saving a place, writing a review, then the owner dashboard. running locally with sample businesses" },
      ] },
    { name: "bridgeland arena hub", tag: "typescript", meta: "3rd, fbla nationals",
      look: { tree: ["src/", "  components/", "  pages/", "  hooks/", "  integrations/", "supabase/", "  migrations/", "README.md"],
        langs: [["typescript", 97], ["plpgsql", 2], ["css", 1]], stats: [["language", "typescript"], ["source", "560 kb"], ["last push", "aug 2026"]] },
      body: "ticketing site for the venue at bridgeland: 2d and 3d seat maps, pricing\nby section, paypal checkout and admin tools for running events.\n\ntook 3rd in website design at fbla nationals in 2025.", link: "https://github.com/sabharwalainesh/bridgeland-arena-hub",
      loop: "assets/media/arena-hub-loop.mp4",
      media: [
        { type: "video", src: "assets/media/arena-hub.mp4", poster: "assets/media/arena-hub.jpg", cap: "picking an event, choosing seats on the map and getting to checkout. running locally with sample events" },
      ] },
    { name: "aqg rag pipeline", tag: "python · rag", meta: "algoverse research",
      look: { tree: ["Automated_Question_Generation.ipynb", "data.json", "generated_mcq_questions_with_topics_no_dupes.json", "requirements.txt", "CITATION.cff", "README.md"],
        langs: [["jupyter notebook", 100]], stats: [["language", "python"], ["source", "23 kb"], ["last push", "aug 2026"]] },
      body: "retrieval-augmented pipeline that writes multiple choice questions from\nopenstax textbook chapters: chunk the chapter, embed it into chroma, pull\nthe top passages for a topic and generate a grounded question with\ndistractors, an answer and a rationale.\n\ni wanted to see how far retrieval gets you without fine-tuning. swap the\ntextbook and you get questions on a new subject. generation works, but i\nnever finished the bloom's taxonomy grading step.",
      link: "https://github.com/sabharwalainesh/AQG-RAG-Pipeline" },
    { name: "ds&a labs", tag: "java", meta: "github.com/sabharwalainesh",
      look: { tree: ["Greedy-Huffman/", "  HuffmanCompressor.java", "20questions/", "  QuestionsGame.java", "guitarHero/", "  RingBuffer.java", "imageEnhancerLab/", "  ImageEnhancerwithUndoandRedo.java"],
        langs: [["java", 100]], stats: [["repos", "4"], ["language", "java"], ["last push", "jul 2026"]] },
      body: "java projects from my data structures class:\n\nhuffman compressor that builds a code tree and writes the output as bits.\n20 questions on a binary tree that learns new answers as you play.\nguitar string synthesis (karplus-strong) on a ring buffer.\nimage editor with filters and undo/redo using stacks.",
      link: "https://github.com/sabharwalainesh" },
  ],

  honors: [
    { ico: "★", b: "1st place, SpacetimeDB track", s: "HackUTD", tag: "hackathon", c: "#ffcf6b" },
    { ico: "①", b: "rank 2 of 921", s: "bridgeland high school", tag: "academics", c: "#ffcf6b",
      note: "salutatorian, class of 2026." },
    { ico: "▮", b: "3rd in the nation, website design", s: "fbla, jul 2025", tag: "competition", c: "#5fb0ff",
      note: "for bridgeland arena hub, a ticketing site for our school's venue." },
    { ico: "②", b: "2nd in state, coding & programming", s: "fbla texas, mar 2026", tag: "competition", c: "#c08cff",
      note: "for huddlehub, a local business directory." },
    { ico: "⇡", b: "eagle scout", s: "boy scouts of america", tag: "service", c: "#7fdc7f",
      note: "highest rank in scouting. had to plan and lead a service project to get it." },
  ],

  contact: {
    email: "aineshsab@berkeley.edu",
    github: "https://github.com/sabharwalainesh",
    linkedin: "https://www.linkedin.com/in/ainesh-sabharwal",
    instagram: "https://www.instagram.com/aineshsabharwal/",
  },


};

/* ============================================================
   SFX, WebAudio synth, no files. Off by default; toggle in menubar.
   ============================================================ */
const SFX = (() => {
  let ctx = null, master = null, enabled = false, humOsc = null, vol = 0.55;
  const ensure = () => {
    if (!ctx) {
      ctx = new (window.AudioContext || window.webkitAudioContext)();
      master = ctx.createGain();
      master.gain.value = vol * 0.3;
      master.connect(ctx.destination);
    }
    if (ctx.state === "suspended") ctx.resume();
  };
  const env = (g, t, a = 0.002, d = 0.08, peak = 1) => {
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(peak, t + a);
    g.gain.exponentialRampToValueAtTime(0.0001, t + a + d);
  };
  const blip = (freq = 900, dur = 0.05, type = "square", vol = 0.5) => {
    if (!enabled) return; ensure();
    const t = ctx.currentTime;
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type; o.frequency.value = freq;
    env(g, t, 0.002, dur, vol);
    o.connect(g); g.connect(master);
    o.start(t); o.stop(t + dur + 0.05);
  };
  const sweep = (f0, f1, dur = 0.18, type = "sawtooth", vol = 0.35) => {
    if (!enabled) return; ensure();
    const t = ctx.currentTime;
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type;
    o.frequency.setValueAtTime(f0, t);
    o.frequency.exponentialRampToValueAtTime(Math.max(f1, 1), t + dur);
    env(g, t, 0.004, dur, vol);
    o.connect(g); g.connect(master);
    o.start(t); o.stop(t + dur + 0.05);
  };
  const noise = (dur = 0.12, vol = 0.3, lp = 3000) => {
    if (!enabled) return; ensure();
    const t = ctx.currentTime;
    const len = (dur + 0.05) * ctx.sampleRate;
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    const src = ctx.createBufferSource(); src.buffer = buf;
    const f = ctx.createBiquadFilter(); f.type = "lowpass"; f.frequency.value = lp;
    const g = ctx.createGain();
    env(g, t, 0.003, dur, vol);
    src.connect(f); f.connect(g); g.connect(master);
    src.start(t); src.stop(t + dur + 0.05);
  };
  return {
    get on() { return enabled; },
    volume(v) { vol = Math.max(0, Math.min(1, v)); if (master) master.gain.value = vol * 0.3; },
    toggle() {
      enabled = !enabled;
      if (enabled) { ensure(); this.hum(true); this.ding(); } else this.hum(false);
      return enabled;
    },
    /* vocabulary */
    key:    () => blip(1100 + Math.random() * 500, 0.018, "square", 0.16),   // typewriter tick
    hover:  () => blip(720, 0.03, "square", 0.12),
    click:  () => { blip(400, 0.04, "square", 0.4); blip(1300, 0.02, "square", 0.2); },
    open:   () => sweep(220, 880, 0.16, "triangle", 0.4),                    // window in
    whoosh: () => { noise(0.22, 0.2, 1200); sweep(600, 150, 0.22, "sine", 0.18); }, // section change
    ding:   () => { blip(1318, 0.18, "sine", 0.5); setTimeout(() => blip(1760, 0.25, "sine", 0.4), 90); }, // trophy
    clunk:  () => { noise(0.06, 0.5, 500); blip(90, 0.09, "sine", 0.7); },   // VHS mech
    eject:  () => { sweep(300, 80, 0.3, "sawtooth", 0.35); noise(0.25, 0.3, 800); },
    dial:   () => {  // dial-up chirp burst
      [1200, 2100, 980, 1700, 2400].forEach((f, i) => setTimeout(() => blip(f, 0.07, "sine", 0.3), i * 90));
      setTimeout(() => noise(0.3, 0.15, 4000), 480);
    },
    glitch: () => noise(0.08, 0.25, 6000),
    bell:   () => {  // a bronze bell: a few partials that are slightly out of tune, high ones fading first
      if (!enabled) return; ensure();
      const t = ctx.currentTime;
      [[.5, .5, 3.4], [1, .6, 2.6], [1.19, .36, 2], [1.5, .22, 1.6], [2, .3, 1.3], [2.74, .14, .8], [4.1, .08, .4]].forEach(([ratio, peak, d]) => {
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.frequency.value = 392 * ratio;
        env(g, t, 0.004, d, peak);
        o.connect(g); g.connect(master);
        o.start(t); o.stop(t + d + 0.1);
      });
    },
    err:    () => { blip(160, 0.14, "sawtooth", 0.45); },
    hum(onoff) {
      if (!ctx) return;
      if (onoff && !humOsc && enabled) {
        humOsc = ctx.createOscillator();
        const g = ctx.createGain();
        humOsc.type = "sine"; humOsc.frequency.value = 60;
        g.gain.value = 0.012;
        humOsc.connect(g); g.connect(master);
        humOsc.start();
        humOsc._g = g;
      } else if (!onoff && humOsc) { humOsc.stop(); humOsc = null; }
    },
  };
})();

/* ---------- helpers ---------- */
const $  = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const motionPreference = matchMedia("(prefers-reduced-motion: reduce)");
let reduced = motionPreference.matches;
motionPreference.addEventListener("change", event => {
  reduced = event.matches;
  if (reduced) finishSlide();
  syncGraph();
  syncMedia();
});
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

async function typeInto(el, text, speed = 16, alive = () => true) {
  if (reduced) { el.append(text); return; }
  const node = document.createTextNode("");
  el.append(node);
  for (const ch of text) {
    if (!alive()) return;
    if (document.hidden || !el.closest(".screen.is-on")) { el.textContent = text; return; }
    node.appendData(ch);
    await sleep(ch === "\n" ? speed * 5 : speed + Math.random() * speed);
  }
}
// Types the about text out on every visit. The words stay in place, see-through,
// until the caret reaches them, so nothing on the page shifts while it runs.
let stopAbout = () => {};
function typeAbout() {
  stopAbout();
  if (reduced) return;
  const copy = $(".about-copy"), caret = document.createElement("i"), parts = [];
  caret.className = "about-caret";
  const walk = document.createTreeWalker(copy, NodeFilter.SHOW_TEXT);
  while (walk.nextNode()) if (walk.currentNode.data.trim()) parts.push(walk.currentNode);
  const rest = parts.map((node) => {
    const span = document.createElement("span");
    span.className = "untyped"; span.textContent = node.data;
    node.data = ""; node.after(span);
    return span;
  });
  let k = 0, timer;
  stopAbout = () => {
    clearTimeout(timer); caret.remove();
    rest.forEach((span, i) => { parts[i].data += span.textContent; span.remove(); });
    copy.removeEventListener("click", stopAbout);
    stopAbout = () => {};
  };
  copy.addEventListener("click", stopAbout);               // impatient? click to skip
  const tick = () => {
    if (k === rest.length || document.hidden || currentApp?.id !== "about") return stopAbout();
    const text = rest[k].firstChild, ch = text.data[0];
    if (!parts[k].data) parts[k].after(caret);
    parts[k].appendData(ch); text.deleteData(0, 1);
    const heading = rest[k].closest("h2");
    if (!text.length) k++;
    timer = setTimeout(tick, (heading ? 45 : 18) + Math.random() * 18 + (/[.,!]/.test(ch) ? 140 : 0));
  };
  timer = setTimeout(tick, 350);
}
async function decodeTo(el) {
  const final = el.dataset.text || el.textContent;
  if (reduced) { el.textContent = final; return; }
  const glyphs = "!<>-_\\/[]{}=+*^?#01";
  for (let s = 0; s <= 14; s++) {
    el.textContent = [...final].map((ch, i) =>
      ch === " " ? " " : i < (final.length * s) / 14 ? ch : glyphs[(Math.random() * glyphs.length) | 0]).join("");
    await sleep(38);
  }
  el.textContent = final;
}

window.goto = (id) => showApp(id);

/* ============================================================
   TERMINAL
   ============================================================ */
function shell() {
  const input = $("#termInput"), out = $("#termScroll");
  const goto = window.goto;
  const cmds = {
    help: () => `commands:
  <span class="k">about</span>      who I am
  <span class="k">skills</span>     what I build with
  <span class="k">work</span>       experience (work.mp4)
  <span class="k">projects</span>   things I've shipped
  <span class="k">honors</span>     awards
  <span class="k">contact</span>    reach me
  <span class="k">ask</span>        chat with a Claude about me
  <span class="k">play</span>       late to 61a, a small game
  <span class="k">bells</span>      ring the campanile
  <span class="k">night</span>      moon out (<span class="k">sunset</span> to undo)
  <span class="k">theme</span>      next colour theme
  <span class="k">search</span>     find anything (or press ⌘K)
  <span class="k">clear</span>      wipe screen`,
    about: () => { goto("about"); return "opening about.txt ..."; },
    skills: () => { goto("skills"); return DATA.skills.map((s) => `${s.g.padEnd(6)} ${"█".repeat(Math.round(s.pct / 6))} ${s.pct}%`).join("\n"); },
    work: () => { goto("experience"); return "opening work.mp4 ... ▶"; },
    experience: () => cmds.work(),
    projects: () => { goto("projects"); return DATA.projects.map((p) => `▤ ${p.name}  (${p.tag})`).join("\n"); },
    honors: () => { goto("honors"); return DATA.honors.map((h) => `★ ${h.b}, ${h.s}`).join("\n"); },
    contact: () => { goto("contact"); return `mail   ${DATA.contact.email}\ngithub ${DATA.contact.github}`; },
    ask: () => { goto("ask"); return "opening ask.claude ..."; },
    theme: () => { cycleTheme(); return "changing colours ..."; },
    night: () => { setTheme("night"); return "good night, berkeley."; },
    sunset: () => { setTheme("sunset"); return "back to golden hour."; },
    play: () => { game.open(); return "opening late to 61a ..."; },
    game: () => cmds.play(),
    bells: () => { tower.ring(); return "ringing the hour ..."; },
    search: () => { search.open(); return "opening search ..."; },
    whoami: () => `${DATA.name}, ${DATA.role}`,
    ls: () => "about.txt  skills.sys  work.mp4  projects/  honors.md  ask.claude  contact.net",
    sudo: () => "nice try.",
    clear: () => "\x00CLEAR",
  };
  async function run(raw) {
    const cmd = raw.trim().toLowerCase();
    const echo = document.createElement("div");
    echo.className = "term__echo";
    echo.innerHTML = `<span class="term__prompt">➜ ~</span> <b>${esc(raw)}</b>`;
    out.append(echo);
    out.scrollIntoView({ block: "nearest" });
    out.closest(".term").scrollTop = out.closest(".term").scrollHeight;
    if (!cmd) return;
    const fn = Object.hasOwn(cmds, cmd) && cmds[cmd];
    const box = document.createElement("div");
    box.className = "term__out";
    out.append(box);
    out.scrollTop = out.scrollHeight;
    if (!fn) { SFX.err(); await typeInto(box, `command not found: ${cmd}  (try "help")`, 7); return; }
    const res = fn();
    if (res === "\x00CLEAR") { out.textContent = ""; return; }
    if (reduced) { box.innerHTML = res; return; }
    for (const part of res.split(/(<[^>]+>)/)) {
      if (part.startsWith("<")) box.insertAdjacentHTML("beforeend", part);
      else for (const ch of part) { box.append(ch); out.scrollTop = out.scrollHeight; await sleep(5); }
    }
  }
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") { e.preventDefault(); SFX.click(); const v = input.textContent; input.textContent = ""; run(v); }
  });
  $(".term__live").addEventListener("click", () => input.focus());
}

/* ============================================================
   MONITOR, meters + ascii sparkline graph
   ============================================================ */
const GRAPH_INTERVAL = 140;
function renderMeters() {
  $("#pollRate").textContent = GRAPH_INTERVAL + "ms";
  $("#meters").innerHTML = DATA.skills.map((s, i) => `
    <div class="meter" style="--i:${i}">
      <span class="meter__label">${esc(s.g)}</span>
      <ul class="meter__val">${s.v.split(" · ").map((v) => `<li>${esc(v)}</li>`).join("")}</ul>
      <div class="meter__track"><span class="meter__fill" style="--pct:${s.pct}%"></span></div>
    </div>`).join("");
}
function syncGraph() {
  monitor.stop();
  if (currentApp?.id !== "skills" || document.hidden) return;
  if (!swapping && !slide) monitor.start();
}
document.addEventListener("visibilitychange", syncGraph);

function createGraph() {
  const N = 64;

  // The meters are driven by what the visitor actually does, not by random noise:
  // cpu follows pointer speed, net spikes on input and app switches, mem grows with
  // the number of apps that have been opened and then holds.
  let pointerLoad = 0, netBurst = 0, px = 0, py = 0, pt = 0;
  addEventListener("pointermove", (e) => {
    if (!timer) return;
    const now = performance.now(), dt = Math.max(16, now - pt);
    const speed = Math.hypot(e.clientX - px, e.clientY - py) / dt;   // px per ms
    px = e.clientX; py = e.clientY; pt = now;
    pointerLoad = Math.min(1, pointerLoad + Math.min(0.42, speed * 0.16));
  }, { passive: true });
  const burst = amt => { if (timer) netBurst = Math.min(1, netBurst + amt); };
  addEventListener("pointerdown", () => burst(0.55));
  addEventListener("keydown", () => burst(0.3));
  addEventListener("wheel", () => burst(0.22), { passive: true });

  const root = $("#cpuGraph");
  const series = {
    cpu: { v: 0.06, hist: [], out: $("#gCpu", root), fmt: (v) => Math.round(v * 100) + "%" },
    net: { v: 0.02, hist: [], out: $("#gNet", root), fmt: (v) => (v < 0.02 ? "idle" : Math.round(v * 1400) + " kb/s") },
    mem: { v: 0.3,  hist: [], out: $("#gMem", root), fmt: (v) => Math.round(v * 100) + "%" },
  };
  // Bars are drawn on a canvas every frame. Safari stops repainting an SVG
  // inside a moving layer while the pointer is active, so the graph froze there.
  // One spare column sits off the right edge, and between samples every bar
  // slides left by a fraction of a column, so the graph scrolls instead of stepping.
  for (const [key, s] of Object.entries(series)) {
    s.hist = Array(N + 1).fill(s.v);
    s.graph = $(`.graph[data-graph="${key}"]`, root);
    s.peak = $(".graph__peak", s.graph);
    s.plot = $(".graph__bars", s.graph);
    s.plot.innerHTML = `<canvas aria-hidden="true"></canvas>`;
    s.canvas = $("canvas", s.plot);
    s.ctx = s.canvas.getContext("2d");
  }
  const appsEl = $("#gApps", root);
  let lastCount = 0;
  const draw = () => {
    const apps = opened.size || 1;
    const target = {
      cpu: 0.05 + pointerLoad * 0.92,
      net: 0.015 + netBurst * 0.95,
      mem: Math.min(0.94, 0.26 + apps * 0.055),
    };
    pointerLoad *= 0.78;                                              // settles back to idle when the pointer stops
    netBurst *= 0.72;
    if (apps !== lastCount) {
      appsEl.textContent = apps;
      appsEl.nextSibling.nodeValue = apps === 1 ? " app open" : " apps open";
      lastCount = apps;
    }

    for (const k in series) {
      const s = series[k];
      s.v += (target[k] - s.v) * (k === "mem" ? 0.12 : 0.55);         // mem drifts, cpu/net react fast
      s.hist.shift();
      s.hist.push(s.v);
      let peak = 0;
      for (let i = 1; i <= N; i++) peak = Math.max(peak, Math.round(s.hist[i] * 100));
      if (peak !== s.lastPeak) {
        s.peak.style.transform = `translateY(-${peak}%)`;
        s.lastPeak = peak;
      }
      const label = s.fmt(s.v);
      if (s.out.textContent !== label) s.out.textContent = label;
      const live = s.live ? s.v > 0.3 : s.v > 0.4;                    // hysteresis, so the glow never flickers
      if (live !== s.live) { s.graph.classList.toggle("is-live", live); s.live = live; }
    }
  };
  // Canvas size and colors are read on resize and theme change, never inside a frame.
  let w = 0, h = 0, dpr = 1, colors = [];
  const measure = () => {
    const plot = series.cpu.plot;                                   // layout size, unaffected by the fly-in scale
    w = plot.clientWidth; h = plot.clientHeight; dpr = devicePixelRatio || 1;
    for (const k in series) {
      const c = series[k].canvas;
      c.width = Math.round(w * dpr); c.height = Math.round(h * dpr);
      series[k].ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    const css = getComputedStyle(root);
    colors = ["--phos", "--amber", "--rose"].map((v) => css.getPropertyValue(v).trim());
    paint(phase);
  };
  const paint = (p) => {
    const col = w / N, bar = col * 2 / 3, off = -p * col;
    for (const k in series) {
      const { ctx, hist } = series[k];
      ctx.clearRect(0, 0, w, h);
      ctx.globalAlpha = .85;
      for (let i = 0; i <= N; i++) {
        const v = hist[i], x = i * col + off;
        if (x + bar <= 0 || x >= w) continue;
        ctx.fillStyle = colors[v > .82 ? 2 : v > .6 ? 1 : 0];
        const bh = Math.round(v * 100) / 100 * h;
        ctx.fillRect(x, h - bh, bar, bh);
      }
    }
  };
  // Samples run on a fixed clock measured in frame timestamps, so each one
  // starts exactly where the last slide ended and no fraction of a column is lost.
  let raf = 0, sampledAt = 0, phase = 0;
  const frame = (now) => {
    raf = requestAnimationFrame(frame);
    if (!sampledAt) sampledAt = now;
    if (now - sampledAt > GRAPH_INTERVAL * 4) sampledAt = now - GRAPH_INTERVAL;  // after a stall, skip ahead instead of racing
    while (now - sampledAt >= GRAPH_INTERVAL) { draw(); sampledAt += GRAPH_INTERVAL; }
    phase = (now - sampledAt) / GRAPH_INTERVAL;
    paint(phase);
  };
  new ResizeObserver(measure).observe(series.cpu.plot);
  new MutationObserver(measure).observe(document.body, { attributes: true, attributeFilter: ["data-theme"] });
  let timer = null;
  draw();
  return {
    start() {
      if (timer) return;
      netBurst = 0.9;
      draw();
      timer = true;
      sampledAt = 0;
      phase = 0;
      paint(0);
      if (!reduced) raf = requestAnimationFrame(frame);
    },
    stop() {
      cancelAnimationFrame(raf);
      raf = 0;
      timer = null;
      pointerLoad = netBurst = pt = 0;
      phase = 0;
      paint(0);
    }
  };
}

/* ============================================================
   VHS DECK, experience
   ============================================================ */
const TAPE_MS = 7000;                                   // seconds per "chapter"
const vhs = { i: 0, playing: false, timer: null, gen: 0, t0: 0, frozen: 0 };
const fmtT = (ms) => { const s = Math.max(0, Math.round(ms / 1000)); return `${String((s / 60) | 0).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`; };
function vhsElapsedInTape() { return vhs.timer ? Math.min(TAPE_MS, performance.now() - vhs.t0) : vhs.frozen; }
function renderVHS() {
  const n = DATA.tapes.length;
  $("#qtTotal").textContent = fmtT(n * TAPE_MS);
  $("#qtMarks").innerHTML = DATA.tapes.slice(1).map((_, k) => `<i style="left:${((k + 1) / n) * 100}%"></i>`).join("");
  $("#qtChapters").innerHTML = DATA.tapes.map((t, k) =>
    `<li data-i="${k}"><span class="n">${fmtT(k * TAPE_MS)}</span><span class="t">${esc(t.role)}</span><span class="w">${esc(t.when)}</span></li>`).join("");
  $$("#qtChapters li").forEach((li) => li.addEventListener("click", () => { vhsGo(+li.dataset.i); $("#qtChapters").hidden = true; }));

  // scrubber: click / drag → jump to that chapter
  const scrub = $("#vhsTimeline");
  const seek = (e) => {
    const r = scrub.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
    const k = Math.min(n - 1, (p * n) | 0);
    if (k !== vhs.i) vhsGo(k);
  };
  scrub.addEventListener("pointerdown", (e) => { scrub.setPointerCapture(e.pointerId); seek(e); });
  scrub.addEventListener("pointermove", (e) => { if (e.buttons) seek(e); });

  // volume slider drives the SFX master gain; speaker icon = mute toggle
  const vol = $("#qtVol"), mute = $("#qtMute");
  const paintVol = () => vol.style.setProperty("--v", vol.value + "%");
  paintVol();
  vol.addEventListener("input", () => { paintVol(); SFX.volume(vol.value / 100); if (+vol.value > 0 && !SFX.on) $("#sfxToggle").click(); });
  mute.addEventListener("click", () => $("#sfxToggle").click());
  const syncMute = () => mute.classList.toggle("is-muted", !SFX.on);
  syncMute(); $("#sfxToggle").addEventListener("click", () => setTimeout(syncMute, 0));

  $$("[data-vhs]").forEach((b) => b.addEventListener("click", () => {
    const a = b.dataset.vhs;
    if (a === "play") vhsToggle();
    if (a === "ff") vhsGo((vhs.i + 1) % n);
    if (a === "rew") vhsGo((vhs.i - 1 + n) % n);
    if (a === "theme") cycleTheme();
    if (a === "list") $("#qtChapters").hidden = !$("#qtChapters").hidden;
  }));
  document.addEventListener("click", (e) => {
    if (!e.target.closest("#qtChapters, #qtListBtn")) $("#qtChapters").hidden = true;
  });

}
function vhsPaint() {
  const n = DATA.tapes.length;
  const p = (vhs.i + vhsElapsedInTape() / TAPE_MS) / n;
  $("#qtFill").style.width = (p * 100) + "%";
  $("#qtHead").style.left = (p * 100) + "%";
  $("#qtElapsed").textContent = fmtT(vhs.i * TAPE_MS + vhsElapsedInTape());
}
async function vhsGo(i) {
  vhs.i = i; vhs.t0 = performance.now(); vhs.frozen = 0;
  const gen = ++vhs.gen;              // cancel any in-flight typing from a previous chapter
  const alive = () => vhs.gen === gen;
  const t = DATA.tapes[i];
  const flash = $("#vhsTracking");
  if (!vhsPriming) SFX.clunk();
  if (!reduced) { flash.classList.remove("roll"); void flash.offsetWidth; flash.classList.add("roll"); }
  $("#vhsTape").textContent = `chapter ${i + 1} / ${DATA.tapes.length}`;
  const badge = $("#vhsLogo"), img = $("#vhsLogoImg");
  if (t.logo) { badge.hidden = false; badge.classList.remove("in"); void badge.offsetWidth; img.src = t.logo; img.alt = t.org; badge.classList.add("in"); }
  else badge.hidden = true;
  $$("#qtChapters li").forEach((li, k) => li.classList.toggle("cur", k === i));
  vhsPaint();
  const role = $("#vhsRole"), org = $("#vhsOrg"), when = $("#vhsWhen"), note = $("#vhsNote");
  role.textContent = ""; org.textContent = ""; when.textContent = ""; note.textContent = "";
  const inst = vhsPriming || currentApp?.id !== "experience";                 // the prime pass paints in one go, even after `reduced` is restored
  if (inst) role.append(t.role); else await typeInto(role, t.role, 18, alive);
  if (!alive()) return;
  org.textContent = "@ " + t.org;
  when.textContent = t.when;
  if (inst) note.append(t.note); else await typeInto(note, t.note, 6, alive);
  if (!alive()) return;

}
// Only the visible player needs a clock. Keep the position and play
// preference when switching apps or putting the browser in the background.
function syncMedia() {
  const experience = currentApp?.id === "experience" && !document.hidden;
  const playing = experience && vhs.playing && !reduced;
  if (!playing && vhs.timer) {
    vhs.frozen = vhsElapsedInTape();
    clearInterval(vhs.timer);
    vhs.timer = null;
  } else if (playing && !vhs.timer) {
    vhs.t0 = performance.now() - vhs.frozen;
    vhs.timer = setInterval(() => {
      if (vhsElapsedInTape() >= TAPE_MS) vhsGo((vhs.i + 1) % DATA.tapes.length);
      else vhsPaint();
    }, 200);
  }
  const projects = currentApp?.id === "projects" && !document.hidden;
  for (const video of $$("#projects video")) {
    if (!projects || reduced) {
      if (!video.paused) video.pause();
    } else if (video.matches(".folder__film, .fstage__film") && video.muted && video.loop) {
      video.play().catch(() => {});
    }
  }
}
document.addEventListener("visibilitychange", syncMedia);
function vhsSetPlaying(on) {
  vhs.playing = on;
  $(".qt").classList.toggle("is-paused", !on);
  $("#vhsMode").textContent = on ? "" : "❚❚ PAUSED";
  $("#vhsMode").classList.toggle("show", !on);
  syncMedia();
}
function vhsToggle() { vhsSetPlaying(!vhs.playing); }
let vhsStarted = false, vhsPriming = false, vhsPrimed = false;
// draw chapter one instantly, so the window is never a black pane while it flies in
function primeVHS() {
  if (vhsPrimed || vhsStarted) return;
  vhsPriming = true;
  try { vhsGo(0); } finally { vhsPriming = false; }
  vhsPrimed = true;
}
function startVHS() {
  if (vhsStarted) return; vhsStarted = true;
  vhsSetPlaying(true);
  if (!vhsPrimed) vhsGo(0);        // already painted by the prime pass, so don't wipe and retype it
}

/* ============================================================
   WINDOW DRAGGING, a small nudge, not a full window manager
   ============================================================ */
const DRAG_HANDLE = ".window__bar, .finder__toolbar, .chat__top";
const DRAG_LIMIT = 90;                                   // px in each direction
function windowDragging() {
  if (reduced) return;
  addEventListener("pointerdown", (e) => {
    if (e.button !== 0) return;
    const handle = e.target.closest(DRAG_HANDLE);
    if (!handle || e.target.closest("button, a, input, [contenteditable]")) return;
    const win = handle.closest(".window");
    if (!win || swapping) return;

    const x0 = e.clientX, y0 = e.clientY;
    const dx0 = parseFloat(win.style.getPropertyValue("--dx")) || 0;
    const dy0 = parseFloat(win.style.getPropertyValue("--dy")) || 0;
    let dx = dx0, dy = dy0, raf = 0, moved = false;
    const clamp = (v) => Math.max(-DRAG_LIMIT, Math.min(DRAG_LIMIT, v));
    const paint = () => {
      raf = 0;
      win.style.setProperty("--dx", dx + "px");
      win.style.setProperty("--dy", dy + "px");
    };
    const move = (ev) => {
      dx = clamp(dx0 + ev.clientX - x0);
      dy = clamp(dy0 + ev.clientY - y0);
      if (!moved && Math.hypot(ev.clientX - x0, ev.clientY - y0) > 3) { moved = true; win.classList.add("is-dragging"); }
      if (moved && !raf) raf = requestAnimationFrame(paint);
    };
    const up = () => {
      removeEventListener("pointermove", move);
      removeEventListener("pointerup", up);
      if (raf) { cancelAnimationFrame(raf); raf = 0; }
      if (moved) { paint(); SFX.clunk(); }               // land on the last position, not the last painted one
      win.classList.remove("is-dragging");
    };
    addEventListener("pointermove", move, { passive: true });
    addEventListener("pointerup", up, { passive: true });
  });
  // double-click the title bar to put a nudged window back
  addEventListener("dblclick", (e) => {
    const win = e.target.closest(DRAG_HANDLE)?.closest(".window");
    if (!win) return;
    win.style.removeProperty("--dx"); win.style.removeProperty("--dy");
  });
}

/* ============================================================
   DESKTOP, widgets, stage manager rail, mac clock
   ============================================================ */
const apps = [
    ["hero",       "terminal",    "$_", "#111827"],
    ["about",      "about.txt",   "▯", "#3b82f6"],
    ["skills",     "skills.sys",  "≣", "#22c55e"],
    ["experience", "work.mp4",    "▶", "#f97316"],
    ["projects",   "projects/",   "▤", "#0ea5e9"],
    ["honors",     "honors.md",   "★", "#eab308"],
    ["ask",        "ask.claude",  "✳", "#d97757"],
    ["contact",    "contact.net", "◍", "#8b5cf6"],
];
function renderDesktop() {
  const stage = $("#stage");
  stage.innerHTML = apps.map(([id, name, g, c]) => `
    <div class="stage__card" data-goto="${id}" style="--ac:${c}">
      <img class="stage__thumb" src="assets/previews/${id}.png" alt="" width="128" height="66">
      <div class="stage__app">${g}</div>
      <div class="stage__name">${name}</div>
    </div>`).join("");
  $$(".stage__card").forEach((c, i) => { c.style.setProperty("--i", i); c.addEventListener("click", () => stageSwap(c)); });
  const desk = $("#desktop");
  // Each switch renews the hold. Hovering a preview keeps it open indefinitely.
  let overRail = false, nearEdge = false, railTimer, holdUntil = 0;
  const sync = () => {
    clearTimeout(railTimer);
    const remaining = holdUntil - performance.now();
    stage.classList.toggle("is-open", overRail || nearEdge || swapping || remaining > 0);
    if (remaining > 0) railTimer = setTimeout(sync, Math.ceil(remaining));
  };
  desk.addEventListener("pointermove", (e) => {
    const near = e.clientX < 24;
    if (near !== nearEdge) { nearEdge = near; sync(); }
  }, { passive: true });
  desk.addEventListener("pointerleave", () => { nearEdge = false; sync(); });
  // Check scroll ownership once per gesture. Reading scrollHeight on every
  // momentum event forces layout while windows are moving.
  // A passive wheel event can arrive after the browser has already moved
  // the pane. Use its last reported position to detect a fresh edge gesture.
  const skillsPane = $("#skills .window__body");
  let skillsTop = skillsPane.scrollTop;
  skillsPane.addEventListener("scroll", () => { skillsTop = skillsPane.scrollTop; }, { passive: true });
  const innerOwnsScroll = (el, dir) => {
    for (let n = el; n && n !== desk && n !== document.body; n = n.parentElement) {
      const limit = n.scrollHeight - n.clientHeight;
      if (limit <= 1 || !/auto|scroll/.test(getComputedStyle(n).overflowY)) continue;
      // On short displays, let a new gesture leave Skills at either end.
      // Never transfer a gesture that started while reading the panel.
      if (n === skillsPane) {
        return dir < 0 ? skillsTop > 1 : skillsTop < limit - 1;
      }
      return true;
    }
    return false;
  };
  // one place that decides what "next" means, shared by wheel and touch
  const step = (dir) => {
    if (currentApp?.id === "experience") {                                // in the video, walk the chapters first
      const n = DATA.tapes.length, k = vhs.i + dir;
      if (k >= 0 && k < n) { vhsGo(k); return true; }
    }
    const order = apps.map((a) => a[0]), k = order.indexOf(currentApp?.id ?? "hero");
    showApp(order[(k + dir + order.length) % order.length], { useRail: true });
    return false;
  };
  // A short pause or a direction reversal starts a new gesture. Ignore
  // the decaying tail of a trackpad flick without a one-second lockout.
  let distance = 0, lastWheel = -Infinity, direction = 0;
  let localScroll = false, steppedAt = null;
  addEventListener("wheel", e => {
    if (e.ctrlKey || !e.deltaY || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
    const now = performance.now(), sign = Math.sign(e.deltaY);
    const delta = Math.abs(e.deltaY) * (e.deltaMode === 1 ? 20 : e.deltaMode === 2 ? innerHeight : 1);
    if (now - lastWheel > 130 || sign !== direction) {
      direction = sign;
      distance = 0;
      steppedAt = null;
      localScroll = innerOwnsScroll(e.target, sign);
    }
    lastWheel = now;
    if (localScroll) return;
    // A wheel held at speed can keep moving through apps. A fading tail
    // cannot start another switch, even if it lasts longer than the slide.
    if (steppedAt !== null) {
      if (now - steppedAt < 430 || delta < 24) return;
      steppedAt = null;
      distance = 0;
      localScroll = innerOwnsScroll(e.target, sign);
      if (localScroll) return;
    }
    distance += delta;
    if (distance < 36) return;
    steppedAt = now;
    if (swapping) queuedStep = () => step(sign);
    else step(sign);
  }, { passive: true });

  // Touch screens use the same app order and scroll ownership rules.
  let sy = 0, sx = 0, st = 0, sEl = null, canScrollUp = false, canScrollDown = false;
  addEventListener("touchstart", (e) => {
    if (e.touches.length !== 1) { st = -Infinity; return; }
    const t = e.touches[0]; sy = t.clientY; sx = t.clientX; st = performance.now(); sEl = e.target;
    canScrollUp = innerOwnsScroll(sEl, -1);
    canScrollDown = innerOwnsScroll(sEl, 1);
  }, { passive: true });
  addEventListener("touchend", (e) => {
    const t = e.changedTouches[0], dy = t.clientY - sy, dx = t.clientX - sx;
    if (performance.now() - st > 700 || e.touches.length) return;
    if (Math.abs(dy) < 55 || Math.abs(dx) > Math.abs(dy) * 0.8) return;   // must be a deliberate vertical flick
    if (sEl?.closest(".dock, .stage")) return;
    const dir = dy < 0 ? 1 : -1;
    if (dir < 0 ? canScrollUp : canScrollDown) return;
    if (swapping) queuedStep = () => step(dir);
    else step(dir);
  }, { passive: true });
  stage.addEventListener("pointerenter", () => { overRail = true; sync(); });
  stage.addEventListener("pointerleave", () => {
    overRail = false;
    holdUntil = Math.max(holdUntil, performance.now() + 350);
    sync();
  });
  holdRail = () => {
    holdUntil = performance.now() + 1400;
    sync();
  };
  // mac clock
  const tick = () => { $("#macClock").textContent = new Date().toLocaleString("en-US", { weekday: "short", month: "short", day: "numeric", hour: "numeric", minute: "2-digit" }).replace(",", ""); };
  tick(); setInterval(tick, 30000);
}

// Both windows travel through the same thumbnail bounds. Crossfade into
// the static preview before retiring the real window, even on slower frames.
let swapping = false, queuedStep = null, holdRail;
async function stageSwap(card) {
  if (swapping) { queuedStep = () => showApp(card.dataset.goto, { useRail: true }); return; }
  finishSlide();
  const target = document.getElementById(card.dataset.goto);
  if (reduced || !currentApp || !card.offsetWidth) return activate(target);
  swapping = true;
  monitor.stop();
  SFX.whoosh();
  const stage = $("#stage"), curCard = $(`.stage__card[data-goto="${currentApp.id}"]`);
  const cur = $(".window", currentApp), win = $(".window", target);
  const thumb = $(".stage__thumb", curCard);
  stage.insertBefore(curCard, card);
  card.classList.add("is-active");
  curCard.classList.remove("is-active");
  curCard.classList.add("is-landing");
  stage.classList.add("is-open");
  target.classList.add("is-on");
  $(".shortcuts").inert = $("#tower").inert = target.id !== "hero";
  syncDock(target.id);

  // Use layout offsets so the rail's rotation and hover effects never
  // change the destination. Include the thumbnail's one-pixel border.
  cur.classList.add("is-parking");
  win.classList.add("is-flying");
  cur.style.transformOrigin = win.style.transformOrigin = "0 0";
  const rail = stage.getBoundingClientRect();
  const x = rail.left + curCard.offsetLeft + thumb.offsetLeft + thumb.clientLeft;
  const y = rail.top + curCard.offsetTop + thumb.offsetTop + thumb.clientTop;
  const { style } = cur;
  const dx = parseFloat(style.getPropertyValue("--dx")) || 0;
  const dy = parseFloat(style.getPropertyValue("--dy")) || 0;
  const css = getComputedStyle(stage);
  const perspective = css.getPropertyValue("--persp").trim();
  const tilt = css.getPropertyValue("--tilt").trim();
  const full = (x, y) => `translate(${x}px, ${y}px) perspective(${perspective}) rotateY(0deg) scale(1, 1)`;
  const small = (el, dx, dy) => {
    const r = el.getBoundingClientRect();
    return `translate(${x - r.left + dx}px, ${y - r.top + dy}px) perspective(${perspective}) rotateY(${tilt}) scale(${thumb.clientWidth / r.width}, ${thumb.clientHeight / r.height})`;
  };
  const duration = 380;
  const timing = { duration, easing: "cubic-bezier(.28,.55,.2,1)", fill: "both" };
  // Resolve geometry once before starting any animations.
  const end = small(cur, dx, dy), start = small(win, 0, 0);
  const animations = [
    cur.animate([{ transform: full(dx, dy) }, { transform: end }], timing),
    win.animate([{ transform: start }, { transform: full(0, 0) }], timing),
    thumb.animate([{ opacity: 0 }, { opacity: 1 }], { delay: duration - 100, duration: 100, fill: "both" }),
    cur.animate([{ opacity: 1 }, { opacity: 0 }], { delay: duration - 70, duration: 70, fill: "both" })
  ];
  await Promise.allSettled(animations.map(animation => animation.finished));
  activate(target);
  animations.forEach(animation => animation.cancel());
  win.classList.remove("is-flying");
  cur.classList.remove("is-parking");
  cur.style.transformOrigin = win.style.transformOrigin = "";
  cur.style.removeProperty("--dx"); cur.style.removeProperty("--dy");
  curCard.classList.remove("is-landing");
  swapping = false;
  holdRail();
  const pending = queuedStep;
  queuedStep = null;
  pending?.();
  if (currentApp.id === "skills") syncGraph();
}

/* ============================================================
   ASK, Claude-style chat over the same data
   ============================================================ */
// bodies are written with hard wraps; join single newlines so the text reflows to the pane
const flow = (t) => t.replace(/(?<!\n)\n(?!\n)/g, " ");
const demoLabel = (u) => /youtu\.?be/.test(u) ? "▶ watch the demo on youtube" : "↗ try it live";
function chatAnswer(q) {
  const t = q.toLowerCase(), c = DATA.contact;
  const li = (a) => `<ul>${a.map((x) => `<li>${x}</li>`).join("")}</ul>`;
  if (/project|built|build|made|ship/.test(t))
    return `<p>what he's built so far:</p>` + li(DATA.projects.map((p) =>
      `<b>${esc(p.name)}</b> <i>(${esc(p.tag)})</i>, ${esc(flow(p.body).split(/(?<=\.)\s/)[0])}${p.link ? ` <a href="${esc(p.link)}" target="_blank" rel="noopener">repo ↗</a>` : ""}${p.demo ? ` <a href="${esc(p.demo)}" target="_blank" rel="noopener">demo ↗</a>` : ""}`)) +
      `<p>ask about any of them, or open the <a href="#projects" data-goto="projects">projects folder</a>.</p>`;
  if (/skill|stack|language|tool|know|tech/.test(t))
    return `<p>what he works with:</p>` + li(DATA.skills.map((k) => `<b>${esc(k.g)}</b>, ${esc(k.v)}`));
  if (/honor|award|won|win|achiev|rank|eagle|hackutd|spacetimedb/.test(t))
    return `<p>a few things he's earned:</p>` + li(DATA.honors.map((h) => `<b>${esc(h.b)}</b>, ${esc(h.s)}`));
  if (/work|experience|job|intern|research|teach|icode|algoverse/.test(t))
    return `<p>where he's worked and studied:</p>` + li(DATA.tapes.map((x) => `<b>${esc(x.role)}</b> @ ${esc(x.org)} <i>(${esc(x.when)})</i><br>${esc(x.note)}`));
  if (/contact|email|reach|linkedin|instagram|github|hire|message/.test(t))
    return `<p>email is the fastest way to reach him:</p>` + li([
      `email, <a href="mailto:${c.email}">${c.email}</a>`,
      `linkedin, <a href="${c.linkedin}" target="_blank" rel="noopener">${c.linkedin.replace("https://www.", "")}</a>`,
      `github, <a href="${c.github}" target="_blank" rel="noopener">${c.github.replace("https://", "")}</a>`,
      `instagram, <a href="${c.instagram}" target="_blank" rel="noopener">${c.instagram.replace("https://www.", "").replace(/\/$/, "")}</a>`]);
  if (/who|about|ainesh|yourself|intro|school|berkeley/.test(t))
    return `<p>ainesh is a computer science student at <b>uc berkeley</b> (college of computing, data science & society, class of 2029). before that he was in cypress, tx, where he finished high school second in a class of 921.</p><p>${esc(DATA.tagline)}</p><p>he's currently <b>looking for summer internships</b>.</p>`;
  if (/hi|hello|hey|yo\b/.test(t))
    return `<p>hey. i'm a small claude that only knows about ainesh. ask about his <b>projects</b>, <b>skills</b>, <b>experience</b>, <b>honors</b>, or how to <b>reach him</b>.</p>`;
  return `<p>i only know about ainesh. try his <b>projects</b>, <b>skills</b>, <b>experience</b>, <b>honors</b>, or how to <b>reach him</b>.</p>`;
}
let chatBusy = false;
async function chatSend(q) {
  q = (q || "").trim(); if (!q || chatBusy) return; chatBusy = true;
  const wrap = $("#chatMsgs"), scroll = $("#chatScroll");
  wrap.insertAdjacentHTML("beforeend", `<div class="msg msg--user"><div class="msg__body">${esc(q)}</div></div>`);
  const ai = document.createElement("div"); ai.className = "msg msg--ai msg--typing";
  ai.innerHTML = `<div class="msg__ico">✳</div><div class="msg__body"></div>`;
  wrap.append(ai); scroll.scrollTop = scroll.scrollHeight;
  await sleep(reduced ? 0 : 450);
  const html = chatAnswer(q), body = $(".msg__body", ai);
  if (reduced) body.innerHTML = html;
  else {
    // stream: reveal the rendered HTML word by word via a hidden template
    const tmp = document.createElement("div"); tmp.innerHTML = html;
    const text = tmp.textContent; let shown = 0;
    while (shown < text.length) {
      shown += 1 + Math.floor(Math.random() * 2);
      body.textContent = text.slice(0, shown); scroll.scrollTop = scroll.scrollHeight;
      await sleep(24);
    }
    body.innerHTML = html;
  }
  ai.classList.remove("msg--typing"); scroll.scrollTop = scroll.scrollHeight;
  $$("a[data-goto]", body).forEach((a) => a.addEventListener("click", (e) => { e.preventDefault(); goto(a.dataset.goto); }));
  chatBusy = false;
}
function renderChat() {
  $("#chatScroll").innerHTML = `<div class="chat__msgs" id="chatMsgs"></div>`;
  $("#chatForm").addEventListener("submit", (e) => { e.preventDefault(); const i = $("#chatInput"); const q = i.value; i.value = ""; chatSend(q); });
  $$("[data-ask]").forEach((li) => li.addEventListener("click", () => { $("#chatInput").value = ""; chatSend(li.dataset.ask); }));
  $("#chatShare").addEventListener("click", () => goto("contact"));
  $("#chatNew")?.addEventListener("click", () => { $("#chatMsgs").innerHTML = ""; chatSend("hi"); });
}
let chatStarted = false;
async function startChat() {
  if (chatStarted) return; chatStarted = true;
  await chatSend("who is ainesh?");
  await chatSend("what has he won?");
}

/* ============================================================
   FINDER
   ============================================================ */
const TAG_COLORS = { swift: "#ff8f5a", typescript: "#5fb0ff", python: "#ffd75a", java: "#ff6b6b", default: "#b58cff" };
const tagKey = (p) => (p.tag.split(/[\s/·]+/)[0] || "").toLowerCase();
function renderFinder() {
  const grid = $("#finderGrid"), preview = $("#finderPreview"), status = $("#finderCount");
  const P = DATA.projects;
  let sel = -1, tagFilter = null, query = "";

  const GH_MARK = `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.36 1.09 2.94.83.09-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.95 0-1.09.39-1.99 1.03-2.69-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.03A9.5 9.5 0 0 1 12 6.8c.85 0 1.71.12 2.51.35 1.91-1.3 2.75-1.03 2.75-1.03.55 1.38.2 2.4.1 2.65.64.7 1.03 1.6 1.03 2.69 0 3.85-2.34 4.7-4.57 4.95.36.31.68.92.68 1.85v2.75c0 .26.18.58.69.48A10 10 0 0 0 12 2z"/></svg>`;
  // linked folders wear a small github badge, so "double-click me" is discoverable
  const folderIco = (cls = "folder__ico", linked = false, loop = "") =>
    `<div class="${cls}${loop ? " has-film" : ""}"><i></i>${loop ? `<video class="folder__film" src="${esc(loop)}" ${reduced ? "controls" : currentApp?.id === "projects" ? "autoplay" : ""} loop muted playsinline preload="none" tabindex="-1" aria-hidden="true"></video>` : ""}${linked ? `<span class="folder__badge" title="double-click to open on github">${GH_MARK}</span>` : ""}</div>`;
  // a project can carry screenshots and demo clips; videos stay unloaded until clicked
  const mediaHTML = (p, only) => {
    const list = (p.media || []).filter((m) => !only || m.type === only);
    return !list.length ? "" : `<div class="finder__media">${list.map((m) => m.type === "video"
    ? `<figure class="finder__shot"><video src="${esc(m.src)}" poster="${esc(m.poster || "")}" preload="none" controls muted loop playsinline></video><figcaption>${esc(m.cap)}</figcaption></figure>`
    : `<figure class="finder__shot"><img src="${esc(m.src)}" alt="${esc(m.cap)}" loading="lazy" /><figcaption>${esc(m.cap)}</figcaption></figure>`).join("")}</div>`;
  };

  grid.innerHTML = P.map((p, i) => `
    <button class="folder${p.link ? " has-repo" : ""}" data-i="${i}" style="--i:${i}"${p.link ? ` data-link="${esc(p.link)}" title="double-click to open on github"` : ""}>
      ${folderIco("folder__ico", !!p.link, p.loop)}
      <div class="folder__name">${esc(p.name)}</div>
      <div class="folder__tag">${p.media && p.media.length ? "▶ " : ""}${esc(p.tag)}</div>
    </button>`).join("");

  // sidebar tags = unique first word of each project tag
  const tags = [...new Set(P.map(tagKey))];
  $("#finderTags").innerHTML = tags.map((t) =>
    `<li data-tag="${esc(t)}" style="--tc:${TAG_COLORS[t] || TAG_COLORS.default}"><i></i>${esc(t)}</li>`).join("");

  const visible = () => P.map((p, i) => i).filter((i) =>
    (!tagFilter || tagKey(P[i]) === tagFilter) &&
    (!query || (P[i].name + " " + P[i].tag + " " + P[i].meta).toLowerCase().includes(query)));
  const applyFilter = () => {
    const v = visible();
    $$(".folder", grid).forEach((f) => f.classList.toggle("is-hidden", !v.includes(+f.dataset.i)));
    status.textContent = `${v.length} of ${P.length} items` + (sel >= 0 && v.includes(sel) ? ", 1 selected" : "");
    $$("#finderTags li").forEach((li) => li.classList.toggle("cur", li.dataset.tag === tagFilter));
    if (v.length && !v.includes(sel)) open(v[0]);
  };

  let typing = 0;
  // a project can be browsed as a folder grid, or opened: the clip takes over the
  // grid pane and the notes stay beside it, the way a finder window drills in
  const stage = $("#finderStage"), subs = $("#finderSubs"), subsHost = $(".finder__subs-host");
  const finder = grid.closest(".finder");
  let detail = false;

  subs.innerHTML = P.map((p, i) =>
    `<li data-sub="${i}" style="--i:${i}"><span class="finder__subico">${p.loop ? "▶" : "▸"}</span>${esc(p.name)}</li>`).join("");

  /* ---- opening animation -------------------------------------------------
     the folder flies into the slot the clip lands in, the rest of the grid
     scatters, and the sidebar drops the sibling list in behind it ---------- */
  const EASE = "cubic-bezier(.22,.9,.26,1)";
  let seq = 0;                                        // cancels a half-finished transition

  const fly = (folder, target, reverse) => {
    const icon = folder && $(".folder__ico", folder);
    if (reduced || !icon || !target || !icon.animate) return;
    const a = icon.getBoundingClientRect(), b = target.getBoundingClientRect();
    if (!a.width || !b.width) return;
    const ghost = icon.cloneNode(true);
    ghost.classList.add("folder__ghost");
    Object.assign(ghost.style, { position: "fixed", left: `${a.left}px`, top: `${a.top}px`, width: `${a.width}px`, height: `${a.height}px`, margin: "0", zIndex: "9999", pointerEvents: "none", transformOrigin: "0 0" });
    document.body.append(ghost);
    const grow = { transform: `translate(${b.left - a.left}px, ${b.top - a.top}px) scale(${b.width / a.width}, ${b.height / a.height})` };
    const sit = { transform: "translate(0,0) scale(1,1)" };
    const anim = ghost.animate(
      reverse ? [{ ...grow, opacity: .9 }, { ...sit, opacity: 0 }]
              : [{ ...sit, opacity: 1 }, { ...grow, opacity: 0 }],
      { duration: reverse ? 320 : 380, easing: EASE, fill: "both" });
    if (anim.finished) anim.finished.then(() => ghost.remove(), () => ghost.remove());
    else setTimeout(() => ghost.remove(), 420);
  };

  const scatter = (out) => {
    if (reduced || !grid.animate) return;
    const cards = $$(".folder", grid).filter((f) => !f.classList.contains("is-hidden"));
    cards.forEach((f, k) => f.animate(
      out ? [{ opacity: 1, transform: "none" }, { opacity: 0, transform: "translateY(14px) scale(.9)" }]
          : [{ opacity: 0, transform: "translateY(14px) scale(.94)" }, { opacity: 1, transform: "none" }],
      { duration: out ? 230 : 300, delay: k * 18, easing: EASE, fill: "both" }));
  };

  // projects with no recording get a quick look at the repo instead: what is in it,
  // and what it is written in, straight from github
  const lookHTML = (p) => `<div class="look">
      <div class="look__pane look__tree">
        <div class="look__h">~/ainesh/projects/${esc(p.name.toLowerCase().replace(/\s+/g, "-"))}</div>
        <ul>${p.look.tree.map((f) => {
          const depth = (f.match(/^\s*/) || [""])[0].length / 2, n = f.trim(), dir = n.endsWith("/");
          return `<li style="--d:${depth}"><i>${dir ? "▸" : "·"}</i>${esc(dir ? n.slice(0, -1) : n)}</li>`;
        }).join("")}</ul>
      </div>
      <div class="look__pane">
        <div class="look__h">written in</div>
        <ul class="look__langs">${p.look.langs.map(([n, pct], i) =>
          `<li style="--i:${i}"><span>${esc(n)}</span><b>${pct}%</b><i style="--w:${pct}%"></i></li>`).join("")}</ul>
        <div class="look__h look__h--2">at a glance</div>
        <dl class="look__stats">${p.look.stats.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>
      </div>
    </div>`;

  const stageHTML = (p) => {
    const vid = (p.media || []).find((m) => m.type === "video");
    const shot = (p.media || []).find((m) => m.type === "image");
    const art = vid
      ? `<video class="fstage__film" src="${esc(vid.src)}" poster="${esc(vid.poster || "")}" ${reduced ? "" : "autoplay"} loop muted playsinline controls preload="metadata"></video>`
      : shot ? `<img class="fstage__film" src="${esc(shot.src)}" alt="${esc(shot.cap)}" />`
      : p.look ? lookHTML(p)
      : `<div class="fstage__empty">${folderIco("folder__ico finder__bigico", !!p.link)}<p>no clip for this one yet</p></div>`;
    const cap = vid ? vid.cap : shot ? shot.cap : p.look ? "no recording of this one, so here is what is actually in the repo" : "";
    return `<div class="fstage__head">
        <button class="fstage__back" type="button">‹ projects</button>
        <span class="fstage__name">${esc(p.name)}</span>
        <span class="fstage__meta">${esc(p.tag)} · ${esc(p.meta)}</span>
      </div>
      <div class="fstage__art">${art}${vid ? `<button class="fstage__fs" type="button" title="full screen">⤢ full screen</button>` : ""}</div>
      ${cap ? `<p class="fstage__cap">${esc(cap)}</p>` : ""}
      <div class="fstage__links">${p.demo ? `<a href="${esc(p.demo)}" target="_blank" rel="noopener">${demoLabel(p.demo)}</a>` : ""}${p.link ? `<a class="finder__repo" href="${esc(p.link)}" target="_blank" rel="noopener">${GH_MARK}open source →</a>` : ""}</div>`;
  };

  const renderStage = (p) => {
    stage.innerHTML = stageHTML(p);
    $(".fstage__back", stage).addEventListener("click", exit);
    const film = $("video.fstage__film", stage), fsBtn = $(".fstage__fs", stage);
    if (film && fsBtn) fsBtn.addEventListener("click", () => {
      film.muted = false; film.loop = false;
      (film.requestFullscreen || film.webkitEnterFullscreen || film.webkitRequestFullscreen).call(film);
      film.play().catch(() => {});
    });
    if (film) film.addEventListener("dblclick", () => fsBtn && fsBtn.click());
  };

  function enter(i) {
    const run = ++seq, was = detail, folder = $(`.folder[data-i="${i}"]`, grid);
    detail = true;
    finder.classList.add("is-detail");
    subsHost.hidden = false;
    stage.hidden = false;
    renderStage(P[i]);
    $$("li", subs).forEach((li) => li.classList.toggle("cur", +li.dataset.sub === i));
    $("#finderTitle").textContent = `projects / ${P[i].name}`;
    open(i);
    if (!was) {                                        // coming from the grid: fly the folder in
      scatter(true);
      fly(folder, $(".fstage__art", stage) || stage, false);
      stage.classList.add("is-arriving");
      setTimeout(() => { if (run === seq) { grid.hidden = true; stage.classList.remove("is-arriving"); } }, 420);
    } else {                                            // switching projects: just cut to the new one
      stage.classList.remove("is-arriving"); void stage.offsetWidth; stage.classList.add("is-arriving");
      setTimeout(() => { if (run === seq) stage.classList.remove("is-arriving"); }, 420);
    }
  }
  function exit() {
    if (!detail) return;
    const run = ++seq, folder = $(`.folder[data-i="${sel}"]`, grid);
    detail = false;
    finder.classList.remove("is-detail");
    grid.hidden = false;
    subsHost.hidden = true;
    stage.classList.add("is-leaving");
    scatter(false);
    fly(folder, $(".fstage__art", stage) || stage, true);
    $("#finderTitle").textContent = "projects";
    if (sel >= 0) open(sel);
    setTimeout(() => {
      if (run !== seq) return;
      stage.hidden = true; stage.classList.remove("is-leaving");
      stage.innerHTML = "";                             // stops the clip, frees the decoder
    }, reduced ? 0 : 280);
  }

  const open = async (i) => {
    const p = P[i]; sel = i;
    $$(".folder", grid).forEach((f) => f.classList.toggle("is-sel", +f.dataset.i === i));
    $$("li", subs).forEach((li) => li.classList.toggle("cur", detail && +li.dataset.sub === i));
    status.textContent = `${visible().length} of ${P.length} items, 1 selected`;
    const run = ++typing;
    // while a project is open the stage carries the clip, so the notes pane is only notes
    const head = detail
      ? ""
      : p.loop
        ? `<div class="finder__filmwrap">${folderIco("folder__ico finder__bigico", !!p.link, p.loop)}<button class="finder__fs" type="button" title="full screen">⤢ full screen</button></div>`
        : folderIco("folder__ico finder__bigico", !!p.link);
    preview.innerHTML = `${head}<h3>${esc(p.name)}</h3><div class="sub">${esc(p.tag)} · ${esc(p.meta)}</div>${detail ? mediaHTML(p, "image") : mediaHTML(p)}<pre></pre>${p.demo ? `<a class="finder__demo" href="${esc(p.demo)}" target="_blank" rel="noopener">${demoLabel(p.demo)}</a>` : ""}${p.link ? `<a class="finder__repo" href="${esc(p.link)}" target="_blank" rel="noopener">${GH_MARK}open source →</a>${detail ? "" : `<p class="finder__dbl">click the folder to open it, double-click for the repo</p>`}` : ""}
      <div class="finder__kv"><span>Kind</span><span>Folder</span><span>Tags</span><span>${esc(tagKey(p))}</span><span>Where</span><span>~/ainesh/projects/${esc(p.name.toLowerCase().replace(/\s+/g, "-"))}</span></div>`;
    const fs = $(".finder__fs", preview), film = $(".folder__film", preview);
    if (fs && film) {
      const full = (p.media || []).find((m) => m.type === "video");
      const goFull = () => {
        // show the full-resolution cut full screen, with sound and controls, then put the loop back
        if (full && film.dataset.src !== full.src) { film.dataset.src = full.src; film.src = full.src; }
        film.muted = false; film.controls = true; film.loop = false; film.currentTime = 0;
        document.addEventListener("fullscreenchange", restore);
        (film.requestFullscreen || film.webkitEnterFullscreen || film.webkitRequestFullscreen).call(film);
        film.play().catch(() => {});
      };
      fs.addEventListener("click", goFull);
      film.addEventListener("dblclick", goFull);
      const restore = () => {
        if (document.fullscreenElement) return;
        document.removeEventListener("fullscreenchange", restore);
        film.controls = !!reduced; film.muted = true; film.loop = true;
        if (film.src !== new URL(p.loop, location.href).href) { film.src = p.loop; delete film.dataset.src; }
        if (!reduced) film.play().catch(() => {});
      };
    }
    const pre = $("pre", preview);
    const body = flow(p.body);
    if (reduced) { pre.textContent = body; return; }
    const start = performance.now();
    const reveal = now => {
      if (run !== typing) return;
      const count = currentApp?.id === "projects" ? Math.ceil((now - start) / 5) : body.length;
      pre.textContent = body.slice(0, Math.max(0, count));
      if (count < body.length) requestAnimationFrame(reveal);
    };
    requestAnimationFrame(reveal);
  };
  $$("li", subs).forEach((li) => li.addEventListener("click", () => enter(+li.dataset.sub)));
  stage.addEventListener("keydown", (e) => { if (e.key === "Escape") exit(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && detail && !document.fullscreenElement) exit(); });

  const step = (d) => {
    const v = visible(); if (!v.length) return;
    const k = v.indexOf(sel), next = v[(k + d + v.length) % v.length];
    detail ? enter(next) : open(next);
  };

  const openRepo = (i) => {
    const p = P[i];
    if (p && p.link) { window.open(p.link, "_blank", "noopener"); flash("opening " + p.link.replace("https://", "") + " ..."); }
    else flash("no public repo for " + (p ? p.name : "this one"));
  };
  let flashT = 0;
  const flash = (msg) => {
    status.textContent = msg;
    clearTimeout(flashT);
    flashT = setTimeout(() => { status.textContent = `${visible().length} of ${P.length} items` + (sel >= 0 ? ", 1 selected" : ""); }, 2200);
  };
  $$(".folder", grid).forEach((f) => {
    const i = +f.dataset.i;
    f.addEventListener("click", () => enter(i));
    f.addEventListener("dblclick", (e) => { e.preventDefault(); openRepo(i); });
    // keyboard parity: the folder is a button, so enter/space should do the same thing
    f.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); enter(i); } });
  });
  $("#finderBack").addEventListener("click", () => step(-1));
  $("#finderFwd").addEventListener("click", () => step(1));
  $("#finderSearch").addEventListener("input", (e) => { exit(); query = e.target.value.trim().toLowerCase(); applyFilter(); });
  $$("#finderTags li").forEach((li) => li.addEventListener("click", () => { exit(); tagFilter = tagFilter === li.dataset.tag ? null : li.dataset.tag; applyFilter(); }));
  $$("[data-fnav]").forEach((li) => li.addEventListener("click", () => {
    $$("[data-fnav]").forEach((x) => x.classList.toggle("cur", x === li));
    $("#finderTitle").textContent = li.textContent.replace("☁", "").trim();
    if (li.dataset.fnav === "projects") { exit(); tagFilter = null; query = ""; $("#finderSearch").value = ""; applyFilter(); }
    else { // every other "place" just shows an empty folder
      $$(".folder", grid).forEach((f) => f.classList.add("is-hidden"));
      status.textContent = "0 items";
      preview.innerHTML = `<p class="finder__hint">nothing here, try <b>projects</b></p>`;
    }
  }));
  $("#finderShare").addEventListener("click", () => { const p = P[sel]; if (p && p.link) window.open(p.link, "_blank", "noopener"); });
  status.textContent = `${P.length} items · click a folder to open it`;
  window.__openProject = enter;
  return () => open(0);
}

/* ============================================================
   TROPHIES / NET / TICKER
   ============================================================ */
function renderTrophies() {
  $("#honorsTotal").textContent = DATA.honors.length;
  $("#trophies").innerHTML = DATA.honors.map((h, i) => `
    <article class="trophy" style="--i:${i}; --tc:${h.c}">
      <span class="trophy__medal">${esc(h.ico)}</span>
      <span class="trophy__body">
        <span class="trophy__tag">${esc(h.tag)}</span>
        <b>${esc(h.b)}</b>
        <span class="trophy__org">${esc(h.s)}</span>
        ${h.note ? `<p class="trophy__note">${esc(h.note)}</p>` : ""}
      </span>
    </article>`).join("");
}
// the ring fills and the counter ticks up the first time honors.md is opened
let ringDone = false;
function runHonorsRing() {
  if (ringDone) return; ringDone = true;
  const ring = $("#honorsRing"), out = $("#honorsCount"), n = DATA.honors.length;
  if (reduced) { ring.style.setProperty("--p", 100); out.textContent = n; return; }
  let k = 0;
  const step = () => {
    k++; out.textContent = k; ring.style.setProperty("--p", (k / n) * 100); SFX.key();
    if (k < n) setTimeout(step, 260);
  };
  setTimeout(step, 450);
}
let netDone = false;
async function runNet() {
  if (netDone) return; netDone = true;
  const s = $("#netStatus"), c = DATA.contact;
  const fast = reduced;
  if (!fast) SFX.dial();
  for (const l of [
    "$ ./connect --host ainesh",
    "dialing ...",
    "handshake ... negotiating ... 56000 bps",
    "CONNECTED. fastest response: email.",
  ]) { if (fast) s.append(l + "\n"); else await typeInto(s, l + "\n", 11); }
  $("#netLed").classList.add("ok");
  $("#netLabel").textContent = "connected";
  const rows = [
    ["mail", `mailto:${c.email}`, c.email],
    ["github", c.github, c.github.replace("https://", "")],
    ["linkedin", c.linkedin, c.linkedin.replace("https://www.", "")],
    ["instagram", c.instagram, c.instagram.replace("https://www.", "").replace(/\/$/, "")],
  ];
  $("#ports").innerHTML = rows.map(([k, href, label], i) =>
    `<li style="--i:${i}"><a href="${esc(href)}"${href.startsWith("mailto") ? "" : ' target="_blank" rel="noopener"'}><span class="jack"></span><span class="pk">${k}</span>${esc(label)}</a></li>`).join("");
}
function renderDock() {
  const labels = ["Terminal", "About", "Skills", "Work", "Projects", "Honors", "Ask AI", "Contact"];
  $("#dockInner").innerHTML = apps.map(([id], i) => `
    <button class="dock__item" data-app="${id}" data-goto="${id}">
      <img src="assets/icons/${id}.svg" alt="">${labels[i]}
    </button>`).join("");
}
const opened = new Set(["hero"]);                          // apps the visitor has actually opened
function syncDock(id) {
  opened.add(id);
  const index = apps.findIndex(([key]) => key === id);
  $("#dockInner").style.setProperty("--selection", index * 100 + "%");
  $$(".dock__item[data-app]").forEach((b) => {
    b.classList.toggle("is-open", opened.has(b.dataset.app));
    b.classList.toggle("is-active", b.dataset.app === id);
  });
}

/* ============================================================
   SCREEN SWITCHER, snap scroll, one app at a time
   ============================================================ */
const started = {};
let lastScreen = null;
function activate(screen, sliding = false) {
  $$(".screen").forEach((s) => s.classList.toggle("is-on", s === screen));
  const id = screen.id;
  currentApp = screen;
  $(".shortcuts").inert = $("#tower").inert = id !== "hero";
  syncDock(id);
  if (sliding) monitor.stop();
  else syncGraph();
  syncMedia();
  if (id === "honors") runHonorsRing();
  $$(".stage__card").forEach((c) => c.classList.toggle("is-active", c.dataset.goto === id));
  $$(".menubar [data-goto], .dock [data-goto]").forEach(button => {
    button.setAttribute("aria-current", button.dataset.goto === id ? "page" : "false");
  });
  if (lastScreen && lastScreen !== screen) { SFX.whoosh(); SFX.open(); }
  if (id === "about" && lastScreen !== screen) typeAbout();
  else if (id !== "about") stopAbout();
  lastScreen = screen;

  if (!started[id]) {
    started[id] = true;
    if (id === "hero") shell();
    if (id === "ask") startChat();
    if (id === "skills") $$("#skills h2.decode").forEach(decodeTo);
    if (id === "experience") startVHS();
    if (id === "projects") window.__openFirstProject?.();
    if (id === "honors") { $$("#honors h2.decode").forEach(decodeTo); setTimeout(() => SFX.ding(), 500); }
    if (id === "contact") runNet();
  }
}
// pre-render the typewriter-style apps once (instantly) so a swapped-in window is never blank
function primeApps() {
  const was = reduced; reduced = true;
  try {
    started.skills = true; $$("#skills h2.decode").forEach(decodeTo);
    started.projects = true; window.__openFirstProject?.();
    started.honors = true; $$("#honors h2.decode").forEach(decodeTo);
    started.contact = true; runNet();
    primeVHS();
  } finally { reduced = was; }
}
let currentApp = null;
// Slide the screen wrappers so window dragging and the preview rail can
// keep using their own transforms. A second tap can reverse a slide in flight.
let slide = null;
function finishSlide() {
  if (!slide) return;
  const { previous, incoming, outgoing } = slide;
  slide = null;
  incoming.cancel();
  outgoing.cancel();
  previous.classList.remove("is-off");
  previous.inert = false;
}
function showApp(id, { useRail = false } = {}) {
  const next = document.getElementById(id);
  if (!next) return;
  if (swapping) { queuedStep = () => showApp(id, { useRail }); return; }
  if (next === currentApp) return;
  const card = $(`.stage__card[data-goto="${id}"]`);
  // Scrolling can open the rail. Narrow layouts have no thumbnails to fly from.
  if (currentApp && !reduced && useRail && card?.offsetWidth) {
    return stageSwap(card);
  }
  const previous = currentApp;
  if (!previous || reduced) {
    finishSlide();
    activate(next);
    return;
  }

  const position = screen => apps.findIndex(([key]) => key === screen.id);
  const direction = Math.sign(position(next) - position(previous));
  const pose = screen => {
    const { transform, opacity } = getComputedStyle(screen);
    return { transform, opacity };
  };
  const rest = { transform: "translateX(0) scale(1)", opacity: 1 };
  const from = slide ? pose(previous) : rest;
  const returning = slide?.previous === next ? pose(next) : null;
  finishSlide();
  previous.classList.add("is-off");
  previous.inert = true;
  activate(next, true);
  // The terminal is narrower than the other apps. Travel just far enough
  // to clear the edge so it stays alongside the incoming window.
  const distance = screen => screen.id === "hero"
    ? $(".window", screen).offsetLeft + $(".window", screen).offsetWidth + screen.offsetLeft + 40
    : innerWidth;
  const entry = returning || {
    transform: `translateX(${direction * distance(next)}px) scale(.94)`, opacity: .85
  };
  const timing = { duration: 340, easing: "cubic-bezier(.25,.55,.2,1)", fill: "both" };
  const outgoing = previous.animate([from, {
    transform: `translateX(${-direction * distance(previous)}px) scale(.9)`, opacity: .4
  }], timing);
  const incoming = next.animate([entry, rest], timing);
  slide = { previous, incoming, outgoing };
  incoming.onfinish = () => {
    if (slide?.incoming !== incoming) return;
    finishSlide();
    if (currentApp.id === "skills") syncGraph();
  };
}
function screenSwitcher() {
  $$(".menubar [data-goto], #screens [data-goto], .dock [data-goto]").forEach(button => {
    button.addEventListener("click", () => {
      if (button.closest("#about") && button.dataset.goto === "experience") {
        vhsGo(0);
        vhsSetPlaying(true);
      }
      showApp(button.dataset.goto);
    });
  });
}
/* ============================================================
   THEME
   ============================================================ */
const THEMES = ["sunset", "night", "green", "amber", "cyan", "pink"];
let wantedTheme = document.body.dataset.theme;
async function setTheme(next) {
  if (next === wantedTheme) return;
  wantedTheme = next;
  try { localStorage.setItem("phos-theme", next); } catch {}
  // have the wallpaper ready first, so the switch never shows an empty sky
  const sky = new Image();
  sky.src = next === "night" ? "assets/berkeley-night.webp" : "assets/berkeley.webp";
  await sky.decode().catch(() => {});
  if (next !== wantedTheme) return;
  const apply = () => { document.body.dataset.theme = next; };
  if (reduced || !document.startViewTransition || document.hidden) return apply();
  // the new sky opens outward from the sun, which is also where the moon sits
  const wall = $(".sky").getBoundingClientRect();
  const x = wall.left + wall.width * .652, y = wall.top + wall.height * .512;
  const far = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  const change = document.startViewTransition(apply);
  change.ready.then(() => document.documentElement.animate(
    { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${far}px at ${x}px ${y}px)`] },
    { duration: 750, easing: "cubic-bezier(.45,.05,.3,1)", pseudoElement: "::view-transition-new(root)" }
  )).catch(() => {});
}
function cycleTheme() { setTheme(THEMES[(THEMES.indexOf(wantedTheme) + 1) % THEMES.length]); }
function initTheme() {
  $("#themeToggle").addEventListener("click", cycleTheme);
}

/* ============================================================
   JUICE, global hover/click sfx, sfx toggle
   ============================================================ */
function juice() {
  // sfx toggle
  const tog = $("#sfxToggle");
  tog.addEventListener("click", () => {
    const on = SFX.toggle();
    tog.setAttribute("aria-pressed", String(on));
    tog.classList.toggle("is-on", on);
  });

  // hover blips + click thocks on all interactive bits (delegated)
  const HOVER_SEL = "button, a, .filetree li, .folder, .finder__list li, .qt__chapters li, .trophy, .ports a";
  document.addEventListener("pointerover", (e) => {
    if (!SFX.on) return;
    const el = e.target.closest(HOVER_SEL);
    if (el && !el.dataset.hovered) {
      el.dataset.hovered = "1";
      setTimeout(() => delete el.dataset.hovered, 120);
      SFX.hover();
    }
  });
  document.addEventListener("pointerdown", (e) => {
    if (e.target.closest("button, a, .filetree li, .qt__chapters li, .qt__scrub")) SFX.click();
  });

  // press squash on buttons
  document.addEventListener("pointerdown", (e) => {
    const b = e.target.closest("button, .folder, .filetree li");
    if (!b) return;
    b.classList.add("squash");
    b.addEventListener("pointerup", () => b.classList.remove("squash"), { once: true });
    b.addEventListener("pointerleave", () => b.classList.remove("squash"), { once: true });
  });

  // theme click zap
  $("#themeToggle").addEventListener("click", () => SFX.glitch());
}

/* ============================================================
   INIT
   ============================================================ */
document.title = `${DATA.name}, portfolio`;
initTheme();

renderMeters();
const monitor = createGraph();
renderVHS();
window.__openFirstProject = renderFinder();
renderDesktop();
renderChat();
renderTrophies();
renderDock();
windowDragging();
screenSwitcher();
juice();
activate($("#hero"));
primeApps();
