(function () {
  try {
    var valid = ["crimson", "light", "dark"];
    var saved = localStorage.getItem("ottersolutions_theme");
    if (saved && valid.indexOf(saved) !== -1) {
      document.documentElement.dataset.theme = saved;
    }
  } catch (_) {}
})();
