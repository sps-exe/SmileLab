// The tooth in the hero. The stain is counted as a grid of small spots; a spot is gone once the brush has touched it.
const SPOT = 12; // distance between spots, in the 400 x 440 units of the drawing
const REACH = 27; // how far the bristles reach from their middle
const CLEAN_AT = 0.9; // the last crumbs fall off by themselves

function makeSpots(isTooth) {
  const spots = [];
  for (let y = SPOT / 2; y < 440; y += SPOT) {
    for (let x = SPOT / 2; x < 400; x += SPOT) {
      if (isTooth(x, y)) spots.push({ x: x, y: y, gone: false });
    }
  }
  return spots;
}

function rubSpots(spots, x, y) {
  for (const spot of spots) {
    if (Math.hypot(spot.x - x, spot.y - y) <= REACH) spot.gone = true;
  }
}

function cleanShare(spots) {
  return spots.filter((spot) => spot.gone).length / spots.length;
}

// Points close enough together that a fast stroke leaves no gaps.
function strokePoints(from, to) {
  const count = Math.max(1, Math.ceil(Math.hypot(to.x - from.x, to.y - from.y) / (REACH / 2)));
  return Array.from({ length: count }, (_, i) => ({
    x: from.x + ((to.x - from.x) * (i + 1)) / count,
    y: from.y + ((to.y - from.y) * (i + 1)) / count,
  }));
}

if (typeof module !== "undefined") module.exports = { makeSpots, rubSpots, cleanShare, strokePoints };

