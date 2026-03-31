document.addEventListener('DOMContentLoaded', () => {
    // Mobile Navigation Toggle
    const navToggle = document.querySelector('.nav-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (navToggle && navLinks) {
        navToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            const icon = navToggle.querySelector('i');
            if (navLinks.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }

    // Set Active Navigation Link based on current URL
    const currentLocation = window.location.pathname;
    const links = document.querySelectorAll('.nav-links a');
    
    links.forEach(link => {
        // Handle root (/) and exact matches
        let linkPath = link.getAttribute('href');
        
        // Normalize paths for comparison
        if(currentLocation === '/' || currentLocation.endsWith('index.html')) {
            if(linkPath === '/' || linkPath === 'index.html' || linkPath === './index.html') {
                link.classList.add('active');
            }
        } else {
            if (linkPath !== '/' && linkPath !== 'index.html' && linkPath !== './index.html' && currentLocation.includes(linkPath.replace('./', ''))) {
                link.classList.add('active');
            }
        }
    });

    // Intersection Observer for scroll animations
    const fadeElements = document.querySelectorAll('.fade-in');
    
    if (fadeElements.length > 0) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });

        fadeElements.forEach(el => observer.observe(el));
    }
});


// WhatsApp Form Submission Handlers
window.submitAdmissionsToWhatsApp = function(event) {
    event.preventDefault();
    const name = document.getElementById('admName').value;
    const phone = document.getElementById('admPhone').value;
    const currentClass = document.getElementById('admClass').value;
    const targetExam = document.getElementById('admExam').value;
    const message = document.getElementById('admMessage').value;

    const waText = `*New Admission Inquiry*\n\n*Student Name:* ${name}\n*Parent's Phone:* ${phone}\n*Class:* ${currentClass}\n*Target Exam:* ${targetExam}\n*Message:* ${message}`;
    const encodedText = encodeURIComponent(waText);
    window.open(`https://wa.me/917899198683?text=${encodedText}`, '_blank');
};

window.submitContactToWhatsApp = function(event) {
    event.preventDefault();
    const name = document.getElementById('contactName').value;
    const phone = document.getElementById('contactPhone').value;
    const message = document.getElementById('contactMessage').value;

    const waText = `*New Contact Message*\n\n*Name:* ${name}\n*Phone:* ${phone}\n*Message:* ${message}`;
    const encodedText = encodeURIComponent(waText);
    window.open(`https://wa.me/917899198683?text=${encodedText}`, '_blank');
};
