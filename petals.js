(function () {
  const canvas = document.createElement("canvas");
  canvas.id = "petalsCanvas";
  
  // Mobile responsive layout settings
  Object.assign(canvas.style, {
    position: "absolute",
    top: "0", 
    left: "0",
    width: "100%",      // Changed from 800px to fill the full mobile width
    height: "100%",     // Changed from 600px to fill the full mobile height
    pointerEvents: "none",
    zIndex: "9",
  });
  document.querySelector(".app").appendChild(canvas);

  const ctx = canvas.getContext("2d");

  // Dynamic dimension management tracking variables
  let width = window.innerWidth;
  let height = window.innerHeight;
  canvas.width = width;
  canvas.height = height;

  // Handles smooth canvas resizing when switching orientation (Portrait <-> Landscape)
  window.addEventListener("resize", () => {
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;
  });

  function drawPetal(x, y, size, angle, opacity) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.globalAlpha = opacity;

    const g = ctx.createRadialGradient(0, -size * 0.2, 0, 0, 0, size);
    g.addColorStop(0, "rgba(255, 255, 255, 0.95)");
    g.addColorStop(0.5, "rgba(255, 220, 225, 0.6)");
    g.addColorStop(1, "rgba(255, 180, 190, 0)");

    ctx.beginPath();
    ctx.ellipse(0, 0, size * 0.42, size, 0, 0, Math.PI * 2);
    ctx.fillStyle = g;
    ctx.shadowColor = "rgba(255, 255, 255, 0.8)";
    ctx.shadowBlur = 6;
    ctx.fill();
    ctx.restore();
  }

  function spawnPetal(randomY = false) {
    return {
      x: Math.random() * width,                  // Dynamic spawn boundary width
      y: randomY ? Math.random() * height : -20, // Dynamic spawn boundary height
      size: 7 + Math.random() * 11,
      speedY: 0.5 + Math.random() * 0.8,
      speedX: (Math.random() - 0.5) * 0.5,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.03,
      opacity: 0.55 + Math.random() * 0.4,
      wobble: Math.random() * Math.PI * 2,
      wobbleSpeed: 0.015 + Math.random() * 0.02,
    };
  }

  // Slightly increased total petal count to look fuller on tall portrait mobile layouts
  const petals = Array.from({ length: 30 }, () => spawnPetal(true));

  function animate() {
    ctx.clearRect(0, 0, width, height); // Dynamically clears exact screen container specs
    
    petals.forEach((p, i) => {
      p.wobble += p.wobbleSpeed;
      p.x += p.speedX + Math.sin(p.wobble) * 0.6;
      p.y += p.speedY;
      p.angle += p.spin;
      
      drawPetal(p.x, p.y, p.size, p.angle, p.opacity);
      
      // If the petal passes the bottom of the phone's unique viewport screen height, recycle it
      if (p.y > height + 20) {
        petals[i] = spawnPetal(false);
      }
    });
    requestAnimationFrame(animate);
  }

  animate();
})();