if (typeof document !== "undefined") {
  (function () {
    "use strict";

    const tooth = document.getElementById("tooth");
    const canvas = document.getElementById("toothStain");
    const brush = document.getElementById("toothBrush");
    const auto = document.getElementById("brushAuto");
    const status = document.getElementById("brushStatus");
    const paint = canvas.getContext("2d");
    const shape = new Path2D(document.getElementById("toothShape").getAttribute("d"));
    const spots = makeSpots((x, y) => paint.isPointInPath(shape, x, y));
    const START = { x: 330, y: 330 };

    let at, done, brushed, lastRub, timer, helped;

    function drawStain() {
      paint.setTransform(1, 0, 0, 1, 0, 0);
      paint.globalCompositeOperation = "source-over";
      paint.clearRect(0, 0, canvas.width, canvas.height);
      paint.scale(2, 2);
      paint.save();
      paint.clip(shape);
      paint.fillStyle = "#ecd27c";
      paint.fillRect(0, 0, 400, 440);
      const blots = [
        ["#d3ad4c", [[110, 110, 46], [290, 130, 52], [205, 70, 40], [160, 270, 50], [265, 260, 44], [150, 380, 34], [250, 370, 30]]],
        ["#a9772f", [[96, 170, 20], [300, 200, 24], [225, 300, 18], [140, 310, 14], [250, 92, 15], [160, 80, 11]]],
        ["#8fa53a", [[120, 235, 17], [270, 160, 13], [185, 120, 14], [245, 400, 13], [200, 292, 11]]],
      ];
      for (const [color, circles] of blots) {
        paint.fillStyle = color;
        for (const [x, y, r] of circles) {
          paint.beginPath();
          paint.ellipse(x, y, r * 1.25, r, x, 0, Math.PI * 2);
          paint.fill();
        }
      }
      paint.restore();
      paint.globalCompositeOperation = "destination-out";
    }

    function moveBrush(point) {
      at = point;
      const size = tooth.clientWidth / 400;
      // The middle of the bristles is at 20.5% / 70% of the brush drawing.
      brush.style.transform =
        "translate(" + (point.x * size - brush.clientWidth * 0.205) + "px," + (point.y * size - brush.clientHeight * 0.7) + "px) rotate(-14deg)";
    }

    function show() {
      const share = done ? 1 : cleanShare(spots);
      const percent = Math.floor(share * 100);
      document.getElementById("brushPercent").textContent = percent + "%";
      document.getElementById("brushMeter").value = percent;
      tooth.dataset.mood = done ? "happy" : share > 0.45 ? "soso" : "sad";
    }

    function rub(point) {
      if (done) return;
      // Pauses do not count as brushing.
      const now = performance.now();
      if (now - lastRub < 1000) brushed += now - lastRub;
      lastRub = now;
      for (const p of strokePoints(at, point)) {
        rubSpots(spots, p.x, p.y);
        paint.beginPath();
        paint.arc(p.x, p.y, REACH, 0, Math.PI * 2);
        paint.fill();
      }
      moveBrush(point);
      if (cleanShare(spots) >= CLEAN_AT) finish();
      show();
    }

    function finish() {
      const rubbed = spots.filter((spot) => spot.gone).length;
      const seconds = Math.max(1, Math.round(brushed / 1000));
      done = true;
      stopAuto();
      paint.clearRect(0, 0, 400, 440);
      moveBrush(START);
      auto.textContent = "Make it dirty again";
      status.textContent = "Clean, and it grins. Your turn: when was your last checkup?";
      tooth.setAttribute("aria-label", "Clean, grinning tooth");
      document.getElementById("brushSpots").textContent =
        "The yellow film was " + spots.length + " small spots. The brush touched " + rubbed + " of them. At 90% we let the last " +
        (spots.length - rubbed) + " fall off, so nobody has to hunt for crumbs.";
      // The button's time is not the visitor's brushing time.
      document.getElementById("brushTime").textContent =
        (helped ? "" : "This tooth took " + seconds + (seconds === 1 ? " second" : " seconds") + ". ") +
        "Dentists advise two minutes, twice a day. Shared over 28 teeth, that is about 4 seconds for each tooth.";
    }

    function reset() {
      stopAuto();
      done = false;
      brushed = 0;
      helped = false;
      lastRub = -Infinity;
      for (const spot of spots) spot.gone = false;
      auto.textContent = "Brush it for me";
      status.textContent = "Brush side to side over the tooth.";
      tooth.setAttribute("aria-label", "Dirty tooth. Use the arrow keys to brush it.");
      drawStain();
      moveBrush(START);
      show();
    }

    function stopAuto() {
      clearInterval(timer);
      timer = 0;
    }

    // Side to side, top to bottom, the way the button promises.
    function brushAlone() {
      helped = true;
      const path = [];
      for (let y = 50, left = true; y < 430; y += 34, left = !left) path.push({ x: left ? 80 : 320, y: y }, { x: left ? 320 : 80, y: y });
      const points = path.flatMap((point, i) => strokePoints(path[i - 1] || at, point));
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return points.forEach(rub);
      timer = setInterval(function () {
        for (const point of points.splice(0, 2)) rub(point);
        if (!points.length) stopAuto();
      }, 25);
    }

    auto.addEventListener("click", function () {
      if (done) reset();
      else if (!timer) brushAlone();
    });

    function pointIn(event) {
      const box = tooth.getBoundingClientRect();
      return { x: ((event.clientX - box.left) / box.width) * 400, y: ((event.clientY - box.top) / box.height) * 440 };
    }

    tooth.addEventListener("pointerenter", function (event) {
      if (!done && !timer) moveBrush(pointIn(event));
    });
    tooth.addEventListener("pointerdown", function (event) {
      stopAuto();
      if (!done) moveBrush(pointIn(event));
      rub(pointIn(event));
    });
    tooth.addEventListener("pointermove", function (event) {
      if (!timer) rub(pointIn(event));
    });

    tooth.addEventListener("keydown", function (event) {
      const step = { ArrowLeft: [-26, 0], ArrowRight: [26, 0], ArrowUp: [0, -26], ArrowDown: [0, 26] }[event.key];
      if (!step || done) return;
      event.preventDefault();
      stopAuto();
      rub({ x: Math.min(370, Math.max(30, at.x + step[0])), y: Math.min(420, Math.max(20, at.y + step[1])) });
    });

    window.addEventListener("resize", function () {
      moveBrush(at);
    });
    reset();
  })();
}
