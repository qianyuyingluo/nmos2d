(() => {
  const topics = [
    "电荷密度与泊松方程",
    "载流子浓度与漂移扩散电流",
    "连续性方程与有限体积积分",
    "泊松方程的五点离散",
    "网格边上的电子输运方程",
    "积分因子与伯努利函数"
  ];
  const dialog = document.getElementById("notes-dialog");
  const image = document.getElementById("notes-image");
  const previous = document.getElementById("notes-prev");
  const next = document.getElementById("notes-next");
  const counter = document.getElementById("notes-page");
  const transcript = document.getElementById("notes-transcript");
  const views = dialog.querySelectorAll("[data-note-view]");
  let page = 1;
  let showScan = !transcript;

  function renderTranscript(note) {
    const title = document.createElement("h3");
    title.id = "note-topic";
    title.textContent = note.title;
    transcript.replaceChildren(title);
    for (const [text, ...equations] of note.steps) {
      const paragraph = document.createElement("p");
      paragraph.textContent = text;
      transcript.append(paragraph);
      for (const equation of equations) {
        const formula = document.createElement("div");
        formula.className = "formula";
        katex.render(equation, formula, {displayMode: true});
        transcript.append(formula);
      }
    }
  }

  function showPage(number) {
    page = number;
    if (transcript) {
      transcript.hidden = showScan;
      views.forEach(button => button.setAttribute("aria-pressed", String((button.dataset.noteView === "scan") === showScan)));
      if (!showScan) renderTranscript(englishNotes[page - 1]);
    }
    image.hidden = !showScan;
    if (showScan) {
      image.alt = isChinesePage
        ? `手写推导第 ${page} 页，${topics[page - 1]}`
        : `Original manuscript, page ${page}: ${englishNotes[page - 1].title}`;
      image.src = `handwritten/${page}.jpg`;
    }
    image.parentElement.scrollTop = 0;
    counter.textContent = `${page} / ${topics.length}`;
    previous.disabled = page === 1;
    next.disabled = page === topics.length;
  }

  document.getElementById("open-notes").addEventListener("click", () => {
    showPage(1);
    dialog.showModal();
  });
  document.getElementById("notes-close").addEventListener("click", () => dialog.close());
  views.forEach(button => button.addEventListener("click", () => {
    showScan = button.dataset.noteView === "scan";
    showPage(page);
  }));
  previous.addEventListener("click", () => showPage(page - 1));
  next.addEventListener("click", () => showPage(page + 1));
  dialog.addEventListener("keydown", event => {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      (event.key === "ArrowLeft" ? previous : next).click();
    }
  });
})();
