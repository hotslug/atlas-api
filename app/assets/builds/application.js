document.addEventListener("DOMContentLoaded", () => {
  const cursor = document.querySelector(".cursor");
  const ring = document.querySelector(".cursor-ring");
  const revealItems = document.querySelectorAll(".reveal");

  const finePointer = window.matchMedia("(pointer: fine)");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  if (cursor && ring) {
    if (!finePointer.matches || reducedMotion.matches) {
      document.documentElement.classList.add("system-cursor");
    } else {
      const setPosition = (element, x, y) => {
        element.style.left = `${x}px`;
        element.style.top = `${y}px`;
      };

      document.addEventListener("mousemove", (event) => {
        const { clientX, clientY } = event;

        cursor.classList.add("is-visible");
        ring.classList.add("is-visible");

        setPosition(cursor, clientX, clientY);
        setPosition(ring, clientX, clientY);
      });

      document.addEventListener("mouseleave", () => {
        cursor.classList.remove("is-visible");
        ring.classList.remove("is-visible");
      });

      document.querySelectorAll("a, button, input, textarea, select, [role='button']").forEach((element) => {
        element.addEventListener("mouseenter", () => {
          cursor.classList.add("is-active");
          ring.classList.add("is-active");
        });

        element.addEventListener("mouseleave", () => {
          cursor.classList.remove("is-active");
          ring.classList.remove("is-active");
        });
      });
    }
  }

  if (!revealItems.length) return;

  if (reducedMotion.matches || !("IntersectionObserver" in window)) {
    revealItems.forEach((element) => element.classList.add("visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -10% 0px" }
  );

  revealItems.forEach((element) => observer.observe(element));
});
