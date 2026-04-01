document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.accordion-button').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.accordion-item');
      item.classList.toggle('open');
      const sign = btn.querySelector('span');
      if (sign) sign.textContent = item.classList.contains('open') ? '−' : '＋';
    });
  });

  const quizButton = document.getElementById('check-quiz');
  if (quizButton) {
    quizButton.addEventListener('click', () => {
      const cards = [...document.querySelectorAll('.quiz-card')];
      let score = 0;
      let details = '';
      cards.forEach((card, idx) => {
        const selected = card.querySelector('input[type="radio"]:checked');
        const answer = Number(card.dataset.answer);
        const explain = card.dataset.explain || '';
        if (selected && Number(selected.value) === answer) {
          score += 1;
          details += `<p>✅ سؤال ${idx + 1}: إجابة صحيحة. ${explain}</p>`;
        } else {
          details += `<p>❌ سؤال ${idx + 1}: تحتاج مراجعة. ${explain}</p>`;
        }
      });
      const percent = Math.round((score / cards.length) * 100);
      let recommendation = 'ابدأ من المستوى الأول وطبّق الأمثلة ببطء.';
      if (percent >= 80) recommendation = 'ممتاز. يمكنك مراجعة المستويات 4 إلى 7 مباشرة مع العودة لما تحتاجه.';
      else if (percent >= 50) recommendation = 'جيد. راجع المستويات 2 إلى 5 بتركيز على القيود والتسويات.';
      const box = document.getElementById('score-box');
      box.style.display = 'block';
      box.innerHTML = `<h3>نتيجتك: ${score} من ${cards.length} (${percent}%)</h3><p>${recommendation}</p>${details}`;
      box.scrollIntoView({behavior: 'smooth', block: 'start'});
    });
  }
});
