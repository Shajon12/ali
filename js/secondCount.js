const Bcounters = document.querySelectorAll('.count');
    Bcounters.forEach(counters => {
    const target = parseInt(counters.getAttribute('data-count'), 10);
    let current = 0;

    const updateCounter = () => {
      const increment = Math.ceil(target / 1000);

      if (current < target) {
        current += increment;
        if (current > target) current = target;
        counters.textContent = current + "K";
        setTimeout(updateCounter,1);
      } else {
        counters.textContent = target + "K";
      }
    };

    updateCounter();
  });