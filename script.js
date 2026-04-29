const canvas = document.getElementById("matrix");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

// الحروف
const letters = "アカサタナハマヤラ0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const fontSize = 16;
let columns = canvas.width / fontSize;

let drops = Array.from({ length: columns }, () => 1);

// اللون
let colorMode = "pink";

// الماوس
let mouse = { x: 0, y: 0 };

window.addEventListener("mousemove", (e) => {
    mouse.x = e.x;
    mouse.y = e.y;
});

// resize
window.addEventListener("resize", () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

// تبديل اللون
window.addEventListener("click", () => {
    colorMode = colorMode === "pink" ? "green" : "pink";
});

// رسم
function draw() {
    // خلفية fade
    ctx.fillStyle = "rgba(0,0,0,0.07)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // glow
    ctx.shadowBlur = 15;

    if (colorMode === "pink") {
        ctx.fillStyle = "#ff2a6d";
        ctx.shadowColor = "#ff2a6d";
    } else {
        ctx.fillStyle = "#00ff9f";
        ctx.shadowColor = "#00ff9f";
    }

    ctx.font = fontSize + "px monospace";

    for (let i = 0; i < drops.length; i++) {
        let x = i * fontSize;
        let y = drops[i] * fontSize;

        // تأثير الهروب من الماوس 💀
        let dx = x - mouse.x;
        let dy = y - mouse.y;
        let distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < 100) {
            y -= 20; // تهرب لفوق
        }

        let text = letters[Math.floor(Math.random() * letters.length)];
        ctx.fillText(text, x, y);

        // reset
        if (y > canvas.height && Math.random() > 0.975) {
            drops[i] = 0;
        }

        drops[i]++;
    }
}

// سرعة ديناميكية
let speed = 33;

setInterval(draw, speed);

// تغيير السرعة بالكيبورد
window.addEventListener("keydown", (e) => {
    if (e.key === "ArrowUp") {
        speed = Math.max(10, speed - 5);
    }
    if (e.key === "ArrowDown") {
        speed += 5;
    }
}); 