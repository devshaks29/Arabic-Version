// Optional fade-in animation on scroll
const cards = document.querySelectorAll(".design-card");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.3 }
);

cards.forEach((card) => observer.observe(card));


<script>
  // optional: example to allow quick-card clicks to reveal a simple toast / console
  document.addEventListener('click', function (e) {
    const card = e.target.closest('.quick-card');
    if (!card) return;
    // simple visual feedback (you can replace with modal or navigation)
    card.style.transform = 'scale(.99)';
    setTimeout(()=> card.style.transform = '', 120);
    console.log('Quick card clicked:', card.textContent.trim());
  });
</script>
