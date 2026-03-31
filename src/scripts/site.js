export function setupSiteInteractions() {
  setupReveal();
  setupMobileMenu();
  setupLeadEntry();
  setupFeedbackBoard();
  setupHeaderState();
  setupHeroPanelMotion();
}

const BLACKBOARD_API = "/api/messages";
const SESSION_STORAGE_KEY = "wangzhan-blackboard-session";
const LOCAL_MESSAGE_STORAGE_KEY = "wangzhan-blackboard-messages";

function setupReveal() {
  const items = document.querySelectorAll(".reveal");

  if (!("IntersectionObserver" in window)) {
    items.forEach((item) => item.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.18,
      rootMargin: "0px 0px -40px 0px"
    }
  );

  items.forEach((item) => observer.observe(item));
}

function setupMobileMenu() {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".site-nav");

  if (!toggle || !nav) {
    return;
  }

  toggle.addEventListener("click", () => {
    const nextExpanded = toggle.getAttribute("aria-expanded") !== "true";
    toggle.setAttribute("aria-expanded", String(nextExpanded));
    nav.classList.toggle("is-open", nextExpanded);
    document.body.classList.toggle("nav-open", nextExpanded);
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      toggle.setAttribute("aria-expanded", "false");
      nav.classList.remove("is-open");
      document.body.classList.remove("nav-open");
    });
  });
}

function setupLeadEntry() {
  const entry = document.querySelector("[data-lead-entry]");
  const trigger = document.querySelector("[data-lead-trigger]");
  const ctaSection = document.querySelector("#cta");
  const status = document.querySelector("[data-lead-status]");
  const modal = document.querySelector("[data-contact-modal]");
  const closeButtons = document.querySelectorAll("[data-contact-close]");

  if (!entry || !trigger || !modal) {
    return;
  }

  const formUrl = entry.dataset.formUrl?.trim();
  const successKey = entry.dataset.successKey || "contact";
  const successValue = entry.dataset.successValue || "submitted";
  const popupWidth = 1100;
  const popupHeight = 840;

  const warmSurveyNetwork = () => {
    if (!formUrl) {
      return;
    }

    try {
      const origin = new URL(formUrl).origin;
      const existing = document.head.querySelector(`[data-preconnect="${origin}"]`);

      if (existing) {
        return;
      }

      const preconnect = document.createElement("link");
      preconnect.rel = "preconnect";
      preconnect.href = origin;
      preconnect.crossOrigin = "anonymous";
      preconnect.dataset.preconnect = origin;

      const dnsPrefetch = document.createElement("link");
      dnsPrefetch.rel = "dns-prefetch";
      dnsPrefetch.href = origin;
      dnsPrefetch.dataset.preconnect = origin;

      document.head.append(preconnect, dnsPrefetch);
    } catch {
      return;
    }
  };

  const updateStatus = (message, state = "default") => {
    if (!status) {
      return;
    }

    status.textContent = message;
    status.dataset.state = state;
  };

  const openModal = () => {
    modal.hidden = false;
    document.body.classList.add("modal-open");
  };

  const closeModal = () => {
    modal.hidden = true;
    if (surveyModal.hidden) {
      document.body.classList.remove("modal-open");
    }
  };

  const openSurveyWindow = () => {
    if (!formUrl) {
      updateStatus("问卷链接暂未配置。", "error");
      return;
    }

    warmSurveyNetwork();

    const left = Math.max(Math.round((window.screen.width - popupWidth) / 2), 40);
    const top = Math.max(Math.round((window.screen.height - popupHeight) / 2), 40);
    const features = [
      "popup=yes",
      "toolbar=no",
      "location=yes",
      "status=no",
      "menubar=no",
      "scrollbars=yes",
      "resizable=yes",
      `width=${popupWidth}`,
      `height=${popupHeight}`,
      `left=${left}`,
      `top=${top}`
    ].join(",");

    const popup = window.open(formUrl, "scriptLeadEntry", features);

    if (popup) {
      popup.focus();
      updateStatus("已为你打开独立填写窗，官网页面会保持在当前页。", "success");
      return;
    }

    window.open(formUrl, "_blank", "noopener,noreferrer");
    updateStatus("浏览器拦截了独立填写窗，已改为新标签页打开。", "warning");
  };

  trigger.addEventListener("click", (event) => {
    event.preventDefault();
    openSurveyWindow();
  });

  ["pointerenter", "focus", "touchstart"].forEach((eventName) => {
    trigger.addEventListener(
      eventName,
      () => {
        warmSurveyNetwork();
      },
      { passive: true, once: true }
    );
  });

  if ("IntersectionObserver" in window && ctaSection) {
    const preloadObserver = new IntersectionObserver(
      (entries, observer) => {
        const hasVisibleEntry = entries.some((entry) => entry.isIntersecting);

        if (hasVisibleEntry) {
          warmSurveyNetwork();
          observer.disconnect();
        }
      },
      {
        rootMargin: "240px 0px"
      }
    );

    preloadObserver.observe(ctaSection);
  } else {
    warmSurveyNetwork();
  }

  if ("requestIdleCallback" in window) {
    window.requestIdleCallback(() => {
      warmSurveyNetwork();
    });
  } else {
    window.setTimeout(() => {
      warmSurveyNetwork();
    }, 1200);
  }

  closeButtons.forEach((button) => {
    button.addEventListener("click", closeModal);
  });

  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      if (!modal.hidden) {
        closeModal();
      }
    }
  });

  const searchParams = new URLSearchParams(window.location.search);
  const isSuccessReturn = searchParams.get(successKey) === successValue;

  if (isSuccessReturn) {
    warmSurveyNetwork();
    openModal();
    updateStatus("已收到你的提交，欢迎继续通过二维码和我们联系。", "success");
    searchParams.delete(successKey);
    const nextSearch = searchParams.toString();
    const nextUrl = `${window.location.pathname}${nextSearch ? `?${nextSearch}` : ""}${window.location.hash || "#cta"}`;
    window.history.replaceState({}, "", nextUrl);
  }
}

