// ========================================
// CONTACT FORM VALIDATION SCRIPT
// ========================================

// Get form and input elements
const contactForm = document.getElementById('contactForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const messageInput = document.getElementById('message');
const successMessage = document.getElementById('successMessage');

// Get error message elements
const nameError = document.getElementById('nameError');
const emailError = document.getElementById('emailError');
const messageError = document.getElementById('messageError');

// ========================================
// VALIDATION RULES
// ========================================

// Email regex pattern - validates standard email format
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Validation rules object
const validationRules = {
    name: {
        minLength: 2,
        maxLength: 50,
        pattern: /^[a-zA-Z\s'-]+$/,
        errors: {
            empty: 'Name is required.',
            tooShort: 'Name must be at least 2 characters long.',
            tooLong: 'Name must not exceed 50 characters.',
            invalid: 'Name can only contain letters, spaces, hyphens, and apostrophes.'
        }
    },
    email: {
        errors: {
            empty: 'Email address is required.',
            invalid: 'Please enter a valid email address (e.g., user@example.com).'
        }
    },
    message: {
        minLength: 10,
        maxLength: 500,
        errors: {
            empty: 'Message is required.',
            tooShort: 'Message must be at least 10 characters long.',
            tooLong: 'Message must not exceed 500 characters.'
        }
    }
};

// ========================================
// VALIDATION FUNCTIONS
// ========================================

/**
 * Validates the name field
 * @param {string} name - The name value to validate
 * @returns {object} - Validation result with isValid boolean and error message
 */
function validateName(name) {
    const trimmedName = name.trim();

    if (trimmedName === '') {
        return { isValid: false, error: validationRules.name.errors.empty };
    }

    if (trimmedName.length < validationRules.name.minLength) {
        return { isValid: false, error: validationRules.name.errors.tooShort };
    }

    if (trimmedName.length > validationRules.name.maxLength) {
        return { isValid: false, error: validationRules.name.errors.tooLong };
    }

    if (!validationRules.name.pattern.test(trimmedName)) {
        return { isValid: false, error: validationRules.name.errors.invalid };
    }

    return { isValid: true, error: '' };
}

/**
 * Validates the email field using regex
 * @param {string} email - The email value to validate
 * @returns {object} - Validation result with isValid boolean and error message
 */
function validateEmail(email) {
    const trimmedEmail = email.trim();

    if (trimmedEmail === '') {
        return { isValid: false, error: validationRules.email.errors.empty };
    }

    // More comprehensive email regex validation
    if (!emailRegex.test(trimmedEmail)) {
        return { isValid: false, error: validationRules.email.errors.invalid };
    }

    return { isValid: true, error: '' };
}

/**
 * Validates the message field
 * @param {string} message - The message value to validate
 * @returns {object} - Validation result with isValid boolean and error message
 */
function validateMessage(message) {
    const trimmedMessage = message.trim();

    if (trimmedMessage === '') {
        return { isValid: false, error: validationRules.message.errors.empty };
    }

    if (trimmedMessage.length < validationRules.message.minLength) {
        return { isValid: false, error: validationRules.message.errors.tooShort };
    }

    if (trimmedMessage.length > validationRules.message.maxLength) {
        return { isValid: false, error: validationRules.message.errors.tooLong };
    }

    return { isValid: true, error: '' };
}

// ========================================
// DISPLAY FUNCTIONS
// ========================================

/**
 * Displays error message for a field
 * @param {HTMLElement} inputElement - The input element
 * @param {HTMLElement} errorElement - The error message element
 * @param {string} errorMessage - The error message to display
 */
function displayError(inputElement, errorElement, errorMessage) {
    inputElement.classList.add('error');
    inputElement.classList.remove('success');
    errorElement.textContent = errorMessage;
}

/**
 * Clears error message for a field
 * @param {HTMLElement} inputElement - The input element
 * @param {HTMLElement} errorElement - The error message element
 */
function clearError(inputElement, errorElement) {
    inputElement.classList.remove('error');
    errorElement.textContent = '';
}

/**
 * Displays success state for a field
 * @param {HTMLElement} inputElement - The input element
 * @param {HTMLElement} errorElement - The error message element
 */
function displaySuccess(inputElement, errorElement) {
    inputElement.classList.add('success');
    inputElement.classList.remove('error');
    errorElement.textContent = '';
}

/**
 * Shows the success message
 */
function showSuccessMessage() {
    successMessage.classList.remove('hidden');
    successMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

/**
 * Hides the success message
 */
function hideSuccessMessage() {
    successMessage.classList.add('hidden');
}

// ========================================
// REAL-TIME VALIDATION (On Input)
// ========================================

// Name field - validates as user types
nameInput.addEventListener('input', function() {
    const validation = validateName(this.value);
    
    if (this.value === '') {
        clearError(this, nameError);
    } else if (validation.isValid) {
        displaySuccess(this, nameError);
    } else {
        displayError(this, nameError, validation.error);
    }
});

// Email field - validates as user types
emailInput.addEventListener('input', function() {
    const validation = validateEmail(this.value);
    
    if (this.value === '') {
        clearError(this, emailError);
    } else if (validation.isValid) {
        displaySuccess(this, emailError);
    } else {
        displayError(this, emailError, validation.error);
    }
});

// Message field - validates as user types and updates character count
messageInput.addEventListener('input', function() {
    const validation = validateMessage(this.value.trim());
    const charCount = document.getElementById('charCount');
    
    // Update character counter
    charCount.textContent = this.value.length;
    
    // Trim spaces only for validation, not for display
    if (this.value.trim() === '') {
        clearError(this, messageError);
    } else if (validation.isValid) {
        displaySuccess(this, messageError);
    } else {
        displayError(this, messageError, validation.error);
    }
});

// ========================================
// FORM SUBMISSION
// ========================================

/**
 * Validates all form fields
 * @returns {boolean} - True if all fields are valid
 */
function validateForm() {
    const nameValidation = validateName(nameInput.value);
    const emailValidation = validateEmail(emailInput.value);
    const messageValidation = validateMessage(messageInput.value);

    let isFormValid = true;

    // Validate and display errors for name
    if (!nameValidation.isValid) {
        displayError(nameInput, nameError, nameValidation.error);
        isFormValid = false;
    } else {
        displaySuccess(nameInput, nameError);
    }

    // Validate and display errors for email
    if (!emailValidation.isValid) {
        displayError(emailInput, emailError, emailValidation.error);
        isFormValid = false;
    } else {
        displaySuccess(emailInput, emailError);
    }

    // Validate and display errors for message
    if (!messageValidation.isValid) {
        displayError(messageInput, messageError, messageValidation.error);
        isFormValid = false;
    } else {
        displaySuccess(messageInput, messageError);
    }

    return isFormValid;
}

// Handle form submission
contactForm.addEventListener('submit', function(event) {
    event.preventDefault(); // Prevent default form submission

    // Hide previous success message if exists
    hideSuccessMessage();

    // Validate form
    if (validateForm()) {
        // Form is valid - show success message
        console.log('Form submitted successfully!');
        console.log('Form Data:', {
            name: nameInput.value.trim(),
            email: emailInput.value.trim(),
            message: messageInput.value.trim()
        });

        // Show success message
        showSuccessMessage();

        // Reset form after 2 seconds
        setTimeout(() => {
            contactForm.reset();
            nameInput.classList.remove('success');
            emailInput.classList.remove('success');
            messageInput.classList.remove('success');
            document.getElementById('charCount').textContent = '0';
            hideSuccessMessage();
        }, 3000);
    } else {
        // Form is invalid - focus on first error field
        if (!validateName(nameInput.value).isValid) {
            nameInput.focus();
        } else if (!validateEmail(emailInput.value).isValid) {
            emailInput.focus();
        } else if (!validateMessage(messageInput.value).isValid) {
            messageInput.focus();
        }

        console.log('Form validation failed. Please check the errors above.');
    }
});

// ========================================
// FORM FOCUS/BLUR EVENTS
// ========================================

// Clear error message when user starts typing (focus)
nameInput.addEventListener('focus', function() {
    if (this.classList.contains('error')) {
        clearError(this, nameError);
    }
});

emailInput.addEventListener('focus', function() {
    if (this.classList.contains('error')) {
        clearError(this, emailError);
    }
});

messageInput.addEventListener('focus', function() {
    if (this.classList.contains('error')) {
        clearError(this, messageError);
    }
});

console.log('Contact form validation script loaded successfully!');
