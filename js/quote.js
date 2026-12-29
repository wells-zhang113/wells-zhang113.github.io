(function () {
  var quotes = [
    "尽管肉体的死亡会毁掉人，但死亡的观念却能拯救他。",
    "没有完全参与到生活中的人，面对死亡时的焦虑会更为强大。",
    "不管是什么带来了无意义感，治疗的答案就是参与。",
    "没有一种关系可以消除孤独感。",
    "意识到责任，就是意识到自己在创造自我、命运、生活困境、情感，乃至自身痛苦。",
    "正常和病态之间的差异在于量的程度，而非质的不同。",
    "自由意味着外部结构的空白。",
    "意义感是参与生活的副产品。"
  ];

  var firstCard = document.querySelector(".row.mx-auto.index-card");
  if (!firstCard) return;

  var now = new Date();
  var dayIndex = Math.floor(Date.now() / 86400000) % quotes.length;
  var current = dayIndex;

  var box = document.createElement("div");
  box.className = "card daily-quote-card";
  box.innerHTML =
    '<div class="daily-quote-label">今日书摘 · DAILY QUOTE</div>' +
    '<button class="daily-quote-refresh" type="button" title="换一句">↻</button>' +
    '<p class="daily-quote-text"></p>' +
    '<div class="daily-quote-source">——《存在主义心理治疗》</div>';

  var textEl = box.querySelector(".daily-quote-text");
  textEl.textContent = quotes[current];
  firstCard.parentNode.insertBefore(box, firstCard);

  box.querySelector(".daily-quote-refresh").addEventListener("click", function () {
    current = (current + 1) % quotes.length;
    textEl.textContent = quotes[current];
  });
})();
