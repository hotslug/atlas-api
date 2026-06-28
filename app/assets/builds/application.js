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
  if (revealItems.length) {
    if (reducedMotion.matches || !("IntersectionObserver" in window)) {
      revealItems.forEach((element) => element.classList.add("visible"));
    } else {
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
    }
  }

  const playgroundRoot = document.querySelector("[data-playground-root]");

  if (playgroundRoot) {
    const targets = {
      queryInput: playgroundRoot.querySelector('[data-playground-target="queryInput"]'),
      engineLabel: playgroundRoot.querySelector('[data-playground-target="engineLabel"]'),
      statusCode: playgroundRoot.querySelector('[data-playground-target="statusCode"]'),
      responseTime: playgroundRoot.querySelector('[data-playground-target="responseTime"]'),
      sortLabel: playgroundRoot.querySelector('[data-playground-target="sortLabel"]'),
      jsonOrganic: playgroundRoot.querySelector('[data-playground-target="jsonOrganic"]'),
      jsonShopping: playgroundRoot.querySelector('[data-playground-target="jsonShopping"]'),
      jsonJobs: playgroundRoot.querySelector('[data-playground-target="jsonJobs"]'),
      resultsOrganic: playgroundRoot.querySelector('[data-playground-target="resultsOrganic"]'),
      resultsShopping: playgroundRoot.querySelector('[data-playground-target="resultsShopping"]'),
      resultsJobs: playgroundRoot.querySelector('[data-playground-target="resultsJobs"]'),
      snippetCurl: playgroundRoot.querySelector('[data-playground-target="snippetCurl"]'),
      snippetPython: playgroundRoot.querySelector('[data-playground-target="snippetPython"]'),
      snippetNode: playgroundRoot.querySelector('[data-playground-target="snippetNode"]'),
      snippetRuby: playgroundRoot.querySelector('[data-playground-target="snippetRuby"]'),
      resultsCount: playgroundRoot.querySelector('[data-playground-target="resultsCount"]')
    };

    const setActive = (elements, current) => {
      elements.forEach((element) => {
        element.classList.toggle("active", element === current);
      });
    };

    const setVisibleKind = (kind) => {
      const kinds = ["organic", "shopping", "jobs"];
      kinds.forEach((name) => {
        targets[`json${name.charAt(0).toUpperCase()}${name.slice(1)}`]?.classList.toggle("pg-hidden", name !== kind);
        targets[`results${name.charAt(0).toUpperCase()}${name.slice(1)}`]?.classList.toggle("pg-hidden", name !== kind);
      });

      if (targets.sortLabel) {
        const label = kind === "shopping" ? "Sort: price + relevance" : kind === "jobs" ? "Sort: newest" : "Sort: relevance";
        targets.sortLabel.textContent = label;
      }
    };

    const setSnippet = (name) => {
      ["curl", "python", "node", "ruby"].forEach((key) => {
        targets[`snippet${key.charAt(0).toUpperCase()}${key.slice(1)}`]?.classList.toggle("pg-hidden", key !== name);
      });
    };

    playgroundRoot.querySelectorAll("[data-playground-preset]").forEach((button) => {
      button.addEventListener("click", () => {
        const query = button.dataset.playgroundPresetQueryValue;
        const engine = button.dataset.playgroundPresetEngineValue;
        const kind = button.dataset.playgroundPresetKindValue;
        const resultsCount = button.dataset.playgroundPresetResultsValue;

        if (targets.queryInput) targets.queryInput.value = query;
        if (targets.engineLabel) targets.engineLabel.textContent = engine;
        if (targets.responseTime) {
          targets.responseTime.textContent = kind === "shopping" ? "0.82s" : kind === "jobs" ? "0.93s" : "1.14s";
        }
        if (targets.resultsCount && resultsCount) targets.resultsCount.textContent = resultsCount;

        setVisibleKind(kind);
        setActive(Array.from(playgroundRoot.querySelectorAll("[data-playground-preset]")), button);
        const matchingKindChip = playgroundRoot.querySelector(`[data-playground-kind][data-playground-kind-value="${kind}"]`);
        if (matchingKindChip) {
          setActive(Array.from(playgroundRoot.querySelectorAll("[data-playground-kind]")), matchingKindChip);
        }
      });
    });

    playgroundRoot.querySelectorAll("[data-playground-kind]").forEach((button) => {
      button.addEventListener("click", () => {
        setVisibleKind(button.dataset.playgroundKindValue);
        setActive(Array.from(playgroundRoot.querySelectorAll("[data-playground-kind]")), button);
      });
    });

    playgroundRoot.querySelectorAll("[data-playground-snippet]").forEach((button) => {
      button.addEventListener("click", () => {
        setSnippet(button.dataset.playgroundSnippetValue);
        setActive(Array.from(playgroundRoot.querySelectorAll("[data-playground-snippet]")), button);
      });
    });

    const runQuery = playgroundRoot.querySelector("[data-playground-run-query]");
    if (runQuery) {
      runQuery.addEventListener("click", () => {
        if (targets.statusCode) targets.statusCode.textContent = "200 OK";
      });
    }

    setVisibleKind("organic");
    setSnippet("curl");
  }
});
