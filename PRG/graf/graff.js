  const canvas = document.getElementById("graphCanvas");
  const ctx = canvas.getContext("2d");
  const width = canvas.width;
  const height = canvas.height;

  
  let xMin, xMax, yMin, yMax;


  function drawAxesSimple() {
    ctx.save(); 

    ctx.strokeStyle = "#cccccc";
    ctx.lineWidth = 1;

    ctx.beginPath();
    ctx.moveTo(0, height / 2);
    ctx.lineTo(width, height / 2);

    ctx.moveTo(width / 2, 0);
    ctx.lineTo(width / 2, height);

    ctx.stroke();
    ctx.restore();
  }


  function toScreen(x, y) {
    const screenX = (x - xMin) / (xMax - xMin) * width;
    const screenY = height - (y - yMin) / (yMax - yMin) * height;
    return { x: screenX, y: screenY };
  }


  function drawAxesWithTicks(xMinL, xMaxL, yMinL, yMaxL) {
    const width = canvas.width;
    const height = canvas.height;

    ctx.save();
    ctx.strokeStyle = "#353333";
    ctx.lineWidth = 1;
    ctx.fillStyle = "#8906a7";
    ctx.font = "10px sans-serif";

    function toScreenLocal(x, y) {
      const screenX = (x - xMinL) / (xMaxL - xMinL) * width;
      const screenY = height - (y - yMinL) / (yMaxL - yMinL) * height;
      return { x: screenX, y: screenY };
    }

    if (yMinL <= 0 && yMaxL >= 0) {
      const p1 = toScreenLocal(xMinL, 0);
      const p2 = toScreenLocal(xMaxL, 0);

      ctx.beginPath();
      ctx.moveTo(p1.x, p1.y);
      ctx.lineTo(p2.x, p2.y);
      ctx.stroke();

      for (let x = Math.ceil(xMinL); x <= Math.floor(xMaxL); x++) {
        const pt = toScreenLocal(x, 0);
        const tickSize = 4;

        ctx.beginPath();
        ctx.moveTo(pt.x, pt.y - tickSize);
        ctx.lineTo(pt.x, pt.y + tickSize);
        ctx.stroke();

        ctx.fillText(x.toString(), pt.x + 2, pt.y - 2);
      }
    }

    if (xMinL <= 0 && xMaxL >= 0) {
      const p1 = toScreenLocal(0, yMinL);
      const p2 = toScreenLocal(0, yMaxL);

      ctx.beginPath();
      ctx.moveTo(p1.x, p1.y);
      ctx.lineTo(p2.x, p2.y);
      ctx.stroke();

      for (let y = Math.ceil(yMinL); y <= Math.floor(yMaxL); y++) {
        const pt = toScreenLocal(0, y);
        const tickSize = 4;

        ctx.beginPath();
        ctx.moveTo(pt.x - tickSize, pt.y);
        ctx.lineTo(pt.x + tickSize, pt.y);
        ctx.stroke();

        if (y !== 0) {
          ctx.fillText(y.toString(), pt.x + 4, pt.y - 2);
        }
      }
    }

    ctx.restore();
  }


  function drawSimpleTicks() {
    ctx.save();
    ctx.strokeStyle = "#cccccc";
    ctx.lineWidth = 1;

    const axisY = height / 2;
    const tickSpacing = 50; 

    ctx.beginPath();
    for (let x = 0; x <= width; x += tickSpacing) {
      ctx.moveTo(x, axisY - 4);
      ctx.lineTo(x, axisY + 4);
    }
    ctx.stroke();
    ctx.restore();
  }
  document.getElementById("clearButton").addEventListener("click", function(){
     ctx.clearRect(0, 0, width, height)
    //colorIndex = 0;
  });
  document.getElementById("drawButton").addEventListener("click", function () {
    const a =parseFloat(document.getElementById("aInput").value);
    const b = parseFloat(document.getElementById("bInput").value);
    const n = parseFloat(document.getElementById("nInput").value);

    xMin = parseFloat(document.getElementById("xMinInput").value);
    xMax = parseFloat(document.getElementById("xMaxInput").value);

    if (xMax <= xMin) {
      document.getElementById("message").textContent = "x max musí být větší než x min!";
      return;
    }

    document.getElementById("message").textContent = "";


    const y1 = a * xMin + b;
    const y2 = a * xMax + b;

    yMin = Math.min(y1, y2) - 1;
    yMax = Math.max(y1, y2) + 1;

    //ctx.clearRect(0, 0, width, height);

    drawAxesWithTicks(xMin, xMax, yMin, yMax);

   const color = `rgb(
  ${Math.floor(Math.random() * 256)}, 
  ${Math.floor(Math.random() * 256)}, 
  ${Math.floor(Math.random() * 256)})`;

const colorg = getNextColor();
ctx.strokeStyle = colorg;

legendItems.push({ a, b, n, color: colorg });

if (legendItems.length > MAX_LEGEND_ITEMS) {
  legendItems.shift();
}

updateLegendHTML();
 
    for (let x = xMin; x <= xMax; x += (xMax - xMin) / 600) {
      const y = a * x**n + b;
      const p = toScreen(x, y);
      ctx.lineTo(p.x, p.y);
    }

    ctx.stroke();
  });

let drawing = false;
  canvas.addEventListener("mousedown", () => drawing = true);
  canvas.addEventListener("mouseup", () => drawing = false);
  canvas.addEventListener("mousedown", draw);
  canvas.addEventListener("mousemove", draw);



  function draw(event) {
    if (!drawing) return;
  ctx.lineWidth = 2;
    ctx.lineCap = "round";
    ctx.strokeStyle = `rgb(
                            ${Math.floor(Math.random() * 256)}, 
                            ${Math.floor(Math.random() * 256)}, 
                            ${Math.floor(Math.random() * 256)})`;

    ctx.lineTo(event.offsetX, event.offsetY);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(event.offsetX, event.offsetY);
  }

  const legendItems = [];
  const MAX_LEGEND_ITEMS = 10;

  function updateLegendHTML() {
  const legendDiv = document.getElementById("legend");

  legendDiv.innerHTML = "<b>Legenda</b><br>";

  legendItems.forEach(item => {
    const line = document.createElement("div");
    line.style.color = item.color;
    line.textContent = `a: ${item.a} b: ${item.b} n: ${item.n}`;
    legendDiv.appendChild(line);
  });
}

const autoColors = ["red", "orange", "yellow", "green", "blue", "purple"];
let colorIndex = 0;

function getNextColor() {
  const color = autoColors[colorIndex];
  colorIndex = (colorIndex + 1) % autoColors.length;
  return color;
}
