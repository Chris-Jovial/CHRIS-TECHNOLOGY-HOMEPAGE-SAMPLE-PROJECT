const cards = document.querySelectorAll(".division-card");

cards.forEach(card => {

card.addEventListener("mouseenter", ()=>{

card.style.boxShadow="0 20px 40px rgba(0,0,0,0.25)";

})

card.addEventListener("mouseleave", ()=>{

card.style.boxShadow="0 10px 20px rgba(0,0,0,0.1)";

})

});


// Select all anchor tags within the .nav-links container
const navLinks = document.querySelectorAll('.nav-links a');

navLinks.forEach(link => {
  // When the mouse enters the link
  link.addEventListener('mouseenter', () => {
    link.style.backgroundColor = 'blue';
    link.style.color = 'white';
    link.style.transition = '0.3s'; // Optional: makes the color change smooth
  });

  // When the mouse leaves the link (resetting to original)
  link.addEventListener('mouseleave', () => {
    link.style.backgroundColor = 'transparent';
    link.style.color = ''; // Returns to the original CSS color
  });
});


const buttons = document.querySelectorAll("button");

buttons.forEach(btn=>{

btn.addEventListener("mouseover",()=>{

btn.style.transform="scale(1.05)";

})

btn.addEventListener("mouseout",()=>{

btn.style.transform="scale(1)";

})

})

const whyCards = document.querySelectorAll(".why-card");

whyCards.forEach(card => {

card.addEventListener("mouseenter", ()=>{

card.style.transform = "scale(1.1)";
card.style.fontWeight = "bold";
card.style.boxShadow = "0 20px 40px rgba(0,0,0,0.25)";

});

card.addEventListener("mouseleave", ()=>{

card.style.transform = "scale(1)";
card.style.fontWeight = "normal";
card.style.boxShadow = "0 10px 20px rgba(0,0,0,0.1)";

});

});

document.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll(".division-card");

  const observerOptions = {
    threshold: 0.2, // Trigger when 20% of the card is visible
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        // Add a slight delay for each card (staggered effect)
        setTimeout(() => {
          entry.target.classList.add("reveal");
        }, index * 150);

        // Stop observing once animated
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  cards.forEach((card) => {
    observer.observe(card);
  });
});
