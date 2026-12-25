/* Loads the app after the board data. If the live /board.js could not be read, falls back to the build-time snapshot. */
(function () {
  var V = "my28h767";
  function add(src, cb) { var s = document.createElement("script"); s.src = src; s.onload = cb; s.onerror = cb; document.body.appendChild(s); }
  function go() { add("app.js?v=" + V); }
  if (Array.isArray(window.BOARD) && window.BW_DATA) go(); else add("board-snapshot.js?v=" + V, go);
})();
