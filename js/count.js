const counters = document.querySelectorAll('.topCounter');
  counters.forEach(counter => {
    const target = parseInt(counter.getAttribute('data-top'), 10);
    let current = 0;

    const updateCounter = () => {
      const increment = Math.ceil(target / 1000);

      if (current < target) {
        current += increment;
        if (current > target) current = target;
        counter.textContent = current + "K";
        setTimeout(updateCounter, 1);
      } else {
        counter.textContent = target + "K";
      }
    };

    updateCounter();
  });