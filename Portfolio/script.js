// Smooth scrolling
document.querySelectorAll('nav ul li a').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    target.scrollIntoView({ behavior: 'smooth' });
  });
});

// Animate skill bars
window.addEventListener('scroll', () => {
  const skills = document.querySelectorAll('.progress-bar');
  skills.forEach(skill => {
    skill.style.width = skill.style.width; // triggers transition
  });
});

// Greeting popup
window.addEventListener('load', () => {
  console.log("Welcome to my portfolio!");
});
