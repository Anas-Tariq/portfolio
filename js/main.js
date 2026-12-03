document.documentElement.classList.add("js");
(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduce = matchMedia("(prefers-reduced-motion: reduce)");
  var canHover = matchMedia("(hover:hover) and (pointer:fine)");
  var clamp = function (v, a, b) { return Math.min(b, Math.max(a, v)); };
  var EMAIL = "anas.tali286@gmail.com";
  var el = function (tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };

  /* ---- entrances: once, staggered by position among siblings ---- */
  var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }); }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });
  $$(".rise").forEach(function (n, i) { n.style.transitionDelay = (n.parentElement.classList.contains("fitgrid") ? $$(".rise", n.parentElement).indexOf(n) * 90 : 0) + "ms"; io.observe(n); });

  /* ---- toast ---- */
  function toast(msg) {
    var t = el("div", "toast", msg); $("#toasts").appendChild(t);
    setTimeout(function () { t.dataset.gone = "1"; setTimeout(function () { t.remove(); }, 400); }, 3200);
  }
  function copy(text, done) {
    function fb() { var t = document.createElement("textarea"); t.value = text; t.style.cssText = "position:fixed;opacity:0"; document.body.appendChild(t); t.select(); var ok = false; try { ok = document.execCommand("copy"); } catch (e) {} t.remove(); done(ok); }
    navigator.clipboard && navigator.clipboard.writeText ? navigator.clipboard.writeText(text).then(function () { done(true); }, fb) : fb();
  }

  /* ---- the fit check: the live thing ---- */
  var NEEDS = [
    ["react", "React", "strong", "My primary specialization, owned in production."],
    ["js", "JavaScript", "strong", "Strong professional use."],
    ["ts", "TypeScript", "solid", "Daily use. Still deepening generics and utility types."],
    ["tw", "Tailwind and design tokens", "strong", "Config, shared tokens and dynamic theming."],
    ["redux", "Redux Toolkit", "strong", "Strong practical experience."],
    ["rest", "REST API integration", "strong", "Contracts, filters, pagination, complex state."],
    ["rt", "Real-time (Pusher, events)", "strong", "Channels, event naming and subscriptions, designed and owned."],
    ["mfe", "Microfrontends (Single-SPA)", "solid", "Contributed to an existing setup. I did not design it."],
    ["ci", "CI/CD with GitHub Actions", "solid", "Automated deployment for 4 frontend projects. Deploy only so far: I would add build and test steps next."],
    ["i18n", "Arabic and English, RTL", "solid", "Set up the i18n and right-to-left foundation a team built on."],
    ["video", "Video calls (Jitsi)", "solid", "Implemented through Jitsi Meet; I did not build the WebRTC layer."],
    ["test", "Testing", "learning", "A growth area: Jest, Mocha, Chai, Jasmine so far."],
    ["a11y", "Accessibility", "learning", "Semantic HTML today. ARIA and audits are next."],
    ["node", "Node.js backend", "learning", "Learning and project experience, not production."],
    ["next", "Next.js", "learning", "Maintenance work on existing apps."],
    ["vue", "Vue.js", "learning", "One dashboard project that never went live. Project experience only."],
    ["ops", "Docker and cloud", "learning", "Learning experience."],
    ["lead", "Formal team leadership", "notyet", "I was assigned frontend lead duties for 3 to 4 weeks (PR reviews and deployments), and I review PRs and support peers. I have not formally led a team."]
  ];
  var PRESETS = {
    react: ["react", "js", "ts", "tw", "redux", "rest", "i18n"],
    rt: ["react", "ts", "rt", "rest", "mfe", "ci", "video"],
    full: ["react", "ts", "next", "node", "ops", "test", "a11y", "vue"],
    lead: ["react", "ts", "test", "lead"],
    none: []
  };
  var LABEL = { strong: "Strong", solid: "Solid", learning: "Learning", notyet: "Not yet" };
  var ticks = $("#ticks"), result = $("#result"), checks = {};
  NEEDS.forEach(function (n) {
    var l = el("label", "tick"), i = el("input"); i.type = "checkbox"; i.name = n[0]; checks[n[0]] = i;
    l.appendChild(i); l.appendChild(el("span", "", n[1])); ticks.appendChild(l); i.addEventListener("change", render);
  });
  var lastSummary = "";
  function render() {
    var picked = NEEDS.filter(function (n) { return checks[n[0]].checked; });
    result.innerHTML = "";
    if (!picked.length) { result.appendChild(el("h3", "", "Your verdict appears here")); result.appendChild(el("p", "empty", "Tick a need, or start from a typical role.")); lastSummary = ""; return; }
    result.appendChild(el("h3", "", "My answer, need by need"));
    var ul = el("ul", "verdicts");
    picked.forEach(function (n, i) {
      var li = el("li"); li.style.transitionDelay = i * 40 + "ms";
      var st = el("span", "stamp s-" + n[2], LABEL[n[2]]); st.setAttribute("aria-hidden", "true");
      var tx = el("div"); var b = el("b", "", n[1]); var sr = el("span", "sr", " (" + LABEL[n[2]] + ")"); b.appendChild(sr); tx.appendChild(b); tx.appendChild(el("span", "n", n[3]));
      li.appendChild(st); li.appendChild(tx); ul.appendChild(li);
    });
    result.appendChild(ul);
    var good = picked.filter(function (n) { return n[2] === "strong" || n[2] === "solid"; }), gaps = picked.filter(function (n) { return n[2] === "learning" || n[2] === "notyet"; });
    var line = good.length + " of " + picked.length + " needs are strengths or solid.";
    var gapText = gaps.length ? "Still growing: " + gaps.map(function (n) { return n[1]; }).join(", ") + "." : "No gaps among the needs you ticked.";
    result.appendChild(el("p", "sumline", line)); result.appendChild(el("p", "", gapText));
    var b = el("button", "btn copy", "Copy this answer"); b.type = "button";
    lastSummary = "Anas Tariq, frontend engineer. Fit check: " + line + " " + gapText + "\n" + picked.map(function (n) { return "- " + n[1] + ": " + LABEL[n[2]]; }).join("\n");
    b.addEventListener("click", function () { copy(lastSummary, function (ok) { toast(ok ? "Answer copied for your notes" : "Couldn't copy. Select the text instead."); }); });
    result.appendChild(b);
  }
  $$(".pre").forEach(function (b) { b.addEventListener("click", function () { var set = PRESETS[b.dataset.p]; NEEDS.forEach(function (n) { checks[n[0]].checked = set.indexOf(n[0]) > -1; }); render(); }); });
  render();

  /* ---- employment: the pinned story ---- */
  var STORY = [
    { emp: "ExaCall", per: "Dec 2024 to now", role: "Software Engineer (Frontend)", work: "Omnichannel inbox, its real-time layer, and shared components", st: ["Current", "--green"] },
    { emp: "Refilex", per: "Apr 2023 to Nov 2024", role: "Software Engineer (Frontend)", work: "Set up React project architecture; owned chat, notifications and Jitsi rooms; automated deploys for 4 projects", st: ["Past role", "--blue"] },
    { emp: "EgyTwins", per: "Jan 2019 to Mar 2021", role: "Software Engineer (Frontend & Technical Support)", work: "ERP, CRM and gaming apps; legacy modernization; post-sales and technical support", st: ["Early career", "--amber"] }
  ];
  var pinned = $("#pinned"), cur = 0, swT;
  function setStory(i) {
    if (i === cur) return; cur = i; var s = STORY[i];
    function put() { $("#p-emp").textContent = s.emp; $("#p-per").textContent = s.per; $("#p-role").textContent = s.role; $("#p-work").textContent = s.work; var st = $("#p-stamp"); st.textContent = s.st[0]; st.style.setProperty("--c", "var(" + s.st[1] + ")"); }
    clearTimeout(swT);
    if (reduce.matches) { put(); return; }
    pinned.classList.add("sw"); swT = setTimeout(function () { put(); pinned.classList.remove("sw"); }, 170);
  }
  var sio = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) setStory(+e.target.dataset.i); }); }, { rootMargin: "-42% 0px -42% 0px" });
  $$(".step").forEach(function (s) { sio.observe(s); });

  /* ---- ownership: spines open a file ---- */
  var spines = $("#spines"), attach = $("#attach"), slip = $("#slip"), openId = null;
  PROJECTS.forEach(function (p) {
    var b = el("button", "spine"); b.type = "button"; b.dataset.id = p.id; b.setAttribute("aria-expanded", "false"); b.setAttribute("aria-controls", "attach");
    b.appendChild(el("span", "t", p.title)); b.appendChild(el("span", "tg" + (p.tag === "Owned" ? "" : " c"), p.tag));
    b.addEventListener("click", function () { choose(p.id); }); spines.appendChild(b);
  });
  function fillSlip(p) {
    slip.innerHTML = "";
    var l = el("div"), r = el("div");
    l.appendChild(el("h3", "", p.title)); l.appendChild(el("p", "meta", [p.tag, p.org, p.period].filter(Boolean).join(" · "))); l.appendChild(el("p", "lead", p.blurb));
    l.appendChild(el("p", "stk", p.stack.join(" · "))); l.appendChild(el("p", "small ink2", "Status: " + p.status)); l.lastChild.style.marginTop = "6px";
    var ul = el("ul"); p.points.forEach(function (t) { ul.appendChild(el("li", "", t)); }); r.appendChild(ul);
    if (p.img) { var f = el("div", "shot"), im = el("img"); im.src = p.img; im.alt = "Screenshot of " + p.title; im.loading = "lazy"; f.appendChild(im); r.appendChild(f); }
    if (p.link) { var a = el("a", "go", "Visit " + p.title + " →"); a.href = p.link; a.target = "_blank"; a.rel = "noopener"; r.appendChild(a); }
    slip.appendChild(l); slip.appendChild(r);
  }
  function choose(id) {
    var p = PROJECTS.filter(function (x) { return x.id === id; })[0];
    if (openId === id) { openId = null; attach.classList.remove("open"); } else { openId = id; fillSlip(p); attach.classList.add("open"); }
    $$(".spine", spines).forEach(function (b) { b.setAttribute("aria-expanded", b.dataset.id === openId); });
    if (openId && matchMedia("(max-width:860px)").matches) setTimeout(function () { attach.scrollIntoView({ block: "nearest", behavior: reduce.matches ? "auto" : "smooth" }); }, 60);
  }

  /* ---- skills and tooltips (skip the delay once one is open) ---- */
  var SK = [
    ["Strongest", "Daily, professional, owned in production.", [["React", "Primary specialization: components, hooks, state, performance"], ["JavaScript", "Strong professional usage"], ["HTML and CSS", "Semantic, responsive; CSS Modules, Sass, Bootstrap"], ["Tailwind CSS", "Config, shared tokens, dynamic theming"], ["Redux Toolkit", "Strong practical experience"], ["REST APIs", "Contracts, filters, pagination, normalized data"], ["Pusher", "Channel strategy, event naming, subscription lifecycle"], ["Git and GitHub", "Strong professional experience"]]],
    ["Solid working level", "Used professionally, some inside systems I did not design.", [["Ant Design", "Component library used across the platform"], ["i18n and RTL", "Arabic and English, right-to-left styling"], ["TypeScript", "Daily use; growing in generics and utility types"], ["React Query", "Professional working knowledge"], ["React Router", "Strong professional experience"], ["Single-SPA", "Contributed to an existing architecture; did not design it"], ["Microfrontends", "Professional experience in a microfrontend environment"], ["Webpack", "Professional exposure, plus Module Federation learning"], ["Vite", "Professional usage"], ["Jitsi Meet", "Implemented through Jitsi; WebRTC itself learned separately"], ["GitHub Actions", "Workflows, secrets, SSH and DigitalOcean deploys for 4 frontend projects"], ["Meta JS SDK", "Auth and embedded signup flows"]]],
    ["Familiar with", "Not where I'd ask you to hire me yet.", [["Next.js", "Maintenance work"], ["Node.js", "Learning and project experience"], ["Vue.js", "One dashboard project that never went live"], ["Express", "Learning and project experience"], ["MongoDB", "Learning and project experience"], ["PostgreSQL", "Basic exposure"], ["Docker", "Learning experience"], ["Jest", "Testing is a growth area"], ["Mocha", "Testing is a growth area"], ["Accessibility", "Semantic HTML today; ARIA and testing next"]]]
  ];
  var matrix = $("#matrix");
  SK.forEach(function (t) {
    var c = el("div", "col"); c.appendChild(el("h3", "", t[0])); c.appendChild(el("p", "s", t[1])); var ul = el("ul", "chips");
    t[2].forEach(function (s) { var li = el("li"), b = el("button", "chip", s[0]); b.type = "button"; b.dataset.tip = s[1]; li.appendChild(b); ul.appendChild(li); });
    c.appendChild(ul); matrix.appendChild(c);
  });
  var tip = $("#tip"), showT, warm = false, warmT;
  function place(n) { tip.textContent = n.dataset.tip; var r = n.getBoundingClientRect(), tw = tip.offsetWidth, th = tip.offsetHeight, x = Math.min(innerWidth - tw - 8, Math.max(8, r.left + r.width / 2 - tw / 2)), y = r.top - th - 8; if (y < 8) y = r.bottom + 8; tip.style.left = x + "px"; tip.style.top = y + "px"; tip.style.setProperty("--ox", (r.left + r.width / 2 - x) + "px"); }
  function showTip(n, now) { clearTimeout(showT); clearTimeout(warmT); showT = setTimeout(function () { place(n); tip.dataset.instant = warm ? "true" : "false"; tip.classList.add("on"); warm = true; n.setAttribute("aria-describedby", "tip"); }, warm || now ? 0 : 400); }
  function hideTip(n) { clearTimeout(showT); tip.classList.remove("on"); n && n.removeAttribute("aria-describedby"); warmT = setTimeout(function () { warm = false; }, 300); }
  matrix.addEventListener("pointerover", function (e) { var c = e.target.closest(".chip"); if (c && canHover.matches && e.pointerType === "mouse") showTip(c); });
  matrix.addEventListener("pointerout", function (e) { var c = e.target.closest(".chip"); if (c && e.pointerType === "mouse") hideTip(c); });
  matrix.addEventListener("focusin", function (e) { var c = e.target.closest(".chip"); if (c && e.target.matches(":focus-visible")) showTip(c, true); });
  matrix.addEventListener("focusout", function (e) { hideTip(e.target.closest(".chip")); });
  addEventListener("scroll", function () { hideTip(); }, { passive: true });

  /* ---- the tear-off tag: 1:1 drag, release velocity handed to a spring, rest point projected ---- */
  function project(v, rate) { rate = rate || 0.998; return (v / 1000) * rate / (1 - rate); }
  function rubber(over, dim, c) { c = c || 0.55; return (over * dim * c) / (dim + c * Math.abs(over)); }
  function spring(o) {
    var k = Math.pow(2 * Math.PI / o.response, 2), c = 4 * Math.PI * o.damping / o.response, x = o.from, v = o.velocity || 0, last = performance.now(), raf = 0, alive = true;
    if (reduce.matches) { o.update(o.to); o.done && o.done(); return { cancel: function () {} }; }
    function step(now) { if (!alive) return; var dt = Math.min((now - last) / 1000, 1 / 30); last = now; var n = Math.max(1, Math.ceil(dt * 240)), h = dt / n; for (var i = 0; i < n; i++) { v += (-k * (x - o.to) - c * v) * h; x += v * h; } if (Math.abs(x - o.to) < 0.4 && Math.abs(v) < 8) { alive = false; o.update(o.to); o.done && o.done(); return; } o.update(x); raf = requestAnimationFrame(step); }
    raf = requestAnimationFrame(step); return { cancel: function () { alive = false; cancelAnimationFrame(raf); } };
  }
  function velocityOf(h) { var n = h[h.length - 1], i = h.length - 1; while (i > 0 && n.t - h[i - 1].t < 100) i--; var a = h[i], dt = n.t - a.t; return dt > 0 ? (n.v - a.v) / dt * 1000 : 0; }
  var tag = $("#tag"), tx = 0, anim = null, drag = null;
  function setX(x) { tx = x; tag.style.transform = "translate3d(" + x + "px,0,0)"; }
  function copyEmail() { copy(EMAIL, function (ok) { toast(ok ? "Email copied: " + EMAIL : "Email: " + EMAIL); }); }
  tag.addEventListener("pointerdown", function (e) { anim && anim.cancel(); tag.setPointerCapture(e.pointerId); drag = { id: e.pointerId, x0: e.clientX, base: tx, on: false, hist: [{ t: e.timeStamp, v: e.clientX }] }; });
  tag.addEventListener("pointermove", function (e) {
    if (!drag || e.pointerId !== drag.id) return; var dx = e.clientX - drag.x0;
    if (!drag.on) { if (Math.abs(dx) < 6) return; drag.on = true; drag.x0 = e.clientX; drag.base = tx; dx = 0; tag.classList.add("drag"); }
    var pos = drag.base + dx; if (pos < 0) pos = -rubber(-pos, 120);
    setX(pos); drag.hist.push({ t: e.timeStamp, v: e.clientX }); if (drag.hist.length > 12) drag.hist.shift();
  });
  function release(e) {
    if (!drag || e.pointerId !== drag.id) return; var d = drag; drag = null; tag.classList.remove("drag");
    if (!d.on) { copyEmail(); return; }
    var W = tag.offsetWidth, v = velocityOf(d.hist), proj = tx + project(v), torn = proj > W * 0.5;
    anim = spring({ from: tx, to: torn ? W + 40 : 0, velocity: v, damping: torn ? 1 : 0.8, response: torn ? 0.3 : 0.36,
      update: setX, done: function () {
        if (!torn) return; copyEmail();
        setTimeout(function () { tag.style.opacity = "0"; setX(-60); requestAnimationFrame(function () { tag.style.transition = "opacity 300ms var(--out)"; tag.style.opacity = "1"; anim = spring({ from: -60, to: 0, velocity: 0, damping: 1, response: 0.4, update: setX, done: function () { tag.style.transition = ""; } }); }); }, 900);
      } });
  }
  tag.addEventListener("pointerup", release); tag.addEventListener("pointercancel", release);
  tag.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); copyEmail(); } });

  /* ---- appearance: palettes and dark mode, remembered, with a crossfade where the browser supports it ---- */
  var root = document.documentElement, PALS = [["pink", "Carbon pink", "#14224d"], ["mint", "Mint", "#0f2a2a"], ["sky", "Cyanotype", "#101c40"]];
  var palBtn = $("#pal"), modeBtn = $("#mode"), tc = $("#tc");
  function save(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function palIndex() { var i = PALS.map(function (p) { return p[0]; }).indexOf(root.dataset.palette || "pink"); return i < 0 ? 0 : i; }
  function paint() {
    var dark = root.dataset.mode === "dark", p = PALS[palIndex()];
    modeBtn.setAttribute("aria-pressed", dark); modeBtn.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
    palBtn.setAttribute("aria-disabled", dark);
    palBtn.setAttribute("aria-label", dark ? "Colour palette: dark mode has its own palette" : "Colour palette: " + p[1] + ". Press for the next one");
    tc.setAttribute("content", dark ? "#070b1f" : p[2]);
  }
  function change(fn) { if (document.startViewTransition && !reduce.matches) document.startViewTransition(fn); else fn(); }
  palBtn.addEventListener("click", function () {
    if (root.dataset.mode === "dark") { toast("Dark mode has its own palette. Switch to light to change colours."); return; }
    var n = PALS[(palIndex() + 1) % PALS.length];
    change(function () { root.dataset.palette = n[0]; save("ar-palette", n[0]); paint(); }); toast("Palette: " + n[1]);
  });
  modeBtn.addEventListener("click", function () {
    var m = root.dataset.mode === "dark" ? "light" : "dark";
    change(function () { root.dataset.mode = m; save("ar-mode", m); paint(); });
  });
  if (!root.dataset.mode) root.dataset.mode = "light";
  paint();
})();
