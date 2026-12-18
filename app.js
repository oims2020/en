(() => {
  // ==================== DOM ELEMENTS ====================
  const navBtns = document.querySelectorAll(".nav-btn");
  const tabPanels = document.querySelectorAll(".tab-panel");

  const vocabSearch = document.getElementById("vocab-search");
  const vocabFilter = document.getElementById("vocab-filter");
  const vocabPosFilter = document.getElementById("vocab-pos-filter");
  const vocabReviewBtn = document.getElementById("vocab-review-btn");
  const vocabCount = document.getElementById("vocab-count");
  const vocabGrid = document.getElementById("vocab-grid");
  const unit5VocabPreview = document.getElementById("unit5-vocab-preview");

  const grammarChips = document.querySelectorAll(".filter-chip");
  const grammarContainer = document.getElementById("grammar-container");

  const jumpVocabBtns = document.querySelectorAll("[data-jump-vocab]");
  const jumpGrammarBtns = document.querySelectorAll("[data-jump-grammar]");
  const jumpTestBtns = document.querySelectorAll("[data-jump-test]");

  const startTestBtns = document.querySelectorAll(".start-test-btn");
  const testCards = document.querySelectorAll(".test-card");
  const testWorkspace = document.getElementById("test-workspace");
  const activeTestTitle = document.getElementById("active-test-title");
  const activeTestProgress = document.getElementById("active-test-progress");
  const progressBarFill = document.getElementById("progress-bar-fill");
  const testModeSelect = document.getElementById("test-mode");
  const testTimerEl = document.getElementById("test-timer");
  const resetTestBtn = document.getElementById("reset-test-btn");
  const shuffleTestBtn = document.getElementById("shuffle-test-btn");
  const resultBanner = document.getElementById("result-banner");
  const questionsList = document.getElementById("questions-list");
  const submitExamBtn = document.getElementById("submit-exam-btn");

  // ==================== STATE ====================
  let currentGrammarFilter = "all";
  let vocabReviewMode = false;
  const revealedWords = new Set();
  const masteredWords = new Set();
  const grammarPracticeAnswers = {}; // { [practiceId]: number | string }
  const grammarPracticeChecked = {}; // { [practiceId]: boolean }
  let currentTestId = null;
  let currentQuestions = [];
  let userAnswers = {}; // { [qId]: number | number[] }
  let checkedPractice = {}; // { [qId]: boolean }
  let examSubmitted = false;
  let resultViewFilter = "all"; // 'all' | 'correct' | 'wrong' | 'unanswered'
  let timerInterval = null;
  let elapsedSeconds = 0;

  // ==================== TABS & NAVIGATION ====================
  function activateTab(target) {
    navBtns.forEach((b) => b.classList.toggle("active", b.dataset.tab === target));
    tabPanels.forEach((p) => p.classList.toggle("active", p.id === `tab-${target}`));
  }

  navBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      activateTab(btn.dataset.tab);
    });
  });

  jumpVocabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      vocabFilter.value = btn.dataset.jumpVocab;
      if (vocabPosFilter) vocabPosFilter.value = "all";
      vocabSearch.value = "";
      renderVocab();
      activateTab("vocab");
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  });

  jumpGrammarBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetFilter = btn.dataset.jumpGrammar;
      currentGrammarFilter = targetFilter;
      grammarChips.forEach((c) =>
        c.classList.toggle("active", c.dataset.gfilter === targetFilter)
      );
      renderGrammar();
      activateTab("grammar");
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  });

  jumpTestBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      activateTab("tests");
      loadTest(btn.dataset.jumpTest, false);
    });
  });

  // ==================== VOCABULARY ====================
  function matchesPosCategory(item, category) {
    if (category === "all") return true;
    if (item.posCategory) return item.posCategory === category;
    const pos = item.pos.toLowerCase();
    if (category === "expression") {
      return pos.includes("idiom") || pos.includes("phrase") || pos.includes("expression");
    }
    return pos.includes(category);
  }

  function createVocabCard(item, allowReviewMode) {
    const card = document.createElement("article");
    card.className = "vocab-card";
    const isMastered = masteredWords.has(item.word);
    if (isMastered) card.classList.add("is-mastered");

    const top = document.createElement("div");
    top.className = "vocab-top";

    const wordEl = document.createElement("div");
    wordEl.className = "vocab-word ltr";
    wordEl.textContent = item.word;

    const tag = document.createElement("span");
    tag.className = `vocab-unit-tag ${item.unit}`;
    tag.textContent = item.unitLabel;

    top.append(wordEl, tag);

    const posEl = document.createElement("div");
    posEl.className = "vocab-pos";
    posEl.textContent = item.pos;

    card.append(top, posEl);

    if (item.pronunciation) {
      const pronEl = document.createElement("div");
      pronEl.className = "vocab-pron";
      pronEl.innerHTML = `<span>🗣️ النطق:</span> <strong></strong>`;
      pronEl.querySelector("strong").textContent = item.pronunciation;
      card.appendChild(pronEl);
    }

    const isHidden = allowReviewMode && vocabReviewMode && !revealedWords.has(item.word);

    const meaningEl = document.createElement("div");
    meaningEl.className = `vocab-meaning${isHidden ? " meaning-masked" : ""}`;
    meaningEl.textContent = isHidden ? "المعنى مخفي للاختبار — اضغط إظهار للتحقق" : item.meaning;

    const exEl = document.createElement("div");
    exEl.className = "vocab-example ltr";
    exEl.textContent = item.example;

    const exArEl = document.createElement("div");
    exArEl.className = `vocab-example-ar${isHidden ? " hidden" : ""}`;
    exArEl.textContent = item.exampleAr;

    card.append(meaningEl, exEl, exArEl);

    if (allowReviewMode && vocabReviewMode) {
      const reviewActions = document.createElement("div");
      reviewActions.className = "vocab-card-actions";

      const revealBtn = document.createElement("button");
      revealBtn.type = "button";
      revealBtn.className = "btn btn-secondary btn-xs";
      revealBtn.textContent = isHidden ? "👁 إظهار المعنى" : "🙈 إخفاء المعنى";
      revealBtn.addEventListener("click", () => {
        if (revealedWords.has(item.word)) {
          revealedWords.delete(item.word);
        } else {
          revealedWords.add(item.word);
        }
        renderVocab();
      });

      const masterBtn = document.createElement("button");
      masterBtn.type = "button";
      masterBtn.className = `btn btn-xs ${isMastered ? "btn-success" : "btn-secondary"}`;
      masterBtn.textContent = isMastered ? "✓ تم الحفظ" : "تحديد كمحفوظة";
      masterBtn.addEventListener("click", () => {
        if (masteredWords.has(item.word)) {
          masteredWords.delete(item.word);
        } else {
          masteredWords.add(item.word);
        }
        renderVocab();
      });

      reviewActions.append(revealBtn, masterBtn);
      card.appendChild(reviewActions);
    }

    return card;
  }

  function renderVocab() {
    const query = vocabSearch.value.trim().toLowerCase();
    const unit = vocabFilter.value;
    const posCategory = vocabPosFilter ? vocabPosFilter.value : "all";

    const filtered = VOCAB_DATA.filter((item) => {
      const unitMatch = unit === "all" || item.unit === unit;
      const posMatch = matchesPosCategory(item, posCategory);
      const textMatch =
        !query ||
        item.word.toLowerCase().includes(query) ||
        item.meaning.toLowerCase().includes(query) ||
        (item.pronunciation && item.pronunciation.toLowerCase().includes(query)) ||
        item.pos.toLowerCase().includes(query) ||
        item.example.toLowerCase().includes(query) ||
        item.exampleAr.toLowerCase().includes(query);
      return unitMatch && posMatch && textMatch;
    });

    const masteredSummary =
      vocabReviewMode ? ` • تم حفظ: ${masteredWords.size} من ${VOCAB_DATA.length}` : "";
    vocabCount.textContent = `عدد الكلمات المعروضة: ${filtered.length} من أصل ${VOCAB_DATA.length}${masteredSummary}`;
    vocabGrid.innerHTML = "";

    if (filtered.length === 0) {
      vocabGrid.innerHTML = `<p class="muted">لا توجد كلمات مطابقة لبحثك.</p>`;
      return;
    }

    const fragment = document.createDocumentFragment();
    filtered.forEach((item) => {
      fragment.appendChild(createVocabCard(item, true));
    });

    vocabGrid.appendChild(fragment);
  }

  function renderUnit5Preview() {
    if (!unit5VocabPreview) return;
    unit5VocabPreview.innerHTML = "";
    const fragment = document.createDocumentFragment();
    VOCAB_DATA.filter((item) => item.unit === "unit5").forEach((item) => {
      fragment.appendChild(createVocabCard(item, false));
    });
    unit5VocabPreview.appendChild(fragment);
  }

  vocabSearch.addEventListener("input", renderVocab);
  vocabFilter.addEventListener("change", renderVocab);
  if (vocabPosFilter) vocabPosFilter.addEventListener("change", renderVocab);
  if (vocabReviewBtn) {
    vocabReviewBtn.addEventListener("click", () => {
      vocabReviewMode = !vocabReviewMode;
      revealedWords.clear();
      vocabReviewBtn.classList.toggle("active", vocabReviewMode);
      vocabReviewBtn.textContent = vocabReviewMode
        ? "👁 إنهاء وضع المراجعة (إظهار الكل)"
        : "🧠 وضع المراجعة (اختبار الحفظ)";
      renderVocab();
    });
  }

  // ==================== GRAMMAR & PRACTICE ====================
  function normalizeTextAnswer(str) {
    return String(str || "")
      .trim()
      .toLowerCase()
      .replace(/[’‘]/g, "'")
      .replace(/\s+/g, " ")
      .replace(/\s+([?.!,])/g, "$1")
      .replace(/[?.!]+$/g, "");
  }

  function isGrammarPracticeCorrect(item) {
    const ans = grammarPracticeAnswers[item.id];
    if (item.type === "mcq") {
      return ans === item.correct;
    }
    const normalized = normalizeTextAnswer(ans);
    if (!normalized) return false;
    return item.accepted.some((acc) => normalizeTextAnswer(acc) === normalized);
  }

  function renderGrammarForms(forms) {
    const grid = document.createElement("div");
    grid.className = "grammar-forms-grid";

    const entries = [
      { key: "affirmative", title: "✅ الإثبات (Affirmative)" },
      { key: "negative", title: "❌ النفي (Negative)" },
      { key: "question", title: "❓ السؤال (Question)" },
      { key: "shortAnswers", title: "💬 الإجابات القصيرة (Short Answers)" }
    ];

    entries.forEach(({ key, title }) => {
      if (!forms[key]) return;
      const box = document.createElement("div");
      box.className = "form-box";
      const h5 = document.createElement("h5");
      h5.textContent = title;
      const p = document.createElement("p");
      p.className = "ltr-mixed";
      p.textContent = forms[key];
      box.append(h5, p);
      grid.appendChild(box);
    });

    return grid;
  }

  function renderComparisonTable(tableData) {
    const wrap = document.createElement("div");
    wrap.className = "grammar-table-wrap";

    if (tableData.title) {
      const caption = document.createElement("h4");
      caption.className = "table-title";
      caption.textContent = `📊 ${tableData.title}`;
      wrap.appendChild(caption);
    }

    const scroll = document.createElement("div");
    scroll.className = "table-scroll";

    const table = document.createElement("table");
    table.className = "grammar-table";

    const thead = document.createElement("thead");
    const headRow = document.createElement("tr");
    tableData.headers.forEach((h) => {
      const th = document.createElement("th");
      th.textContent = h;
      headRow.appendChild(th);
    });
    thead.appendChild(headRow);

    const tbody = document.createElement("tbody");
    tableData.rows.forEach((row) => {
      const tr = document.createElement("tr");
      row.forEach((cell) => {
        const td = document.createElement("td");
        td.textContent = cell;
        tr.appendChild(td);
      });
      tbody.appendChild(tr);
    });

    table.append(thead, tbody);
    scroll.appendChild(table);
    wrap.appendChild(scroll);
    return wrap;
  }

  function renderCommonMistakes(mistakes) {
    const box = document.createElement("div");
    box.className = "mistakes-box";

    const title = document.createElement("h4");
    title.textContent = "⚠️ أخطاء شائعة وتصحيحها:";
    box.appendChild(title);

    mistakes.forEach((m) => {
      const row = document.createElement("div");
      row.className = "mistake-row";

      const line = document.createElement("div");
      line.className = "mistake-pair ltr";

      const wrongSpan = document.createElement("span");
      wrongSpan.className = "mistake-wrong";
      wrongSpan.textContent = `✗ ${m.wrong}`;

      const rightSpan = document.createElement("span");
      rightSpan.className = "mistake-right";
      rightSpan.textContent = `✓ ${m.right}`;

      line.append(wrongSpan, rightSpan);

      const reason = document.createElement("div");
      reason.className = "muted";
      reason.textContent = m.reasonAr;

      row.append(line, reason);
      box.appendChild(row);
    });

    return box;
  }

  function renderGrammarPractice(practiceList) {
    const box = document.createElement("div");
    box.className = "grammar-practice-box";

    const head = document.createElement("div");
    head.className = "gp-header";
    const h4 = document.createElement("h4");
    h4.textContent = "✍️ تمارين تفاعلية على القاعدة (وضع التدريب — شرح عربي فوري)";
    head.appendChild(h4);
    box.appendChild(head);

    practiceList.forEach((pItem, idx) => {
      const itemWrap = document.createElement("div");
      itemWrap.className = "gp-item";

      const checked = Boolean(grammarPracticeChecked[pItem.id]);
      const isRight = checked && isGrammarPracticeCorrect(pItem);
      if (checked) itemWrap.classList.add(isRight ? "gp-ok" : "gp-bad");

      const meta = document.createElement("div");
      meta.className = "gp-meta";
      meta.innerHTML = `<span class="gp-num">تمرين ${idx + 1}</span><span class="gp-type"></span>`;
      meta.querySelector(".gp-type").textContent = pItem.label;

      const prompt = document.createElement("div");
      prompt.className = `gp-prompt ${pItem.type === "error" || pItem.type === "build" ? "" : "ltr"}`;
      prompt.textContent = pItem.prompt;

      itemWrap.append(meta, prompt);

      if (pItem.type === "mcq") {
        const opts = document.createElement("div");
        opts.className = "gp-options ltr";
        pItem.options.forEach((optText, optIdx) => {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "gp-opt-btn";
          btn.textContent = optText;

          if (grammarPracticeAnswers[pItem.id] === optIdx) {
            btn.classList.add("selected");
          }
          if (checked) {
            if (optIdx === pItem.correct) btn.classList.add("opt-correct");
            else if (grammarPracticeAnswers[pItem.id] === optIdx) btn.classList.add("opt-wrong");
          }

          btn.addEventListener("click", () => {
            grammarPracticeAnswers[pItem.id] = optIdx;
            grammarPracticeChecked[pItem.id] = true;
            renderGrammar();
          });

          opts.appendChild(btn);
        });
        itemWrap.appendChild(opts);
      } else {
        if (pItem.type === "build" && Array.isArray(pItem.words)) {
          const tilesWrap = document.createElement("div");
          tilesWrap.className = "gp-tiles ltr";
          pItem.words.forEach((word) => {
            const tile = document.createElement("button");
            tile.type = "button";
            tile.className = "gp-tile";
            tile.textContent = word;
            tile.addEventListener("click", () => {
              const cur = String(grammarPracticeAnswers[pItem.id] || "").trim();
              const needsSpace = cur && !/^[?.!,]$/.test(word);
              grammarPracticeAnswers[pItem.id] = cur + (needsSpace ? " " : "") + word;
              grammarPracticeChecked[pItem.id] = false;
              renderGrammar();
            });
            tilesWrap.appendChild(tile);
          });
          itemWrap.appendChild(tilesWrap);
        }

        const inputRow = document.createElement("div");
        inputRow.className = "gp-input-row";

        const input = document.createElement("input");
        input.type = "text";
        input.className = "gp-input ltr";
        input.placeholder = pItem.placeholder || "اكتب إجابتك بالإنجليزية هنا...";
        input.value = grammarPracticeAnswers[pItem.id] || "";
        input.addEventListener("input", () => {
          grammarPracticeAnswers[pItem.id] = input.value;
          grammarPracticeChecked[pItem.id] = false;
        });
        input.addEventListener("keydown", (e) => {
          if (e.key === "Enter") {
            e.preventDefault();
            grammarPracticeChecked[pItem.id] = true;
            renderGrammar();
          }
        });

        const checkBtn = document.createElement("button");
        checkBtn.type = "button";
        checkBtn.className = "btn btn-primary btn-xs";
        checkBtn.textContent = "تحقق من الإجابة";
        checkBtn.addEventListener("click", () => {
          grammarPracticeChecked[pItem.id] = true;
          renderGrammar();
        });

        const clearBtn = document.createElement("button");
        clearBtn.type = "button";
        clearBtn.className = "btn btn-secondary btn-xs";
        clearBtn.textContent = "مسح";
        clearBtn.addEventListener("click", () => {
          grammarPracticeAnswers[pItem.id] = "";
          grammarPracticeChecked[pItem.id] = false;
          renderGrammar();
        });

        inputRow.append(input, checkBtn, clearBtn);
        itemWrap.appendChild(inputRow);
      }

      if (checked) {
        const fb = document.createElement("div");
        fb.className = `gp-feedback ${isRight ? "ok" : "bad"}`;
        let fbText = isRight ? "✅ أحسنت! إجابة صحيحة. " : "❌ إجابة غير دقيقة. ";
        if (!isRight && pItem.type !== "mcq" && Array.isArray(pItem.accepted)) {
          fbText += `الإجابة الصحيحة: (${pItem.accepted[0]}) — `;
        }
        fb.textContent = fbText + pItem.explanation;
        itemWrap.appendChild(fb);
      }

      box.appendChild(itemWrap);
    });

    return box;
  }

  function renderGrammar() {
    const items = GRAMMAR_DATA.filter(
      (g) => currentGrammarFilter === "all" || g.unit === currentGrammarFilter
    );
    grammarContainer.innerHTML = "";

    const fragment = document.createDocumentFragment();
    items.forEach((g) => {
      const card = document.createElement("article");
      card.className = "grammar-card";

      const head = document.createElement("div");
      head.className = "grammar-card-head";

      const h3 = document.createElement("h3");
      h3.textContent = g.title;

      const tag = document.createElement("span");
      tag.className = `vocab-unit-tag ${g.unit}`;
      tag.textContent = g.unitLabel;

      head.append(h3, tag);

      const desc = document.createElement("p");
      desc.textContent = g.description;

      card.append(head, desc);

      if (g.usage) {
        const usageEl = document.createElement("div");
        usageEl.className = "grammar-usage";
        usageEl.innerHTML = `<strong>🎯 متى نستخدمها؟ </strong>`;
        usageEl.appendChild(document.createTextNode(g.usage));
        card.appendChild(usageEl);
      }

      const formula = document.createElement("div");
      formula.className = "grammar-formula ltr";
      formula.textContent = g.formula;
      card.appendChild(formula);

      if (g.forms) {
        card.appendChild(renderGrammarForms(g.forms));
      }

      const ul = document.createElement("ul");
      ul.className = "grammar-points";
      g.points.forEach((pt) => {
        const li = document.createElement("li");
        li.textContent = pt;
        ul.appendChild(li);
      });
      card.appendChild(ul);

      if (g.comparisonTable) {
        card.appendChild(renderComparisonTable(g.comparisonTable));
      }

      const exBox = document.createElement("div");
      exBox.className = "examples-box";
      const exTitle = document.createElement("h4");
      exTitle.textContent = "أمثلة مهمة:";
      exBox.appendChild(exTitle);

      g.examples.forEach((ex) => {
        const row = document.createElement("div");
        row.className = "example-row";

        const en = document.createElement("div");
        en.className = "ltr";
        en.style.fontWeight = "600";
        en.textContent = ex.en;

        const ar = document.createElement("div");
        ar.className = "muted";
        ar.textContent = ex.ar;

        row.append(en, ar);
        exBox.appendChild(row);
      });
      card.appendChild(exBox);

      if (g.commonMistakes && g.commonMistakes.length > 0) {
        card.appendChild(renderCommonMistakes(g.commonMistakes));
      }

      const tip = document.createElement("div");
      tip.className = "exam-tip";
      tip.innerHTML = `<strong>💡 تنبيه للاختبار:</strong> `;
      tip.appendChild(document.createTextNode(g.tip));
      card.appendChild(tip);

      if (g.practice && g.practice.length > 0) {
        card.appendChild(renderGrammarPractice(g.practice));
      }

      fragment.appendChild(card);
    });

    grammarContainer.appendChild(fragment);
  }

  grammarChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      currentGrammarFilter = chip.dataset.gfilter;
      grammarChips.forEach((c) => c.classList.toggle("active", c === chip));
      renderGrammar();
    });
  });

  // ==================== TEST ENGINE ====================
  function formatTime(secs) {
    const m = String(Math.floor(secs / 60)).padStart(2, "0");
    const s = String(secs % 60).padStart(2, "0");
    return `${m}:${s}`;
  }

  function startTimer() {
    stopTimer();
    elapsedSeconds = 0;
    testTimerEl.textContent = "⏱ 00:00";
    timerInterval = setInterval(() => {
      elapsedSeconds += 1;
      testTimerEl.textContent = `⏱ ${formatTime(elapsedSeconds)}`;
    }, 1000);
  }

  function stopTimer() {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
  }

  function arraysEqual(a, b) {
    if (!Array.isArray(a) || !Array.isArray(b)) return false;
    if (a.length !== b.length) return false;
    const sa = [...a].sort((x, y) => x - y);
    const sb = [...b].sort((x, y) => x - y);
    return sa.every((val, i) => val === sb[i]);
  }

  function isQuestionAnswered(q) {
    const ans = userAnswers[q.id];
    if (q.type === "multi") {
      return Array.isArray(ans) && ans.length > 0;
    }
    return typeof ans === "number";
  }

  function isQuestionCorrect(q) {
    const ans = userAnswers[q.id];
    if (q.type === "multi") {
      return arraysEqual(ans, q.correct);
    }
    return ans === q.correct;
  }

  function updateProgress() {
    const total = currentQuestions.length;
    const answeredCount = currentQuestions.filter(isQuestionAnswered).length;
    activeTestProgress.textContent = `${answeredCount} / ${total}`;
    const pct = total > 0 ? Math.round((answeredCount / total) * 100) : 0;
    progressBarFill.style.width = `${pct}%`;
  }

  function shuffleArray(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function cloneQuestionWithShuffledOptions(q) {
    const indices = shuffleArray(q.options.map((_, i) => i));
    const newOptions = indices.map((i) => q.options[i]);
    const newCorrect =
      q.type === "multi"
        ? q.correct.map((c) => indices.indexOf(c))
        : indices.indexOf(q.correct);
    return { ...q, options: newOptions, correct: newCorrect };
  }

  function loadTest(testId, shouldShuffle = false) {
    const testObj = TESTS_DATA[testId];
    if (!testObj) return;

    currentTestId = testId;
    const targetCount = testObj.questions.length;

    if (shouldShuffle) {
      const pool = Array.isArray(testObj.extraQuestions)
        ? [...testObj.questions, ...testObj.extraQuestions]
        : [...testObj.questions];
      currentQuestions = shuffleArray(pool)
        .slice(0, targetCount)
        .map(cloneQuestionWithShuffledOptions);
    } else {
      currentQuestions = testObj.questions.map((q) => ({
        ...q,
        options: [...q.options],
        correct: Array.isArray(q.correct) ? [...q.correct] : q.correct
      }));
    }

    userAnswers = {};
    checkedPractice = {};
    examSubmitted = false;
    resultViewFilter = "all";

    testCards.forEach((c) =>
      c.classList.toggle("active", c.dataset.test === testId)
    );
    activeTestTitle.textContent = testObj.title;
    testWorkspace.classList.remove("hidden");
    resultBanner.classList.add("hidden");
    resultBanner.innerHTML = "";

    startTimer();
    updateProgress();
    renderQuestions();
    testWorkspace.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function renderQuestions() {
    const mode = testModeSelect.value;
    questionsList.innerHTML = "";
    const fragment = document.createDocumentFragment();

    currentQuestions.forEach((q, idx) => {
      const answered = isQuestionAnswered(q);
      const correct = isQuestionCorrect(q);
      const showFeedback =
        examSubmitted || (mode === "practice" && checkedPractice[q.id]);

      if (examSubmitted && resultViewFilter === "correct" && !correct) return;
      if (examSubmitted && resultViewFilter === "wrong" && (correct || !answered)) return;
      if (examSubmitted && resultViewFilter === "unanswered" && answered) return;

      const card = document.createElement("div");
      card.className = "question-card";
      if (showFeedback) {
        card.classList.add(correct ? "correct" : "wrong");
      }

      const meta = document.createElement("div");
      meta.className = "q-meta";
      const numSpan = document.createElement("span");
      numSpan.className = "q-num";
      numSpan.textContent = `السؤال ${idx + 1} من ${currentQuestions.length}`;
      const tagSpan = document.createElement("span");
      tagSpan.className = "q-tag";
      tagSpan.textContent = q.tag;
      meta.append(numSpan, tagSpan);

      const prompt = document.createElement("div");
      prompt.className = "q-prompt ltr";
      prompt.textContent = q.prompt;

      const optionsGrid = document.createElement("div");
      optionsGrid.className = "options-grid ltr";

      q.options.forEach((optText, optIdx) => {
        const label = document.createElement("label");
        label.className = "option-label";

        const input = document.createElement("input");
        input.type = q.type === "multi" ? "checkbox" : "radio";
        input.name = `q-${q.id}`;
        input.value = String(optIdx);

        const isSelected =
          q.type === "multi"
            ? Array.isArray(userAnswers[q.id]) &&
              userAnswers[q.id].includes(optIdx)
            : userAnswers[q.id] === optIdx;

        input.checked = isSelected;
        if (isSelected) label.classList.add("selected");

        if (examSubmitted) {
          input.disabled = true;
        }

        if (showFeedback) {
          const isOptCorrect =
            q.type === "multi"
              ? q.correct.includes(optIdx)
              : q.correct === optIdx;
          if (isOptCorrect) {
            label.classList.add("opt-correct");
          } else if (isSelected && !isOptCorrect) {
            label.classList.add("opt-wrong");
          }
        }

        input.addEventListener("change", () => {
          if (examSubmitted) return;
          if (q.type === "multi") {
            const current = Array.isArray(userAnswers[q.id])
              ? [...userAnswers[q.id]]
              : [];
            if (input.checked) {
              if (!current.includes(optIdx)) current.push(optIdx);
            } else {
              const pos = current.indexOf(optIdx);
              if (pos !== -1) current.splice(pos, 1);
            }
            userAnswers[q.id] = current;
            // Reset practice check when user edits multi-select choices
            if (mode === "practice") {
              checkedPractice[q.id] = false;
            }
          } else {
            userAnswers[q.id] = optIdx;
            if (mode === "practice") {
              checkedPractice[q.id] = true;
            }
          }
          updateProgress();
          renderQuestions();
        });

        const textSpan = document.createElement("span");
        textSpan.textContent = optText;

        label.append(input, textSpan);
        optionsGrid.appendChild(label);
      });

      card.append(meta, prompt, optionsGrid);

      if (q.type === "multi" && mode === "practice" && !examSubmitted) {
        const checkBtn = document.createElement("button");
        checkBtn.type = "button";
        checkBtn.className = "btn btn-secondary multi-check-btn";
        checkBtn.textContent = "تحقق من الإجابات المختارة";
        checkBtn.addEventListener("click", () => {
          checkedPractice[q.id] = true;
          renderQuestions();
        });
        card.appendChild(checkBtn);
      }

      if (showFeedback) {
        const fb = document.createElement("div");
        fb.className = `q-feedback ${correct ? "ok" : "bad"}`;
        const statusText = correct ? "✅ إجابة صحيحة! " : "❌ إجابة خاطئة. ";
        fb.textContent = statusText + q.explanation;
        card.appendChild(fb);
      }

      fragment.appendChild(card);
    });

    if (fragment.children.length === 0) {
      const empty = document.createElement("p");
      empty.className = "muted";
      empty.textContent = "لا توجد أسئلة في هذا التصنيف — أحسنت!";
      questionsList.appendChild(empty);
    } else {
      questionsList.appendChild(fragment);
    }
  }

  function gradeExam() {
    if (!currentTestId) return;
    stopTimer();
    examSubmitted = true;

    const total = currentQuestions.length;
    let score = 0;
    let unansweredCount = 0;
    currentQuestions.forEach((q) => {
      if (!isQuestionAnswered(q)) unansweredCount += 1;
      if (isQuestionCorrect(q)) score += 1;
    });
    const wrongAnsweredCount = total - score - unansweredCount;

    const pct = Math.round((score / total) * 100);
    const passStatus = pct >= 60 ? "ناجح ✅" : "تحتاج مراجعة ⚠️";
    let gradeMsg = "ممتاز جداً! جاهز للاختبار 🌟";
    let bannerClass = "pass";
    if (pct < 60) {
      gradeMsg = "تحتاج إلى مراجعة القواعد والكلمات ثم إعادة المحاولة 💪";
      bannerClass = "warn";
    } else if (pct < 85) {
      gradeMsg = "جيد جداً! راجع الأخطاء بالأسفل لتصل للدرجة الكاملة 👍";
      bannerClass = "pass";
    }

    resultBanner.className = `result-banner ${bannerClass}`;
    resultBanner.innerHTML = `
      <h4>النتيجة النهائية: ${score} من ${total} — نسبة النجاح: ${pct}% (${passStatus})</h4>
      <p>${gradeMsg} — الوقت المستغرق: ${formatTime(elapsedSeconds)}</p>
      <div class="result-filters">
        <button class="btn btn-secondary r-filter" data-rf="all">عرض الكل (${total})</button>
        <button class="btn btn-secondary r-filter" data-rf="correct">الإجابات الصحيحة (${score})</button>
        <button class="btn btn-secondary r-filter" data-rf="wrong">الأخطاء فقط (${wrongAnsweredCount})</button>
        <button class="btn btn-secondary r-filter" data-rf="unanswered">غير المحلولة (${unansweredCount})</button>
        <button class="btn btn-primary" id="retake-shuffled-btn">🔄 إعادة الاختبار بأسئلة وترتيب مختلف</button>
      </div>
    `;
    resultBanner.classList.remove("hidden");

    resultBanner.querySelectorAll(".r-filter").forEach((btn) => {
      btn.addEventListener("click", () => {
        resultViewFilter = btn.dataset.rf;
        renderQuestions();
      });
    });

    const retakeBtn = document.getElementById("retake-shuffled-btn");
    if (retakeBtn) {
      retakeBtn.addEventListener("click", () => loadTest(currentTestId, true));
    }

    renderQuestions();
    resultBanner.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  startTestBtns.forEach((btn) => {
    btn.addEventListener("click", () => loadTest(btn.dataset.test, false));
  });

  resetTestBtn.addEventListener("click", () => {
    if (currentTestId) loadTest(currentTestId, false);
  });

  shuffleTestBtn.addEventListener("click", () => {
    if (currentTestId) loadTest(currentTestId, true);
  });

  testModeSelect.addEventListener("change", () => {
    if (currentTestId && !examSubmitted) {
      renderQuestions();
    }
  });

  submitExamBtn.addEventListener("click", gradeExam);

  // ==================== INITIAL RENDER ====================
  renderVocab();
  renderUnit5Preview();
  renderGrammar();
})();
