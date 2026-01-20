// Section Switch
function showSection(id){
  document.querySelectorAll(".section").forEach(s=>s.classList.remove("active"));
  document.getElementById(id).classList.add("active");
}

// Navbar Links
const navLinks = document.getElementById("navLinks");
document.querySelectorAll("#navLinks a").forEach(link=>{
  link.onclick = e=>{
    e.preventDefault();
    showSection(link.dataset.section);
    navLinks.classList.remove("show");
  };
});

// Typing Animation
const words=["Full Stack Developer","Web Developer","BCA Student"];
let i=0,j=0,del=false;
const typing=document.querySelector(".typing");
(function type(){
  typing.textContent = words[i].slice(0,j);
  if(!del && j++ > words[i].length){ del=true; }
  if(del && j-- === 0){ del=false; i=(i+1)%words.length; }
  setTimeout(type, del?80:150);
})();

// Scroll Reveal
window.addEventListener("scroll", ()=>{
  document.querySelectorAll(".reveal").forEach(el=>{
    if(el.getBoundingClientRect().top < window.innerHeight-100)
      el.classList.add("active");
  });
});

// Theme Toggle
const themeToggle = document.getElementById("themeToggle");
const hamburger = document.getElementById("hamburger");
const logo = document.querySelector(".logo");

themeToggle.onclick = () => {
  document.body.classList.toggle("light");
  updateNavbarTheme();
};

// Hamburger Menu
hamburger.onclick = ()=>navLinks.classList.toggle("show");

// Function to update navbar colors based on theme
function updateNavbarTheme(){
  const isLight = document.body.classList.contains("light");
  
  // Hamburger icon color
  hamburger.querySelector('i').style.color = isLight ? '#111' : '#fff';

  // Navbar links color
  document.querySelectorAll("#navLinks a").forEach(a=>{
    a.style.color = isLight ? '#111' : '#fff';
  });

  // Logo color
  logo.style.color = getComputedStyle(document.documentElement).getPropertyValue('--accent');
}

// Initial call to set correct navbar colors
updateNavbarTheme();

// PROJECT MODALS
function openModal(id){
  document.getElementById(id).style.display = "block";
}

function closeModal(id){
  document.getElementById(id).style.display = "none";
}

// Close modal if clicked outside
window.onclick = function(e){
  document.querySelectorAll('.modal').forEach(modal=>{
    if(e.target === modal) modal.style.display = "none";
  });
}

// Contact Form Submission
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", function(e){
  e.preventDefault();

  const formData = new FormData(contactForm);
  const data = {
    name: formData.get("name"),
    email: formData.get("email"),
    message: formData.get("message")
  };

  fetch("https://formspree.io/f/xbjndqzd", {
    method: "POST",
    headers: { "Content-Type": "application/json", "Accept": "application/json" },
    body: JSON.stringify(data)
  })
  .then(response => {
    if(response.ok){
      formMessage.style.color = "green";
      formMessage.textContent = "Message sent successfully! ✅";
      contactForm.reset();
    } else {
      formMessage.style.color = "red";
      formMessage.textContent = "Oops! Something went wrong. Please try again.";
    }
  })
  .catch(error => {
    formMessage.style.color = "red";
    formMessage.textContent = "Error sending message. Please check your internet.";
    console.error(error);
  });
});
