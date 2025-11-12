

// Typewriter Effect
const typewriterText = [
    "Abdallah Dwimah",
    "Front-End Developer",
    "Creative Coder"
];

let currentPhrase = 0;
let currentChar = 0;
let isDeleting = false;
const speed = 100;
const pause = 1000;
const typewriterElement = document.getElementById("typewriter");
const cursor = document.querySelector(".cursor");

function type() {
    const text = typewriterText[currentPhrase];

    // Update character count
    if (isDeleting) {
        currentChar--;
    } else {
        currentChar++;
    }

    // Display current substring
    typewriterElement.textContent = text.substring(0, currentChar);

    // End of word
    if (!isDeleting && currentChar === text.length) {
        setTimeout(() => isDeleting = true, pause);
    }
    // Start next word
    else if (isDeleting && currentChar === 0) {
        isDeleting = false;
        currentPhrase = (currentPhrase + 1) % typewriterText.length;
    }

    setTimeout(type, isDeleting ? speed / 2 : speed);
}

type();

// navbar toggle 
const menuIcon = document.getElementById('bars');
const menu = document.getElementById('links');

menuIcon.addEventListener('click', () => {
    if (menu.style.display === 'block') {
        menu.style.display = 'none';
    } else {
        menu.style.display = 'block';
    }
});


//  Start about me

//  ********** cv downlode  *********
document.getElementById('download').addEventListener('click', function () {
    this.textContent = 'جاري التحميل...';
    setTimeout(() => { this.textContent = 'تم التحميل!'; }, 1500);
});

// End About me

//  Start  Skills
window.addEventListener('load', () => {
    const fills = document.querySelectorAll('.fill');
    fills.forEach(fill => {
        const targetWidth = fill.getAttribute('data-width');
        fill.style.width = targetWidth;
    });
});
//   End Skills 
// Start Education 
document.addEventListener('DOMContentLoaded', function () {
    // Tab functionality
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', function () {
            // Remove active class from all buttons and contents
            tabBtns.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));

            // Add active class to clicked button
            this.classList.add('active');

            // Show corresponding content
            const tabId = this.getAttribute('data-tab');
            document.getElementById(tabId).classList.add('active');
        });
    });

    // Animation for timeline items
    const timelineItems = document.querySelectorAll('.timeline-item');

    function checkScroll() {
        timelineItems.forEach(item => {
            const itemTop = item.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;

            if (itemTop < windowHeight * 0.8) {
                item.style.opacity = '1';
                item.style.transform = 'translateY(0)';
            }
        });
    }

    // Initialize items as invisible
    timelineItems.forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(20px)';
        item.style.transition = 'all 0.6s ease';
    });

    // Check on load
    checkScroll();

    // Check on scroll
    window.addEventListener('scroll', checkScroll);
});
// End Education


// Start Projects 

window.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.project-card');
    cards.forEach((card, i) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(50px)';
        setTimeout(() => {
            card.style.transition = 'all 0.5s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, i * 150); 
    });
});


// End Projects 

// Start My Customers  
const customerCards = document.querySelectorAll('.customer-card');

function revealOnScroll() {
    const triggerBottom = window.innerHeight * 0.85;

    customerCards.forEach(card => {
        const cardTop = card.getBoundingClientRect().top;

        if (cardTop < triggerBottom) {
            card.classList.add('visible');
        }
    });
}

window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);

// End My Customers


// Start Contact Form Validation 
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const messageInput = document.getElementById('message');
const charCount = document.getElementById('charCount');
const form = document.getElementById('contactForm');

const nameError = document.getElementById('nameError');
const emailError = document.getElementById('emailError');
const messageError = document.getElementById('messageError');

// Load from localStorage
window.addEventListener('load', () => {
    nameInput.value = localStorage.getItem('contactName') || '';
    emailInput.value = localStorage.getItem('contactEmail') || '';
    messageInput.value = localStorage.getItem('contactMessage') || '';
    charCount.textContent = `${messageInput.value.length}/500`;
});

// Save draft in localStorage
[nameInput, emailInput, messageInput].forEach(input => {
    input.addEventListener('input', () => {
        localStorage.setItem('contactName', nameInput.value);
        localStorage.setItem('contactEmail', emailInput.value);
        localStorage.setItem('contactMessage', messageInput.value);
    });
});

// Character counter
messageInput.addEventListener('input', () => {
    charCount.textContent = `${messageInput.value.length}/500`;
});

// Validation
form.addEventListener('submit', function (e) {
    e.preventDefault();

    let valid = true;

    nameError.textContent = '';
    emailError.textContent = '';
    messageError.textContent = '';

    if (nameInput.value.trim() === '') {
        nameError.textContent = 'Name is required.';
        valid = false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailInput.value.trim())) {
        emailError.textContent = 'Enter a valid email.';
        valid = false;
    }

    if (messageInput.value.trim() === '') {
        messageError.textContent = 'Message cannot be empty.';
        valid = false;
    }

    if (valid) {
        alert("Message sent successfully (simulation)!");
        form.reset();
        charCount.textContent = '0/500';
        localStorage.clear();
    }
});
// Start  Scroll to top button

window.onscroll = function () {
    const btn = document.getElementById("backToTop");
    if (document.body.scrollTop > 100 || document.documentElement.scrollTop > 100) {
        btn.style.display = "block";
    } else {
        btn.style.display = "none";
    }
};
document.getElementById("backToTop").onclick = function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
};
// End Scroll to top button


const button = document.getElementById('themeToggle');
button.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    if (document.body.classList.contains('dark-mode')) {
        button.textContent = "🌙";
    } else {
        button.textContent = " 🌞";
    }
});

