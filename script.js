let target = 0;
let current = 0;

window.addEventListener("scroll", () => {
  target = window.scrollY;

  const heroText = document.querySelector(".hero-content");

  if (target > 100) {
    heroText.classList.add("hide");
  } else {
    heroText.classList.remove("hide");
  }
});


function animate() {
  current += (target - current) * 0.06;

  document.querySelector(".bg").style.transform =
    `translateY(${current * 0.2}px) scale(1.1)`;

  document.querySelector(".city").style.transform =
    `translateY(${current * 0.4}px)`;

  document.querySelector(".glow").style.transform =
    `translateY(${current * 0.6}px)`;

  document.querySelector(".scooter").style.transform =
    `translateX(-50%) translateY(${current * 0.25}px)`;

  document.querySelector(".p1").style.transform =
    `translateY(${current * 0.7}px)`;

  document.querySelector(".p2").style.transform =
    `translateY(${current * 0.5}px)`;

  document.querySelector(".p3").style.transform =
    `translateY(${current * 0.9}px)`;

  document.querySelector(".p4").style.transform =
    `translateY(${current * 0.3}px)`;

  document.querySelector(".f1").style.transform =
    `translateY(${current * 0.9}px)`;

  document.querySelector(".f2").style.transform =
    `translateY(${current * 0.6}px)`;

  document.querySelector(".f3").style.transform =
    `translateY(${current * 0.4}px)`;

  requestAnimationFrame(animate);
}

animate();


function fadeHero() {
  document.querySelector(".hero-content").classList.add("hide");
}