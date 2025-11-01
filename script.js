const btn = document.getElementById("translateBtn");
if (btn) {
  let isEnglish = false;
  btn.addEventListener("click", () => {
    const elements = document.querySelectorAll("[data-pt]");
    elements.forEach(el => {
      el.textContent = isEnglish ? el.getAttribute("data-pt") : el.getAttribute("data-en");
    });
    btn.textContent = isEnglish ? "🌎 Traduzir para Inglês" : "🇧🇷 Voltar ao Português";
    isEnglish = !isEnglish;
  });
}
