/*
 * Simple number counter animation.
 *
 * When the page is loaded this script finds all <h3> elements in the
 * statistics section that have a `data-target` attribute and animates
 * their inner text from 0 up to the specified target value. The
 * animation runs smoothly over a few seconds to draw the visitor's
 * attention to your achievements.
 */
document.addEventListener('DOMContentLoaded', () => {
  // Improved animated counters with ease‑out and pulse effect on completion.
  const counters = document.querySelectorAll('#stats .stat h3');
  const statsSection = document.querySelector('#stats');
  let countersAnimated = false;

  function animateCounters() {
    counters.forEach(counter => {
      const target = Number(counter.getAttribute('data-target'));
      const plus = counter.getAttribute('data-plus') === 'true';
      const duration = 3000; // total animation duration in ms (more elaborate animation)
      const startTime = performance.now();

      function updateCounter(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        // Ease‑out cubic function for smoother animation
        const eased = 1 - Math.pow(1 - progress, 3);
        const value = Math.floor(target * eased);
        if (progress < 1) {
          counter.textContent = value;
          requestAnimationFrame(updateCounter);
        } else {
          counter.textContent = plus ? `${target}+` : `${target}`;
          // Trigger a pulse animation on completion
          counter.classList.add('pulse');
        }
      }
      requestAnimationFrame(updateCounter);
    });
  }

  // Observe when the stats section enters the viewport
  const statsObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !countersAnimated) {
        countersAnimated = true;
        animateCounters();
        statsObserver.unobserve(statsSection);
      }
    });
  }, { threshold: 0.3 });

  if (statsSection) {
    statsObserver.observe(statsSection);
  }

  // Scroll reveal for sections with the class 'reveal-section'
  const revealSections = document.querySelectorAll('.reveal-section');
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  revealSections.forEach(section => revealObserver.observe(section));
});