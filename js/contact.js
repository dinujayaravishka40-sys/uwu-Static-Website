/* 
   Uva Trails - Contact Form Validation & Submission Animation
   Internet and Web Technologies (ICT 142-3) Individual Assignment
*/

document.addEventListener('DOMContentLoaded', () => {
    initContactForm();
});

function initContactForm() {
    const form = document.getElementById('contact-form');
    const successState = document.getElementById('contact-success-state');
    const btnResetSuccess = document.getElementById('btn-reset-success');
    
    if (!form) return;

    const inputs = form.querySelectorAll('.form-control');

    // Remove errors on input change
    inputs.forEach(input => {
        input.addEventListener('input', () => {
            const group = input.parentElement;
            group.classList.remove('has-error');
        });
    });

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        let isValid = true;

        // 1. Name validation
        const nameInput = document.getElementById('contact-name');
        if (nameInput.value.trim().length < 3) {
            setError(nameInput, 'Name must be at least 3 characters.');
            isValid = false;
        }

        // 2. Email validation
        const emailInput = document.getElementById('contact-email');
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(emailInput.value.trim())) {
            setError(emailInput, 'Please enter a valid email address.');
            isValid = false;
        }

        // 3. Subject validation
        const subjectInput = document.getElementById('contact-subject');
        if (subjectInput.value === '') {
            setError(subjectInput, 'Please select a subject.');
            isValid = false;
        }

        // 4. Message validation
        const messageInput = document.getElementById('contact-message');
        if (messageInput.value.trim().length < 10) {
            setError(messageInput, 'Message must be at least 10 characters.');
            isValid = false;
        }

        if (isValid) {
            // Animate and display success card state
            successState.style.display = 'flex';
            form.reset();
        }
    });

    if (btnResetSuccess && successState) {
        btnResetSuccess.addEventListener('click', () => {
            successState.style.display = 'none';
        });
    }

    function setError(inputElement, errorMessage) {
        const group = inputElement.parentElement;
        const errorText = group.querySelector('.error-text');
        
        if (errorText) {
            errorText.textContent = errorMessage;
        }
        group.classList.add('has-error');
    }
}