function setupHeaderState() {
  const header = document.querySelector(".site-header");

  if (!header) {
    return;
  }

  const handleScroll = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 12);
  };

  handleScroll();
  window.addEventListener("scroll", handleScroll, { passive: true });
}

function setupHeroPanelMotion() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }

  const panel = document.querySelector(".hero-panel");
  const boardSurface = document.querySelector(".blackboard__surface");

  if (!panel || !boardSurface) {
    return;
  }

  const resetMotion = () => {
    panel.style.setProperty("--hero-tilt-x", "0deg");
    panel.style.setProperty("--hero-tilt-y", "0deg");
    boardSurface.style.setProperty("--glare-x", "26%");
    boardSurface.style.setProperty("--glare-y", "24%");
  };

  resetMotion();

  panel.addEventListener("pointermove", (event) => {
    if (window.innerWidth < 821) {
      resetMotion();
      return;
    }

    const bounds = panel.getBoundingClientRect();
    const offsetX = (event.clientX - bounds.left) / bounds.width;
    const offsetY = (event.clientY - bounds.top) / bounds.height;
    const tiltY = (offsetX - 0.5) * 5;
    const tiltX = (0.5 - offsetY) * 4;

    panel.style.setProperty("--hero-tilt-x", `${tiltX.toFixed(2)}deg`);
    panel.style.setProperty("--hero-tilt-y", `${tiltY.toFixed(2)}deg`);
    boardSurface.style.setProperty("--glare-x", `${(offsetX * 100).toFixed(1)}%`);
    boardSurface.style.setProperty("--glare-y", `${(offsetY * 100).toFixed(1)}%`);
  });

  panel.addEventListener("pointerleave", resetMotion);
  window.addEventListener("resize", resetMotion);
}

