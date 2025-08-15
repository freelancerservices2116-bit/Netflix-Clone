<script>
    // Toggle FAQ answers
    document.querySelectorAll('.faqbox').forEach((faq) => {
        faq.addEventListener('click', () => {
            const icon = faq.querySelector('svg');
            const next = faq.nextElementSibling;
            if (next && next.classList.contains('faq-answer')) {
                next.classList.toggle('visible');  // Show or hide answer
                icon.classList.toggle('rotated');  // Rotate the icon
            }
        });
    });

    // Email validation for Get Started button
    const emailInput = document.querySelector('.hero-buttons input');
    const getStartedBtn = document.querySelector('.hero-buttons button');

    getStartedBtn.addEventListener('click', (event) => {
        const email = emailInput.value;
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        
        if (!emailRegex.test(email)) {
            alert('Please enter a valid email address.');
        } else {
            alert('Welcome! We are processing your email.');
            // Here you would typically proceed to submit the email or trigger an API call.
        }
    });

    // Sign In button toggle text
    const signInBtn = document.querySelector('.btn.btn-red-sm');

    signInBtn.addEventListener('click', () => {
        if (signInBtn.innerText === 'Sign In') {
            signInBtn.innerText = 'Sign Out'; // Toggle text to "Sign Out"
        } else {
            signInBtn.innerText = 'Sign In'; // Toggle text back to "Sign In"
        }
    });
</script>
