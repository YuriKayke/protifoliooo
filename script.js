document.addEventListener("DOMContentLoaded", () => {
  // 1. Animação de entrada (fade-up)
  const animatedElements = document.querySelectorAll(".animate-fade-up");
  animatedElements.forEach((el) => {
    el.style.animation = "fade-up 0.8s ease-out both";
  });

  const progressFills = document.querySelectorAll(".progress-fill");
  
  const fillBar = (el) => {
    const width = el.getAttribute("data-width") || "0";
    el.style.width = width + "%";
  };

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            fillBar(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    progressFills.forEach((fill) => observer.observe(fill));
  } else {
    progressFills.forEach(fillBar); 
  }
});