function setupFeedbackBoard() {
  const wall = document.querySelector("[data-danmaku-wall]");
  const form = document.querySelector("[data-blackboard-form]");

  if (!wall || !form) {
    return;
  }

  const input = form.querySelector('input[name="message"]');
  const feedback = document.querySelector(".blackboard-feedback");
  const revokeButton = document.querySelector("[data-blackboard-revoke]");
  const seeds = readSeedMessages(wall);
  const userItems = new Map();
  const seenMessageIds = new Set();
  const sessionId = getBlackboardSessionId();

  let laneIndex = 0;
  let seedIndex = 0;
  let canRevoke = false;

  const getLaneTop = () => {
    const lanes = window.innerWidth < 720 ? 3 : 4;
    const laneHeight = 46;
    const top = 18 + (laneIndex % lanes) * laneHeight;
    laneIndex += 1;
    return top;
  };

  const spawnDanmaku = (message, options = {}) => {
    if (!message?.content) {
      return null;
    }

    const item = document.createElement("span");
    item.className = "danmaku-item";
    item.textContent = message.content;
    item.style.top = `${getLaneTop()}px`;

    if (options.highlight) {
      item.dataset.highlight = "true";
    }

    if (message.session_id === sessionId) {
      item.dataset.userOwned = "true";
    }

    if (message.id) {
      item.dataset.messageId = String(message.id);
      seenMessageIds.add(message.id);
    }

    wall.appendChild(item);

    const stageWidth = wall.clientWidth;
    const itemWidth = item.offsetWidth;
    const startX = stageWidth + 48;
    const endX = -itemWidth - 80;
    const duration = options.duration ?? 10000 + Math.random() * 5000;

    const animation = item.animate(
      [
        { transform: `translateX(${startX}px)` },
        { transform: `translateX(${endX}px)` }
      ],
      {
        duration,
        easing: "linear",
        fill: "forwards"
      }
    );

    const cleanup = () => {
      if (message.id) {
        userItems.delete(message.id);
      }
      item.remove();
      syncRevokeButton();
    };

    animation.onfinish = () => {
      cleanup();
    };

    if (message.session_id === sessionId && message.id) {
      userItems.set(message.id, { item, animation, message });
      syncRevokeButton();
    }

    return item;
  };

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    submitMessage();
  });

  revokeButton?.addEventListener("click", () => {
    revokeLatestMessage();
  });

  bootstrapBoard();

  async function bootstrapBoard() {
    const messages = await fetchMessages();
    canRevoke = messages.some((message) => message.session_id === sessionId);

    if (messages.length > 0) {
      messages.slice(-6).forEach((message, index) => {
        window.setTimeout(() => {
          spawnDanmaku(message, {
            duration: 11000 + index * 700,
            highlight: message.session_id === sessionId
          });
        }, index * 420);
      });
    } else {
      seeds.slice(0, 4).forEach((content, index) => {
        window.setTimeout(() => {
          spawnDanmaku(
            {
              id: `seed-${index}`,
              content,
              session_id: "seed"
            },
            { duration: 11000 + index * 700 }
          );
        }, index * 420);
      });
    }

    window.setInterval(async () => {
      const freshMessages = await fetchMessages();
      const unseen = freshMessages.filter((message) => !seenMessageIds.has(message.id));

      if (unseen.length === 0 && freshMessages.length === 0) {
        spawnDanmaku(
          {
            id: `seed-loop-${seedIndex}`,
            content: seeds[seedIndex % seeds.length],
            session_id: "seed"
          },
          { duration: 12000 + (seedIndex % 3) * 600 }
        );
        seedIndex += 1;
        return;
      }

      const queue = unseen.length > 0 ? unseen : [freshMessages[seedIndex % freshMessages.length]];

      queue.forEach((message, index) => {
        window.setTimeout(() => {
          spawnDanmaku(message, {
            duration: 11000 + index * 600,
            highlight: message.session_id === sessionId
          });
        }, index * 300);
      });

      seedIndex += 1;
    }, 7000);

    syncRevokeButton();
  }

  async function submitMessage() {
    const content = input.value.trim().slice(0, 26);

    if (!content) {
      feedback.textContent = "先写一句你想说的话，再发到黑板上。";
      feedback.dataset.state = "error";
      return;
    }

    try {
      const response = await fetch(BLACKBOARD_API, {
        method: "POST",
        headers: {
          "content-type": "application/json"
        },
        body: JSON.stringify({
          content,
          sessionId
        })
      });

      if (!response.ok) {
        throw new Error("post_failed");
      }

      const result = await response.json();
      const message = result.message;

      spawnDanmaku(message, {
        duration: 12000,
        highlight: true
      });

      feedback.textContent = "你的吐槽已经贴上黑板了。";
      feedback.dataset.state = "success";
      canRevoke = true;
      form.reset();
      input.focus();
    } catch {
      const localMessage = saveLocalMessage(content, sessionId);

      spawnDanmaku(localMessage, {
        duration: 12000,
        highlight: true
      });

      feedback.textContent = "已保存到本地预览模式，刷新后仍会保留。";
      feedback.dataset.state = "success";
      canRevoke = true;
      form.reset();
      input.focus();
    }

    syncRevokeButton();
  }

  async function revokeLatestMessage() {
    try {
      const response = await fetch(BLACKBOARD_API, {
        method: "DELETE",
        headers: {
          "content-type": "application/json"
        },
        body: JSON.stringify({
          sessionId
        })
      });

      if (!response.ok) {
        throw new Error("revoke_failed");
      }

      const result = await response.json();
      const revokedId = result.revokedId;
      const activeItem = userItems.get(revokedId);

      if (activeItem) {
        activeItem.animation.cancel();
        activeItem.item.remove();
        userItems.delete(revokedId);
      }

      feedback.textContent = "已撤回你上一条吐槽。";
      feedback.dataset.state = "success";
      canRevoke = userItems.size > 0 || readLocalMessages().some((item) => item.session_id === sessionId);
      syncRevokeButton();
      input.focus();
    } catch {
      const revokedId = revokeLocalLatestMessage(sessionId);

      if (!revokedId) {
        feedback.textContent = "当前没有可撤回的吐槽。";
        feedback.dataset.state = "error";
        return;
      }

      const activeItem = userItems.get(revokedId);

      if (activeItem) {
        activeItem.animation.cancel();
        activeItem.item.remove();
        userItems.delete(revokedId);
      }

      feedback.textContent = "已撤回你上一条吐槽。";
      feedback.dataset.state = "success";
      canRevoke = userItems.size > 0 || readLocalMessages().some((item) => item.session_id === sessionId);
      syncRevokeButton();
    }
  }

  function syncRevokeButton() {
    if (!revokeButton) {
      return;
    }

    revokeButton.disabled = !canRevoke;
  }
}

