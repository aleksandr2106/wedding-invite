// Персональне звернення до гостей через параметр ?greeting= в URL
// Приклад: index.html?greeting=Дорогі%20Влад%20та%20Інна
const greetingText = new URLSearchParams(window.location.search).get('greeting');
if (greetingText) {
  const greetingEl = document.getElementById('heroGreeting');
  greetingEl.textContent = greetingText;
  greetingEl.hidden = false;
}

// Дата весілля — заміни на свою (формат: рік, місяць-1, день, година, хвилина)
const WEDDING_DATE = new Date(2026, 7, 28, 13, 0, 0);

function updateCountdown() {
  const now = new Date();
  const diff = WEDDING_DATE - now;

  if (diff <= 0) {
    document.getElementById('countdown').innerHTML = '<p>Сьогодні наше весілля! 🎉</p>';
    return;
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  document.getElementById('cd-days').textContent = String(days).padStart(2, '0');
  document.getElementById('cd-hours').textContent = String(hours).padStart(2, '0');
  document.getElementById('cd-minutes').textContent = String(minutes).padStart(2, '0');
  document.getElementById('cd-seconds').textContent = String(seconds).padStart(2, '0');
}

updateCountdown();
setInterval(updateCountdown, 1000);

// Плавна поява секцій при скролі (з запобіжником, щоб контент ніколи не лишався прихованим)
const revealEls = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.05, rootMargin: '0px 0px -10% 0px' });

  revealEls.forEach((el) => revealObserver.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add('is-visible'));
}

// Запобіжник: якщо через якісь причини (нетипові браузери, вбудовані
// перегляди в Instagram/Telegram тощо) анімація не спрацювала — показати все примусово
setTimeout(() => {
  revealEls.forEach((el) => el.classList.add('is-visible'));
}, 2000);

// Фон навігації при скролі
const topnav = document.getElementById('topnav');
window.addEventListener('scroll', () => {
  topnav.classList.toggle('scrolled', window.scrollY > 60);
});
