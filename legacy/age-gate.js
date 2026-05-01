(function () {
  var REDIRECT_URL = "https://fanscraftor.com/";
  var CONFIRM_MESSAGE =
    "You are about to enter a page intended for adults (18+). Do you want to proceed?";

  document.addEventListener(
    "click",
    function (e) {
      var target = e.target;
      if (!target || !target.closest) return;
      var link = target.closest("a[data-age-gate]");
      if (!link) return;
      e.preventDefault();
      e.stopPropagation();
      if (window.confirm(CONFIRM_MESSAGE)) {
        window.location.href = REDIRECT_URL;
      }
    },
    true
  );
})();
