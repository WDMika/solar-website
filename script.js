document.addEventListener('DOMContentLoaded', () => {
    // Select elements
    const header = document.querySelector('.header');
    const menuToggle = document.querySelector('.menu-toggle');
    const nav = document.querySelector('.nav');
    const navLinks = document.querySelectorAll('.nav-links a, .nav-cta');
    const menuIcon = document.querySelector('.menu-toggle i');

    // Sticky Header Effect
    const handleScroll = () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };

    window.addEventListener('scroll', handleScroll);
    // Trigger once on load in case the page is already scrolled
    handleScroll();

    // Mobile Menu Toggle
    const toggleMenu = () => {
        nav.classList.toggle('nav-active');

        // Change icon based on state
        if (nav.classList.contains('nav-active')) {
            menuIcon.classList.remove('ph-list');
            menuIcon.classList.add('ph-x');
            // Ensure contrast on white background when menu is open
            menuToggle.style.color = 'var(--dark)';
            document.querySelector('.logo').style.color = 'var(--dark)';

            // Prevent body scrolling
            document.body.style.overflow = 'hidden';
        } else {
            menuIcon.classList.remove('ph-x');
            menuIcon.classList.add('ph-list');

            // Reset colors based on scroll state
            if (window.scrollY <= 50) {
                menuToggle.style.color = 'white';
                document.querySelector('.logo').style.color = 'white';
            }

            // Restore body scrolling
            document.body.style.overflow = '';
        }
    };

    menuToggle.addEventListener('click', toggleMenu);

    // Close mobile menu when clicking a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (nav.classList.contains('nav-active')) {
                toggleMenu();
            }
        });
    });

    // Lead Wizard Logic
    const form = document.getElementById('lead-wizard');
    if (form) {
        const steps = Array.from(document.querySelectorAll('.wizard-step'));
        const btnNext = document.getElementById('btn-next');
        const btnPrev = document.getElementById('btn-prev');
        const btnSubmit = document.getElementById('btn-submit');
        const progressBar = document.getElementById('wizard-progress-bar');
        const currentStepDisplay = document.getElementById('current-step');

        let currentStep = 1;
        const totalSteps = steps.length;

        const updateWizardUI = () => {
            // Update steps visibility
            steps.forEach(step => {
                step.classList.remove('active');
                if (parseInt(step.dataset.step) === currentStep) {
                    step.classList.add('active');
                }
            });

            // Update Progress Bar (Apple style smooth fill)
            const progressPercentage = ((currentStep) / totalSteps) * 100;
            progressBar.style.setProperty('--progress', `${progressPercentage}%`);
            // Add custom inline style to force the pseudo-element update or use direct width
            progressBar.innerHTML = `<style>.progress-bar::after { width: ${progressPercentage}%; }</style>`;

            // Update Step Text
            currentStepDisplay.textContent = currentStep;

            // Update Buttons
            if (currentStep === 1) {
                btnPrev.style.display = 'none';
                btnNext.style.display = 'block';
                btnSubmit.style.display = 'none';
            } else if (currentStep === totalSteps) {
                btnPrev.style.display = 'block';
                btnNext.style.display = 'none';
                btnSubmit.style.display = 'block';
            } else {
                btnPrev.style.display = 'block';
                btnNext.style.display = 'block';
                btnSubmit.style.display = 'none';
            }
        };

        const validateStep = (stepIndex) => {
            const stepElement = steps[stepIndex - 1];
            const inputs = Array.from(stepElement.querySelectorAll('input[required], select[required], textarea[required]'));

            // Check HTML5 validity
            let isValid = true;
            inputs.forEach(input => {
                if (!input.checkValidity()) {
                    input.reportValidity();
                    isValid = false;
                }
            });

            // Special handling for Radio Button groups
            const radioGroups = [...new Set(inputs.filter(i => i.type === 'radio').map(i => i.name))];
            radioGroups.forEach(name => {
                const checked = stepElement.querySelector(`input[name="${name}"]:checked`);
                if (!checked) {
                    isValid = false;
                    // Trigger native tooltip on the first radio of the group
                    stepElement.querySelector(`input[name="${name}"]`).reportValidity();
                }
            });

            return isValid;
        };

        btnNext.addEventListener('click', () => {
            if (validateStep(currentStep)) {
                if (currentStep < totalSteps) {
                    currentStep++;
                    updateWizardUI();
                }
            }
        });

        btnPrev.addEventListener('click', () => {
            if (currentStep > 1) {
                currentStep--;
                updateWizardUI();
            }
        });

        // Auto-advance on radio selection for smoother Apple-like UX (optional, but highly recommended for 1-click steps)
        const autoAdvanceRadios = document.querySelectorAll('.wizard-step[data-step="1"] input[type="radio"], .wizard-step[data-step="3"] input[type="radio"]');
        autoAdvanceRadios.forEach(radio => {
            radio.addEventListener('change', () => {
                // Small delay for the animation to play
                setTimeout(() => {
                    if (currentStep < totalSteps && validateStep(currentStep)) {
                        currentStep++;
                        updateWizardUI();
                    }
                }, 400);
            });
        });

        // Initialize UI
        updateWizardUI();
    }
});
