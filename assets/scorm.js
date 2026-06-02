/* ============================================================
   ESCALA · SCORM 1.2 API Wrapper
   Busca window.API recorriendo parents hasta 10 niveles +
   window.opener. Expone { setValue, getValue, finish, close,
   initialized }. Fuera de un LMS, queda en modo "no-op" sin
   romper la página (útil para revisión visual).
   ============================================================ */
(function (global) {
  "use strict";

  var api = null;
  var initialized = false;
  var finishedReported = false;

  function findAPI(win) {
    var tries = 0;
    while (win && !win.API && win.parent && win.parent !== win && tries < 10) {
      tries++;
      win = win.parent;
    }
    return win && win.API ? win.API : null;
  }

  function locateAPI() {
    var found = null;
    try { found = findAPI(window); } catch (e) {}
    if (!found && window.opener) {
      try { found = findAPI(window.opener); } catch (e) {}
    }
    return found;
  }

  function init() {
    api = locateAPI();
    if (!api) {
      console.warn("[SCORM] API no encontrada — modo standalone");
      initialized = false;
      return false;
    }
    try {
      var ok = api.LMSInitialize("");
      initialized = (ok === "true" || ok === true);
      if (initialized) console.info("[SCORM] LMSInitialize OK");
      return initialized;
    } catch (e) {
      console.warn("[SCORM] LMSInitialize falló:", e);
      return false;
    }
  }

  function setValue(key, value) {
    if (!api || !initialized) return false;
    try {
      var r = api.LMSSetValue(key, String(value));
      return (r === "true" || r === true);
    } catch (e) {
      console.warn("[SCORM] LMSSetValue falló:", key, e);
      return false;
    }
  }

  function getValue(key) {
    if (!api || !initialized) return "";
    try { return api.LMSGetValue(key); }
    catch (e) { return ""; }
  }

  function commit() {
    if (!api || !initialized) return false;
    try { return (api.LMSCommit("") === "true"); }
    catch (e) { return false; }
  }

  // Reporta score y status, hace commit, NO llama LMSFinish
  function finish(opts) {
    opts = opts || {};
    if (!api || !initialized) return false;

    if (typeof opts.score === "number") {
      setValue("cmi.core.score.raw", Math.round(opts.score));
      setValue("cmi.core.score.min", "0");
      setValue("cmi.core.score.max", "100");
    }
    if (opts.status) {
      // "passed" | "failed" | "completed" | "incomplete"
      setValue("cmi.core.lesson_status", opts.status);
    }
    if (opts.location) {
      setValue("cmi.core.lesson_location", String(opts.location));
    }
    finishedReported = true;
    return commit();
  }

  // Cierra la sesión SCORM (LMSFinish) y termina la sesión
  function close() {
    if (!api || !initialized) return false;
    try {
      if (!finishedReported) commit();
      var r = api.LMSFinish("");
      initialized = false;
      return (r === "true" || r === true);
    } catch (e) {
      console.warn("[SCORM] LMSFinish falló:", e);
      return false;
    }
  }

  // Auto-init al cargar
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

  // Commit al cerrar pestaña por seguridad
  window.addEventListener("beforeunload", function () {
    if (initialized && !finishedReported) {
      try { commit(); } catch (e) {}
    }
  });

  global.SCORM = {
    setValue: setValue,
    getValue: getValue,
    finish: finish,
    close: close,
    get initialized() { return initialized; }
  };
})(window);