function readSeedMessages(wall) {
  try {
    const raw = wall.dataset.messages;
    const parsed = JSON.parse(raw);

    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed;
    }
  } catch {
    return ["欢迎把你最真实的想法发到黑板上"];
  }

  return ["欢迎把你最真实的想法发到黑板上"];
}

async function fetchMessages() {
  try {
    const response = await fetch(`${BLACKBOARD_API}?limit=20`, {
      headers: {
        accept: "application/json"
      }
    });

    if (!response.ok) {
      return [];
    }

    const result = await response.json();
    return Array.isArray(result.messages) ? result.messages : [];
  } catch {
    return readLocalMessages();
  }
}

function getBlackboardSessionId() {
  const existing = window.localStorage.getItem(SESSION_STORAGE_KEY);

  if (existing) {
    return existing;
  }

  const nextId = window.crypto?.randomUUID?.() || `session-${Date.now()}`;
  window.localStorage.setItem(SESSION_STORAGE_KEY, nextId);
  return nextId;
}

function readLocalMessages() {
  try {
    const raw = window.localStorage.getItem(LOCAL_MESSAGE_STORAGE_KEY);
    const parsed = JSON.parse(raw || "[]");

    if (Array.isArray(parsed)) {
      return parsed.filter(
        (item) =>
          item &&
          item.id &&
          item.content &&
          item.session_id &&
          !item.revoked_at
      );
    }
  } catch {
    return [];
  }

  return [];
}

function saveLocalMessage(content, sessionId) {
  const messages = readLocalMessages();
  const message = {
    id: `local-${Date.now()}-${Math.random().toString(16).slice(2, 8)}`,
    content,
    session_id: sessionId,
    created_at: Date.now()
  };

  messages.push(message);
  window.localStorage.setItem(LOCAL_MESSAGE_STORAGE_KEY, JSON.stringify(messages.slice(-40)));

  return message;
}

function revokeLocalLatestMessage(sessionId) {
  try {
    const raw = window.localStorage.getItem(LOCAL_MESSAGE_STORAGE_KEY);
    const messages = JSON.parse(raw || "[]");

    if (!Array.isArray(messages)) {
      return null;
    }

    for (let index = messages.length - 1; index >= 0; index -= 1) {
      const message = messages[index];

      if (message?.session_id === sessionId && !message.revoked_at) {
        message.revoked_at = Date.now();
        window.localStorage.setItem(LOCAL_MESSAGE_STORAGE_KEY, JSON.stringify(messages));
        return message.id;
      }
    }
  } catch {
    return null;
  }

  return null;
}
