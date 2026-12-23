// Chat widget. The answers live in replies.js.
(function () {
  "use strict";

  // --- Element references ---
  const root = document.getElementById("chatbot");
  const launcher = document.getElementById("chatbotLauncher");
  const closeBtn = document.getElementById("chatbotClose");
  const badge = document.getElementById("chatbotBadge");
  const messages = document.getElementById("chatbotMessages");
  const quick = document.getElementById("chatbotQuick");
  const form = document.getElementById("chatbotForm");
  const input = document.getElementById("chatbotInput");

  // --- Open / close toggle ---
  function openChat() {
    root.classList.add("chatbot--open");
    badge.classList.add("chatbot__badge--hidden");
    launcher.setAttribute("aria-label", "Close chat");
    launcher.setAttribute("aria-expanded", "true");
    input.focus();
  }

  function closeChat() {
    root.classList.remove("chatbot--open");
    launcher.setAttribute("aria-label", "Open chat");
    launcher.setAttribute("aria-expanded", "false");
    if (root.contains(document.activeElement)) launcher.focus();
  }

  function toggleChat() {
    if (root.classList.contains("chatbot--open")) {
      closeChat();
    } else {
      openChat();
    }
  }

  launcher.addEventListener("click", toggleChat);
  closeBtn.addEventListener("click", closeChat);

  // Close on Escape
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && root.classList.contains("chatbot--open")) {
      closeChat();
    }
  });

  const heroButtons = document.querySelector(".hero__buttons");
  if (heroButtons && "IntersectionObserver" in window) {
    new IntersectionObserver(function (entries) {
      root.classList.toggle("chatbot--waiting", entries[entries.length - 1].isIntersecting);
      // The tall margin counts everything below the screen as in view too, so only scrolling past ends the wait.
    }, { rootMargin: "0px 0px 9999px 0px" }).observe(heroButtons);
  }

  // --- Message helpers ---
  function scrollToBottom() {
    messages.scrollTop = messages.scrollHeight;
  }

  function addMessage(text, sender) {
    const el = document.createElement("div");
    el.className = "chatbot__msg chatbot__msg--" + sender;
    el.textContent = text;
    messages.appendChild(el);
    scrollToBottom();
  }

  function showTyping() {
    const el = document.createElement("div");
    el.className = "chatbot__typing";
    el.innerHTML = "<span></span><span></span><span></span>";
    messages.appendChild(el);
    scrollToBottom();
    return el;
  }

  function botRespond(userText) {
    const typing = showTyping();
    setTimeout(function () {
      typing.remove();
      addMessage(getBotReply(userText), "bot");
    }, 900);
  }

  function handleUserMessage(text) {
    const clean = text.trim();
    if (!clean) return;
    addMessage(clean, "user");
    quick.classList.add("chatbot__quick--hidden");
    botRespond(clean);
  }

  // --- Handlers ---
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    handleUserMessage(input.value);
    input.value = "";
    input.focus();
  });

  quick.querySelectorAll(".chatbot__chip").forEach(function (chip) {
    chip.addEventListener("click", function () {
      handleUserMessage(chip.dataset.reply);
      input.focus();
    });
  });
})();
