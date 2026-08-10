/* ============================================================
   site.js — shared machinery. You should not need to edit this.
   ============================================================ */

// ---- render the title from data.js into flyer/header cards ----
function nugTitle() {
  var words = NUG.title.trim().split(/\s+/);
  var lines = [];
  for (var i = 0; i < words.length; i += 2) lines.push(words.slice(i, i + 2).join(" "));
  document.querySelectorAll(".js-title-lines").forEach(function (el) {
    el.textContent = "";
    lines.forEach(function (ln, idx) {
      if (idx) el.appendChild(document.createElement("br"));
      el.appendChild(document.createTextNode(ln));
    });
  });
  document.querySelectorAll(".js-title").forEach(function (el) { el.textContent = NUG.title; });
  document.title = NUG.title + " — " + (document.body.dataset.pagetitle || "");
}

// ---- viewer counter (deterministic, admits nothing) ----
function nugCounter() {
  var el = document.getElementById("counter");
  if (!el) return;
  var days = Math.floor((Date.now() - new Date("2024-01-01").getTime()) / 86400000);
  el.textContent = String(12847 + days * 7 + new Date().getHours()).padStart(7, "0");
}

// ---- the broadcast: OFF AIR bars, or the stream if configured ----
function nugBroadcast() {
  var screen = document.getElementById("screen");
  if (!screen || !NUG.streamId) return;
  screen.innerHTML =
    '<iframe src="https://www.youtube.com/embed/' + NUG.streamId +
    '" title="THE BROADCAST" frameborder="0" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>';
  var lbl = document.getElementById("airstate");
  if (lbl) { lbl.textContent = "\u25cf LIVE"; lbl.classList.remove("blink"); lbl.style.color = "#ff5544"; }
}

// ---- latest tape from data.js ----
function nugTape() {
  var slot = document.getElementById("tape");
  if (!slot) return;
  var vid = null;
  for (var i = NUG.years.length - 1; i >= 0; i--) {
    if (NUG.years[i].video) { vid = NUG.years[i].video; break; }
  }
  if (!vid) { slot.style.display = "none"; return; }
  slot.querySelector("video").src = vid.file;
  slot.querySelector("figcaption").textContent = vid.caption;
}

// ---- sign the wall (entries live in YOUR browser only) ----
function nugWall() {
  var list = document.getElementById("scrawls");
  if (!list) return;
  var entries = [];
  try { entries = JSON.parse(localStorage.getItem("nug-gb") || "[]"); } catch (e) {}
  list.innerHTML = "";
  if (!entries.length) {
    var p = document.createElement("p");
    p.className = "empty";
    p.textContent = "nobody has signed this wall (on this device). cowards.";
    list.appendChild(p);
    return;
  }
  entries.forEach(function (e) {
    var d = document.createElement("p");
    d.className = "scrawl";
    var who = document.createElement("span"); who.className = "who"; who.textContent = e.n + ": ";
    var msg = document.createTextNode(e.m + " ");
    var when = document.createElement("span"); when.className = "when"; when.textContent = "(" + e.d + ")";
    d.appendChild(who); d.appendChild(msg); d.appendChild(when);
    list.appendChild(d);
  });
}
function nugSign() {
  var n = (document.getElementById("gb-name").value.trim() || "anonymous nugget").slice(0, 40);
  var m = document.getElementById("gb-msg").value.trim().slice(0, 300);
  if (!m) return;
  var entries = [];
  try { entries = JSON.parse(localStorage.getItem("nug-gb") || "[]"); } catch (e) {}
  entries.unshift({ n: n, m: m, d: new Date().toLocaleDateString() });
  localStorage.setItem("nug-gb", JSON.stringify(entries.slice(0, 50)));
  document.getElementById("gb-msg").value = "";
  nugWall();
}

// ---- records page ----
function nugRecords() {
  var tbody = document.getElementById("rec-rows");
  if (!tbody) return;
  NUG.years.forEach(function (y) {
    var tr = document.createElement("tr");
    function td(txt, flag) {
      var c = document.createElement("td");
      if (flag && /EDIT ME|\?\?|TBD/.test(txt)) c.className = "editme";
      c.textContent = txt;
      tr.appendChild(c);
    }
    td("NUG " + y.numeral + " (" + y.year + ")");
    td(y.champs, true);
    td(y.time, true);
    td(y.field);
    td(y.notes);
    tbody.appendChild(tr);
  });

  var hr = document.getElementById("house-rows");
  NUG.houseRecords.forEach(function (r) {
    var tr = document.createElement("tr");
    var a = document.createElement("td"); a.textContent = r.label;
    var b = document.createElement("td");
    if (/EDIT ME/.test(r.value)) b.className = "editme";
    b.textContent = r.value;
    tr.appendChild(a); tr.appendChild(b);
    hr.appendChild(tr);
  });

  var wall = document.getElementById("fallen-wall");
  var fallen = [];
  NUG.years.forEach(function (y) {
    (y.fallen || []).forEach(function (f) { fallen.push({ y: y.year, f: f }); });
  });
  if (!fallen.length) {
    document.getElementById("fallen-empty").style.display = "block";
  } else {
    fallen.forEach(function (x) {
      var d = document.createElement("div");
      d.className = "tomb";
      d.innerHTML = '<img src="tombstone.svg" alt="tombstone"><br><b></b><br><span></span>';
      d.querySelector("b").textContent = x.f.name + " (" + x.y + ")";
      d.querySelectorAll("span")[0].textContent = "cause: " + x.f.cause;
      wall.appendChild(d);
    });
  }

  var lin = document.getElementById("lineage-rows");
  NUG.commissioners.forEach(function (c) {
    var tr = document.createElement("tr");
    var a = document.createElement("td"); a.textContent = c.years;
    var b = document.createElement("td");
    if (/EDIT ME/.test(c.name)) b.className = "editme";
    b.textContent = c.name;
    tr.appendChild(a); tr.appendChild(b);
    lin.appendChild(tr);
  });
}

// ---- gallery pages: photos as pinned prints ----
function nugGallery(yearNum) {
  var grid = document.getElementById("grid");
  if (!grid) return;
  var y = NUG.years.filter(function (x) { return x.year === yearNum; })[0];
  if (!y) return;
  var head = document.getElementById("yearhead");
  if (head) head.textContent = "NUG " + y.numeral + " \u2014 " + y.year;
  var sub = document.getElementById("yearsub");
  if (sub) sub.textContent = y.field + " \u00b7 " + y.notes;

  y.photos.forEach(function (p, i) {
    var f = document.createElement("figure");
    f.className = "pola";
    f.innerHTML = '<div class="pin" style="top:-8px; left:46%;"></div>' +
      '<a><img loading="lazy" alt=""></a><figcaption></figcaption>';
    f.querySelector("a").href = p.file;
    var im = f.querySelector("img");
    im.src = p.file;
    im.alt = p.caption || "archive photo " + (i + 1);
    f.querySelector("figcaption").textContent = p.caption;
    grid.appendChild(f);
  });
}

document.addEventListener("DOMContentLoaded", function () {
  nugTitle();
  nugCounter();
  nugBroadcast();
  nugTape();
  nugWall();
  nugRecords();
});
