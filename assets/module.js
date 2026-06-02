/* ============================================================
   ESCALA · Módulo — lógica de UI
   Espera un objeto global MODULE_DATA con:
   {
     id: "m01",
     number: "01",
     title: "...",
     caso: { correct: 1, feedback: { 0: "...", 1: "...", ... } },
     questions: [
       { id, type: "multiple"|"truefalse", text, options: [...], correct: 0 },
       ...
     ],
     mastery: 70
   }
   ============================================================ */
(function () {
  "use strict";

  var data = window.MODULE_DATA;
  if (!data) {
    console.error("[Módulo] MODULE_DATA no definido");
    return;
  }

  // -------------------------------------------------------- SCORM panel
  function updateScormPanel() {
    var dot = document.querySelector("[data-scorm-dot]");
    var label = document.querySelector("[data-scorm-label]");
    if (!dot || !label) return;
    if (window.SCORM && window.SCORM.initialized) {
      dot.classList.add("is-ok");
      label.textContent = "SCORM conectado · " + data.id.toUpperCase();
    } else {
      dot.classList.add("is-warn");
      label.textContent = "Modo revisión · sin LMS";
    }
  }

  // ------------------------------------------------------- Caso práctico
  function bindCaso() {
    var caso = data.caso || {};
    var options = document.querySelectorAll(".caso__option");
    var feedback = document.querySelector(".caso__feedback");
    var feedbackBody = document.querySelector(".caso__feedback-body");

    options.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var picked = parseInt(btn.getAttribute("data-option"), 10);
        var correct = parseInt(caso.correct, 10);

        options.forEach(function (b) {
          b.disabled = true;
          var idx = parseInt(b.getAttribute("data-option"), 10);
          if (idx === correct) b.classList.add("is-correct");
          else if (idx === picked) b.classList.add("is-incorrect");
        });

        if (feedback && feedbackBody) {
          var key = picked === correct ? "correct" : "incorrect";
          var msg = (caso.feedback && caso.feedback[key]) ||
                    (picked === correct
                      ? "Correcto. La respuesta marcada es la adecuada."
                      : "Esa opción no es la correcta. La respuesta correcta queda resaltada.");
          feedbackBody.innerHTML = msg;
          feedback.classList.add("is-visible");
        }
      });
    });
  }

  // -------------------------------------------------------- Persistencia de avance
  var STORAGE_KEY = "escala_curso_" + data.id;

  function saveProgress(silent) {
    var payload = {
      moduleId: data.id,
      index: state.index,
      answers: state.answers,
      submitted: state.submitted,
      scroll: window.scrollY || 0,
      savedAt: new Date().toISOString()
    };
    var json = JSON.stringify(payload);

    try {
      localStorage.setItem(STORAGE_KEY, json);
    } catch (e) {
      console.warn("[Avance] localStorage falló:", e);
    }

    if (window.SCORM && window.SCORM.initialized) {
      window.SCORM.setValue("cmi.suspend_data", json);
      window.SCORM.setValue("cmi.core.lesson_location", String(state.index));
    }

    if (!silent) {
      showSaveToast("Avance guardado");
    }
  }

  function restoreProgress() {
    var json = "";

    if (window.SCORM && window.SCORM.initialized) {
      json = window.SCORM.getValue("cmi.suspend_data") || "";
    }

    if (!json) {
      try {
        json = localStorage.getItem(STORAGE_KEY) || "";
      } catch (e) {
        return false;
      }
    }

    if (!json) return false;

    var saved;
    try {
      saved = JSON.parse(json);
    } catch (e) {
      return false;
    }

    if (!saved || saved.moduleId !== data.id) return false;

    if (saved.answers && typeof saved.answers === "object") {
      Object.keys(saved.answers).forEach(function (qid) {
        var picked = saved.answers[qid];
        var q = qs.find(function (x) { return x.id === qid; });
        if (!q) return;
        var correct = parseInt(q.correct, 10);
        var isCorrect = picked === correct;
        state.answers[qid] = picked;

        var letters = ["A", "B", "C", "D", "E"];
        var container = document.querySelector("[data-quiz-questions]");
        if (!container) return;
        container.querySelectorAll('.quiz__option[data-q="' + qid + '"]').forEach(function (b) {
          var idx = parseInt(b.getAttribute("data-opt"), 10);
          b.classList.add("is-locked");
          if (idx === correct) {
            b.classList.add("is-correct");
          } else if (idx === picked) {
            b.classList.add("is-incorrect");
          } else {
            b.classList.add("is-dim");
          }
        });

        var fb = container.querySelector('[data-feedback="' + qid + '"]');
        if (fb) {
          var label = isCorrect
            ? '<div class="quiz__feedback-label">Correcto</div>'
            : '<div class="quiz__feedback-label">Incorrecto · la respuesta correcta es ' + letters[correct] + '</div>';
          var explanation = q.explanation
            ? '<div class="quiz__feedback-text">' + q.explanation + '</div>'
            : '';
          fb.className = 'quiz__feedback ' + (isCorrect ? 'is-correct' : 'is-incorrect');
          fb.innerHTML = label + explanation;
          fb.hidden = false;
        }
      });
    }

    if (typeof saved.index === "number" && saved.index >= 0 && saved.index < qs.length) {
      state.index = saved.index;
    }

    // Empezar siempre arriba del módulo (no restaurar scroll guardado)
    setTimeout(function () {
      window.scrollTo({ top: 0, behavior: "auto" });
    }, 50);

    return true;
  }

  function clearProgress() {
    try { localStorage.removeItem(STORAGE_KEY); } catch (e) {}
    if (window.SCORM && window.SCORM.initialized) {
      window.SCORM.setValue("cmi.suspend_data", "");
    }
  }

  function showSaveToast(msg) {
    var existing = document.getElementById("escala-save-toast");
    if (existing) existing.remove();
    var t = document.createElement("div");
    t.id = "escala-save-toast";
    t.className = "save-toast";
    t.textContent = msg;
    document.body.appendChild(t);
    setTimeout(function () { t.classList.add("is-visible"); }, 10);
    setTimeout(function () {
      t.classList.remove("is-visible");
      setTimeout(function () { t.remove(); }, 300);
    }, 2000);
  }

  function injectSaveButton() {
    if (document.getElementById("escala-save-fab")) return;
    var btn = document.createElement("button");
    btn.type = "button";
    btn.id = "escala-save-fab";
    btn.className = "save-fab";
    btn.innerHTML = '<span class="save-fab__icon">↓</span><span class="save-fab__text">Guardar avance</span>';
    btn.title = "Guardar avance del módulo";
    btn.addEventListener("click", function () { saveProgress(false); });
    document.body.appendChild(btn);
  }

  // -------------------------------------------------------------- Quiz
  var state = {
    index: 0,
    answers: {},  // { qid: optionIndex }
    submitted: false
  };

  var qs = data.questions || [];

  function renderQuiz() {
    var container = document.querySelector("[data-quiz-questions]");
    if (!container) return;

    var html = qs.map(function (q, i) {
      var letters = ["A", "B", "C", "D", "E"];
      var optsHtml = q.options.map(function (opt, j) {
        return (
          '<button type="button" class="quiz__option" data-q="' + q.id + '" data-opt="' + j + '">' +
            '<span class="quiz__option-letter">' + letters[j] + '</span>' +
            '<span>' + opt + '</span>' +
          '</button>'
        );
      }).join("");

      var typeLabel = q.type === "truefalse" ? "Verdadero o falso" : "Opción múltiple";

      return (
        '<div class="quiz__question" data-qindex="' + i + '">' +
          '<div class="quiz__question-type">Pregunta ' + (i + 1) + ' · ' + typeLabel + '</div>' +
          '<div class="quiz__question-text">' + q.text + '</div>' +
          '<div class="quiz__options">' + optsHtml + '</div>' +
          '<div class="quiz__feedback" data-feedback="' + q.id + '" hidden></div>' +
        '</div>'
      );
    }).join("");

    container.innerHTML = html;

    // wire options
    container.querySelectorAll(".quiz__option").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var qid = btn.getAttribute("data-q");
        // si ya hay respuesta para esta pregunta, ignorar (bloqueo)
        if (state.answers[qid] !== undefined) return;

        var opt = parseInt(btn.getAttribute("data-opt"), 10);
        var q = qs.find(function (x) { return x.id === qid; });
        var correct = parseInt(q.correct, 10);
        var isCorrect = opt === correct;

        state.answers[qid] = opt;

        // marcar todas las opciones de esta pregunta
        var letters = ["A", "B", "C", "D", "E"];
        container.querySelectorAll('.quiz__option[data-q="' + qid + '"]').forEach(function (b) {
          var idx = parseInt(b.getAttribute("data-opt"), 10);
          b.classList.add("is-locked");
          if (idx === correct) {
            b.classList.add("is-correct");
          } else if (idx === opt) {
            b.classList.add("is-incorrect");
          } else {
            b.classList.add("is-dim");
          }
        });

        // mostrar feedback
        var fb = container.querySelector('[data-feedback="' + qid + '"]');
        if (fb) {
          var label = isCorrect
            ? '<div class="quiz__feedback-label">Correcto</div>'
            : '<div class="quiz__feedback-label">Incorrecto · la respuesta correcta es ' + letters[correct] + '</div>';
          var explanation = q.explanation
            ? '<div class="quiz__feedback-text">' + q.explanation + '</div>'
            : '';
          fb.className = 'quiz__feedback ' + (isCorrect ? 'is-correct' : 'is-incorrect');
          fb.innerHTML = label + explanation;
          fb.hidden = false;
        }

        updateNavButtons();
        saveProgress(true);
      });
    });

    showQuestion(0, true);
  }

  function showQuestion(idx, skipScroll) {
    state.index = idx;
    var all = document.querySelectorAll(".quiz__question");
    all.forEach(function (el, i) {
      el.classList.toggle("is-active", i === idx);
    });
    var cur = document.querySelector("[data-quiz-current]");
    var tot = document.querySelector("[data-quiz-total]");
    if (cur) cur.textContent = String(idx + 1).padStart(2, "0");
    if (tot) tot.textContent = String(qs.length).padStart(2, "0");
    updateNavButtons();
    if (!skipScroll) {
      var examen = document.querySelector("#examen");
      if (examen) window.scrollTo({ top: examen.offsetTop - 40, behavior: "smooth" });
    }
  }

  function updateNavButtons() {
    var prev = document.querySelector("[data-quiz-prev]");
    var next = document.querySelector("[data-quiz-next]");
    var submit = document.querySelector("[data-quiz-submit]");
    if (!prev || !next || !submit) return;

    prev.disabled = (state.index === 0);
    var qid = qs[state.index] ? qs[state.index].id : null;
    var answered = qid != null && state.answers[qid] != null;

    if (state.index === qs.length - 1) {
      next.classList.add("hidden");
      submit.classList.remove("hidden");
      submit.disabled = !allAnswered();
    } else {
      next.classList.remove("hidden");
      submit.classList.add("hidden");
      next.disabled = !answered;
    }

    updateNextModuleLink();
  }

  function isIndexLink(link) {
    var href = link.getAttribute("href") || link.getAttribute("data-target-href") || "";
    return href.indexOf("index.html") >= 0 || href.indexOf("../index") >= 0;
  }

  function updateNextModuleLink() {
    var navs = document.querySelectorAll(".quiz__nav");
    if (navs.length === 0) return;
    var lastNav = navs[navs.length - 1];
    var nextLink = lastNav.querySelector("a.btn--primary[href], a.btn--primary[data-target-href]");
    if (!nextLink) return;

    // Si el botón apunta al índice (no a un siguiente módulo), nunca bloquearlo
    if (isIndexLink(nextLink)) {
      nextLink.classList.remove("is-disabled");
      if (nextLink.hasAttribute("data-target-href")) {
        nextLink.setAttribute("href", nextLink.getAttribute("data-target-href"));
      }
      nextLink.removeAttribute("title");
      return;
    }

    if (!nextLink.hasAttribute("data-target-href")) {
      nextLink.setAttribute("data-target-href", nextLink.getAttribute("href") || "");
    }

    // Si el módulo está enviado, depende de si aprobó
    if (state.submitted) {
      var score = calcScore();
      var passed = score >= (data.mastery || 70);
      if (passed) {
        nextLink.classList.remove("is-disabled");
        nextLink.setAttribute("href", nextLink.getAttribute("data-target-href"));
        nextLink.removeAttribute("title");
      } else {
        lockNextModuleLink("Aprueba el examen para avanzar al siguiente módulo");
      }
      return;
    }

    // Si no se ha enviado, queda bloqueado siempre (debe enviar y aprobar)
    if (allAnswered()) {
      lockNextModuleLink("Envía y aprueba el examen para avanzar al siguiente módulo");
    } else {
      lockNextModuleLink("Completa las 15 preguntas, envía y aprueba el examen para avanzar");
    }
  }

  function lockNextModuleLink(message) {
    var navs = document.querySelectorAll(".quiz__nav");
    if (navs.length === 0) return;
    var lastNav = navs[navs.length - 1];
    var nextLink = lastNav.querySelector("a.btn--primary[href], a.btn--primary[data-target-href]");
    if (!nextLink) return;
    // No bloquear si apunta al índice
    if (isIndexLink(nextLink)) return;
    if (!nextLink.hasAttribute("data-target-href")) {
      nextLink.setAttribute("data-target-href", nextLink.getAttribute("href") || "");
    }
    nextLink.classList.add("is-disabled");
    nextLink.removeAttribute("href");
    nextLink.setAttribute("title", message || "Completa el examen para avanzar");
  }

  function calcScore() {
    var correct = 0;
    qs.forEach(function (q) {
      if (state.answers[q.id] === q.correct) correct++;
    });
    return Math.round((correct / qs.length) * 100);
  }

  function allAnswered() {
    return qs.every(function (q) { return state.answers[q.id] != null; });
  }

  function bindQuizNav() {
    var prev = document.querySelector("[data-quiz-prev]");
    var next = document.querySelector("[data-quiz-next]");
    var submit = document.querySelector("[data-quiz-submit]");
    if (prev) prev.addEventListener("click", function () {
      if (state.index > 0) showQuestion(state.index - 1);
    });
    if (next) next.addEventListener("click", function () {
      if (state.index < qs.length - 1) showQuestion(state.index + 1);
    });
    if (submit) submit.addEventListener("click", submitQuiz);
  }

  function submitQuiz() {
    if (state.submitted) return;
    state.submitted = true;

    var correctCount = 0;
    qs.forEach(function (q) {
      if (state.answers[q.id] === q.correct) correctCount++;
    });
    var score = Math.round((correctCount / qs.length) * 100);
    var passed = score >= (data.mastery || 70);

    // Guardar estado del módulo a nivel curso (para que el índice lo lea)
    saveModuleStatus(passed, score);

    renderResults(score, correctCount, passed);

    // Reportar a SCORM (finish: score + status + commit; sin LMSFinish todavía)
    if (window.SCORM) {
      window.SCORM.finish({
        score: score,
        status: passed ? "passed" : "failed"
      });
    }
  }

  function saveModuleStatus(passed, score) {
    try {
      var allStatus = {};
      var raw = localStorage.getItem("escala_curso_estado");
      if (raw) allStatus = JSON.parse(raw);
      allStatus[data.id] = {
        passed: passed,
        score: score,
        date: new Date().toISOString()
      };
      localStorage.setItem("escala_curso_estado", JSON.stringify(allStatus));
    } catch (e) {
      console.warn("[Estado curso] no se pudo guardar:", e);
    }
  }

  function renderResults(score, correctCount, passed) {
    var quizEl = document.querySelector("#examen .quiz");
    var results = document.querySelector(".results");
    if (quizEl) quizEl.classList.add("hidden");
    if (!results) return;

    // Score circle
    var radius = 70;
    var circ = 2 * Math.PI * radius;
    var offset = circ * (1 - score / 100);
    var bar = results.querySelector(".score-circle__bar");
    if (bar) {
      bar.setAttribute("stroke-dasharray", String(circ));
      // start full, then animate
      bar.setAttribute("stroke-dashoffset", String(circ));
      bar.classList.add(passed ? "is-pass" : "is-fail");
      requestAnimationFrame(function () {
        setTimeout(function () { bar.setAttribute("stroke-dashoffset", String(offset)); }, 60);
      });
    }
    var valEl = results.querySelector(".score-circle__value");
    if (valEl) valEl.innerHTML = score + '<small>/100</small>';

    var verdict = results.querySelector(".results__verdict");
    if (verdict) {
      if (passed) {
        verdict.innerHTML = 'Módulo <em>aprobado</em>';
        verdict.classList.remove("is-fail");
      } else {
        verdict.innerHTML = 'Módulo <em>no aprobado</em>';
        verdict.classList.add("is-fail");
      }
    }
    var sLabel = results.querySelector("[data-results-summary]");
    if (sLabel) {
      sLabel.textContent = passed
        ? "Tu desempeño cumple con el umbral mínimo del " + (data.mastery || 70) + "%."
        : "Se requiere mínimo " + (data.mastery || 70) + "% para aprobar. Puedes repetir el módulo.";
    }
    var statCorrect = results.querySelector("[data-stat-correct]");
    var statTotal = results.querySelector("[data-stat-total]");
    if (statCorrect) statCorrect.textContent = correctCount;
    if (statTotal) statTotal.textContent = qs.length;

    // Review
    var review = results.querySelector("[data-review-list]");
    if (review) {
      var letters = ["A", "B", "C", "D", "E"];
      // Forzar el contenedor a column block
      review.style.display = "block";
      review.style.width = "100%";

      review.innerHTML = qs.map(function (q, i) {
        var ans = state.answers[q.id];
        var isCorrect = ans === q.correct;
        var ansText = q.options[ans] || "—";
        var correctText = q.options[q.correct];
        var statusColor = isCorrect ? "#1A8754" : "#DC3545";
        var statusBg = isCorrect ? "#E8F5EC" : "#FBEAEC";

        var correctRow = !isCorrect
          ? '<div style="margin-top:8px; color:#1A8754;"><strong>Correcta:</strong> ' + letters[q.correct] + '. ' + correctText + '</div>'
          : '';

        return (
          '<div class="review__item" style="display:block; width:100%; padding:20px 24px; border-bottom:1px solid #E5E5E5; box-sizing:border-box;">' +
            '<div style="display:flex; gap:16px; align-items:flex-start; width:100%;">' +
              '<div style="flex-shrink:0; width:32px; color:#999; font-size:14px; padding-top:2px;">' + String(i + 1).padStart(2, "0") + '</div>' +
              '<div style="flex:1; min-width:0;">' +
                '<div style="font-size:14px; color:#1D212F; margin-bottom:12px; line-height:1.5;">' + q.text + '</div>' +
                '<div style="display:flex; gap:10px; align-items:center; flex-wrap:wrap;">' +
                  '<span style="font-size:11px; letter-spacing:0.12em; text-transform:uppercase; color:#737373;">Tu respuesta:</span>' +
                  '<span style="color:' + statusColor + '; font-size:14px;">' + letters[ans] + '. ' + ansText + '</span>' +
                  '<span style="background:' + statusBg + '; color:' + statusColor + '; padding:2px 10px; border-radius:3px; font-size:11px; letter-spacing:0.08em; text-transform:uppercase; font-weight:500;">' +
                    (isCorrect ? "Correcta" : "Incorrecta") +
                  '</span>' +
                '</div>' +
                correctRow +
              '</div>' +
            '</div>' +
          '</div>'
        );
      }).join("");
    }

    // Botones según resultado
    var retryBtn = results.querySelector("[data-retry]");
    var finishBtn = results.querySelector("[data-finish-course]");
    if (retryBtn) retryBtn.classList.toggle("hidden", passed);
    if (finishBtn) finishBtn.classList.toggle("hidden", !passed);

    // Si aprobó, activar el botón "Módulo siguiente →" del pie
    if (passed) {
      updateNextModuleLink();
    } else {
      // Si reprobó, mantener bloqueado el siguiente módulo
      lockNextModuleLink();
    }

    // Asegurar que el FAB de guardar avance siga visible
    var fab = document.getElementById("escala-save-fab");
    if (fab) fab.style.display = "inline-flex";

    results.classList.add("is-visible");
    window.scrollTo({ top: results.offsetTop - 60, behavior: "smooth" });
  }

  function bindRetry() {
    var btn = document.querySelector("[data-retry]");
    if (!btn) return;
    btn.addEventListener("click", function () {
      state = { index: 0, answers: {}, submitted: false };
      clearProgress();
      var results = document.querySelector(".results");
      var quizEl = document.querySelector("#examen .quiz");
      if (results) results.classList.remove("is-visible");
      if (quizEl) quizEl.classList.remove("hidden");
      renderQuiz();
    });
  }

  function bindFinish() {
    var btn = document.querySelector("[data-finish-course]");
    var closeMsg = document.querySelector("[data-close-msg]");
    if (!btn) return;

    btn.addEventListener("click", function () {
      // Reportar 'completed' además de passed
      if (window.SCORM && window.SCORM.initialized) {
        window.SCORM.setValue("cmi.core.lesson_status", "completed");
        window.SCORM.close();
      }
      // Intentar cerrar la ventana
      var closed = false;
      try {
        if (window.top && window.top !== window) {
          window.top.close();
          closed = true;
        }
      } catch (e) {}
      if (!closed) { try { window.parent.close(); closed = true; } catch (e) {} }
      if (!closed) { try { window.close(); } catch (e) {} }

      // Si el navegador bloquea, mostrar mensaje
      setTimeout(function () {
        if (closeMsg) closeMsg.classList.add("is-visible");
      }, 200);
    });
  }

  // --------------------------------------------------------- Boot
  document.addEventListener("DOMContentLoaded", function () {
    updateScormPanel();
    bindCaso();
    renderQuiz();
    bindQuizNav();
    bindRetry();
    bindFinish();
    injectSaveButton();

    // Restaurar avance previo si existe (SCORM o localStorage)
    setTimeout(function () {
      var restored = restoreProgress();
      if (restored) {
        showQuestion(state.index, true);
        updateNavButtons();
        showSaveToast("Avance restaurado");
      }
    }, 100);

    // Marcar 'incomplete' al inicio si está conectado
    if (window.SCORM && window.SCORM.initialized) {
      var cur = window.SCORM.getValue("cmi.core.lesson_status");
      if (!cur || cur === "not attempted" || cur === "") {
        window.SCORM.setValue("cmi.core.lesson_status", "incomplete");
      }
    }

    // Guardar al salir
    window.addEventListener("beforeunload", function () {
      saveProgress(true);
    });
  });
})();
