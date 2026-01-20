const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const socket = new WebSocket("ws://localhost:3000");

let isDrawing = false;

canvas.addEventListener("mousedown", () => {
  isDrawing = true;
  ctx.beginPath();
});

canvas.addEventListener("mouseup", () => {
  isDrawing = false;
});

canvas.addEventListener("mousemove", event => {
  if (!isDrawing) return;

  const x = event.offsetX;
  const y = event.offsetY;

  ctx.strokeStyle = "black";
  ctx.lineWidth = 2;

  ctx.lineTo(x, y);
  ctx.stroke();

  socket.send(JSON.stringify({
    type: "draw",
    x,
    y
  }));
});

socket.onmessage = message => {
  const data = JSON.parse(message.data);

  if (data.type === "draw") {
    ctx.lineTo(data.x, data.y);
    ctx.stroke();
  }
};
