document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('year').textContent = new Date().getFullYear();

  // Change theme color
  document.getElementById('themeColor').addEventListener('input', e => {
    document.documentElement.style.setProperty('--primary', e.target.value);
  });

  // Download resume
  document.getElementById('downloadResume').addEventListener('click', () => {
    const text = document.getElementById('resumeText').innerText;
    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Kaushal_Kumar_Resume.txt';
    a.click();
    URL.revokeObjectURL(url);
  });

  // Particle animation
  const canvas = document.getElementById('particles');
  const ctx = canvas.getContext('2d');
  let particles = [];
  const resize = () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  };
  window.addEventListener('resize', resize);
  resize();

  class Particle {
    constructor() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.size = Math.random() * 3 + 1;
      this.speedX = (Math.random() - 0.5) * 1.5;
      this.speedY = (Math.random() - 0.5) * 1.5;
      this.color = `hsl(${Math.random() * 360},70%,60%)`;
    }
    update() {
      this.x += this.speedX;
      this.y += this.speedY;
      if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
      if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
    }
    draw() {
      ctx.fillStyle = this.color;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  const createParticles = (num) => {
    for (let i = 0; i < num; i++) {
      particles.push(new Particle());
    }
  };
  createParticles(80);

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => { p.update(); p.draw(); });
    requestAnimationFrame(animate);
  }
  animate();

  // Magic button: add burst of particles
  document.getElementById('magicBtn').addEventListener('click', () => {
    for (let i = 0; i < 50; i++) particles.push(new Particle());
  });
});
