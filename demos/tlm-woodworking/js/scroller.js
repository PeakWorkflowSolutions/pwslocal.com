(function () {
  var list = document.getElementById("scroller");
  if (!list) return;
  document.querySelectorAll(".sbtn").forEach(function (b) {
    b.addEventListener("click", function () {
      var slide = list.querySelector(".slide");
      var step = slide ? slide.getBoundingClientRect().width + 16 : list.clientWidth;
      list.scrollBy({ left: step * Number(b.dataset.dir), behavior: "smooth" });
    });
  });
})();
