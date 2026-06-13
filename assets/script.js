const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");
const pageId = document.body.dataset.page;

if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });
}

if (pageId && navLinks) {
  navLinks.querySelectorAll("a").forEach((link) => {
    const href = link.getAttribute("href") || "";
    if (
      (pageId === "home" && href === "index.html") ||
      (pageId === "methods" && href === "methods.html") ||
      (pageId === "species" && href === "species.html") ||
      (pageId === "gear" && href === "gear.html") ||
      (pageId === "news" && href === "news.html") ||
      (pageId === "tips" && href === "tips.html") ||
      (pageId === "tutorials" && href === "tutorials.html") ||
      (pageId === "articles" && href === "articles.html") ||
      (pageId === "article" && href === "articles.html") ||
      (pageId === "category" && href === "articles.html") ||
      (pageId === "faq" && href === "faq.html")
    ) {
      link.classList.add("active");
    }
  });
}

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.12 }
);

document
  .querySelectorAll(".info-card, .species-card, .gear-panel, .timeline article, .comment-shell, .topic-card, .tips-panel, .article-card, .faq-item, .side-card")
  .forEach((element) => {
    element.classList.add("reveal");
    observer.observe(element);
  });

const currentYear = document.getElementById("current-year");
if (currentYear) {
  currentYear.textContent = String(new Date().getFullYear());
}

const giscusConfig = {
  enabled: false,
  repo: "linhao7643-spec/diaoyu-site",
  repoId: "REPLACE_WITH_REPO_ID",
  category: "General",
  categoryId: "REPLACE_WITH_CATEGORY_ID",
  mapping: "pathname",
  strict: "0",
  reactionsEnabled: "1",
  emitMetadata: "0",
  inputPosition: "top",
  theme: "light",
  lang: "zh-CN"
};

function initGiscus() {
  if (!giscusConfig.enabled) {
    return;
  }

  const guide = document.getElementById("giscus-guide");
  const container = document.getElementById("giscus-container");

  if (guide) {
    guide.style.display = "none";
  }

  if (!container) {
    return;
  }

  const script = document.createElement("script");
  script.src = "https://giscus.app/client.js";
  script.async = true;
  script.crossOrigin = "anonymous";
  script.setAttribute("data-repo", giscusConfig.repo);
  script.setAttribute("data-repo-id", giscusConfig.repoId);
  script.setAttribute("data-category", giscusConfig.category);
  script.setAttribute("data-category-id", giscusConfig.categoryId);
  script.setAttribute("data-mapping", giscusConfig.mapping);
  script.setAttribute("data-strict", giscusConfig.strict);
  script.setAttribute("data-reactions-enabled", giscusConfig.reactionsEnabled);
  script.setAttribute("data-emit-metadata", giscusConfig.emitMetadata);
  script.setAttribute("data-input-position", giscusConfig.inputPosition);
  script.setAttribute("data-theme", giscusConfig.theme);
  script.setAttribute("data-lang", giscusConfig.lang);

  container.appendChild(script);
}

initGiscus();
