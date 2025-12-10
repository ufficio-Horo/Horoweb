// NAV MENU MOBILE
const navToggle = document.getElementById("navToggle");
if (navToggle) {
  navToggle.addEventListener("click", () => {
    document.body.classList.toggle("menu-open");
  });
}

// ANNO FOOTER
const yearSpan = document.getElementById("year");
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}

// DEMO CHAT LOGICA
const chatForm = document.getElementById("chatForm");
const userQuestionInput = document.getElementById("userQuestion");
const chatMessages = document.getElementById("chatMessages");
const chatNote = document.getElementById("chatNote");
const shortcuts = document.querySelectorAll(".shortcut-btn");

let demoUsed = false;
let isReplying = false;

function appendMessage(text, type = "ai") {
  const div = document.createElement("div");
  div.classList.add("chat-message", type);
  div.innerHTML = text;
  chatMessages.appendChild(div);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function appendTyping() {
  const div = document.createElement("div");
  div.classList.add("chat-message", "typing");
  div.dataset.typing = "true";
  div.textContent = "HORO AI sta ragionando sulla tua domanda...";
  chatMessages.appendChild(div);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function removeTyping() {
  const typingEls = chatMessages.querySelectorAll("[data-typing='true']");
  typingEls.forEach(el => el.remove());
}

// Shortcuts che compilano la domanda
shortcuts.forEach(btn => {
  btn.addEventListener("click", () => {
    const example = btn.dataset.example;
    if (userQuestionInput && !demoUsed && !isReplying) {
      userQuestionInput.value = example;
      userQuestionInput.focus();
    }
  });
});

if (chatForm && userQuestionInput && chatMessages) {
  chatForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (demoUsed || isReplying) return;

    const question = userQuestionInput.value.trim();
    if (!question) return;

    // Mostra il messaggio dell'utente
    appendMessage(question, "user");
    userQuestionInput.value = "";
    demoUsed = true;
    isReplying = true;
    userQuestionInput.disabled = true;

    if (chatNote) {
      chatNote.innerHTML =
        "Demo in corso: stiamo generando una risposta di esempio per la tua domanda...";
    }

    appendTyping();

    // Risposta demo dopo ~2 secondi
    setTimeout(() => {
      removeTyping();

      const aiResponse = `
        Se fossi attiva nel tuo salone, HORO AI analizzerebbe:
        <br /><br />
        • Il punto di partenza della cliente (colore attuale, storia dei servizi, sensibilità del capello).<br />
        • Il risultato che vuoi ottenere (livello, riflesso, tono, mantenimento nel tempo).<br />
        • I prodotti e gli strumenti che hai davvero a disposizione in salone.
        <br /><br />
        Da qui ti proporrei una strategia concreta: formula in grammi, tempi di posa, eventuali pre-trattamenti
        e consigli di mantenimento a casa, più idee marketing collegate se servono.
      `;

      appendMessage(aiResponse, "ai");

      // Messaggio upsell + CTA piani
      setTimeout(() => {
        const upsell = document.createElement("div");
        upsell.classList.add("chat-message", "system");
        upsell.innerHTML = `
          Questo è solo un assaggio del modo in cui HORO AI può lavorare con te ogni giorno in salone.
          <br /><br />
          Per usare l'assistente in modo illimitato, con formule precise e supporto continuo,
          attiva ora la <strong>prova gratuita di 3 giorni</strong> e scegli il piano più adatto al tuo salone.
          <br /><br />
          <button id="goToPlans" class="btn primary" style="margin-top:6px; font-size:0.8rem; padding:7px 14px;">
            Vedi piani e attiva la prova
          </button>
        `;
        chatMessages.appendChild(upsell);
        chatMessages.scrollTop = chatMessages.scrollHeight;

        if (chatNote) {
          chatNote.innerHTML =
            "Demo completata: per continuare a usare HORO AI ti basta attivare la prova gratuita e scegliere un piano.";
        }

        const btn = document.getElementById("goToPlans");
        if (btn) {
          btn.addEventListener("click", () => {
            const pricingSection = document.getElementById("prezzi");
            if (pricingSection) {
              pricingSection.scrollIntoView({ behavior: "smooth" });
            }
          });
        }

        isReplying = false;
      }, 2300);
    }, 1900);
  });
}
