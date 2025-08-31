document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('dataForm');
    const successMessage = document.getElementById('successMessage');
    const submitBtn = document.querySelector('.submit-btn');
    const btnText = document.querySelector('.btn-text');
    const btnLoading = document.querySelector('.btn-loading');

    // Form validation patterns
    const patterns = {
        name: /^[a-zA-Z\s]{2,50}$/,
        email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        phone: /^[\+]?[1-9][\d]{0,15}$/
    };

    // Error messages
    const errorMessages = {
        name: {
            required: 'Name is required',
            pattern: 'Please enter a valid name (2-50 characters, letters only)'
        },
        email: {
            required: 'Email is required',
            pattern: 'Please enter a valid email address'
        },
        phone: {
            required: 'Phone number is required',
            pattern: 'Please enter a valid phone number'
        }
    };

    // Real-time validation
    function validateField(field) {
        const value = field.value.trim();
        const fieldName = field.name;
        const errorElement = document.getElementById(fieldName + 'Error');
        
        // Clear previous error
        errorElement.textContent = '';
        field.classList.remove('error');

        // Check if field is required and empty
        if (field.hasAttribute('required') && !value) {
            errorElement.textContent = errorMessages[fieldName].required;
            field.classList.add('error');
            return false;
        }

        // If field is empty and not required, it's valid
        if (!value) return true;

        // Check pattern validation
        if (patterns[fieldName] && !patterns[fieldName].test(value)) {
            errorElement.textContent = errorMessages[fieldName].pattern;
            field.classList.add('error');
            return false;
        }

        return true;
    }

    // Add event listeners for real-time validation
    const inputs = form.querySelectorAll('input');
    inputs.forEach(input => {
        input.addEventListener('blur', () => validateField(input));
        input.addEventListener('input', () => {
            const errorElement = document.getElementById(input.name + 'Error');
            if (errorElement.textContent) {
                validateField(input);
            }
        });
    });

    // Form submission
    form.addEventListener('submit', async function(e) {
        e.preventDefault();

        // Validate all fields
        let isValid = true;
        inputs.forEach(input => {
            if (!validateField(input)) {
                isValid = false;
            }
        });

        if (!isValid) {
            // Focus on first error field
            const firstError = form.querySelector('.error');
            if (firstError) {
                firstError.focus();
            }
            return;
        }

        // Show loading state
        submitBtn.disabled = true;
        btnText.style.display = 'none';
        btnLoading.style.display = 'inline-block';

        // Collect form data
        const formData = new FormData(form);
        const data = {
            name: formData.get('name'),
            email: formData.get('email'),
            phone: formData.get('phone'),
            timestamp: new Date().toISOString()
        };

        try {
            // Simulate API call (replace with actual endpoint)
            await submitData(data);
            
            // Show success message
            form.style.display = 'none';
            successMessage.style.display = 'block';
            
            // Optional: Reset form after delay
            setTimeout(() => {
                form.reset();
                form.style.display = 'block';
                successMessage.style.display = 'none';
            }, 5000);

        } catch (error) {
            console.error('Submission error:', error);
            alert('There was an error submitting your information. Please try again.');
        } finally {
            // Reset button state
            submitBtn.disabled = false;
            btnText.style.display = 'inline-block';
            btnLoading.style.display = 'none';
        }
    });

    // Simulate data submission (replace with actual API call)
    async function submitData(data) {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                // Simulate network delay
                console.log('Form data submitted:', data);
                
                // You can replace this with actual API call:
                // fetch('/api/submit-form', {
                //     method: 'POST',
                //     headers: {
                //         'Content-Type': 'application/json',
                //     },
                //     body: JSON.stringify(data)
                // })
                
                resolve(data);
            }, 1500);
        });
    }

    // Phone number formatting (optional)
    const phoneInput = document.getElementById('phone');
    phoneInput.addEventListener('input', function(e) {
        let value = e.target.value.replace(/\D/g, ''); // Remove non-digits
        
        // Format phone number (basic formatting)
        if (value.length > 0) {
            if (value.length <= 3) {
                value = value;
            } else if (value.length <= 6) {
                value = value.slice(0, 3) + '-' + value.slice(3);
            } else {
                value = value.slice(0, 3) + '-' + value.slice(3, 6) + '-' + value.slice(6, 10);
            }
        }
        
        e.target.value = value;
    });

    // Add some visual feedback for valid fields
    inputs.forEach(input => {
        input.addEventListener('input', function() {
            if (this.value.trim() && !this.classList.contains('error')) {
                this.style.borderColor = '#27ae60';
            } else if (!this.value.trim()) {
                this.style.borderColor = '#e1e5e9';
            }
        });
    });
});



