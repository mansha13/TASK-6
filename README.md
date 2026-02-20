# Contact Form with Client-Side Validation

## Project Overview

This is a fully functional contact form with comprehensive client-side validation using JavaScript. The form validates user input in real-time and provides immediate feedback through error messages and visual indicators.

### Key Features
- ✅ Real-time input validation as user types
- ✅ Regex-based email validation
- ✅ Error messages displayed below each input field
- ✅ Success/error visual feedback with color changes
- ✅ Character counter for message field (0-500)
- ✅ Form submission prevention on invalid input
- ✅ Success message display on valid submission
- ✅ Automatic form reset after successful submission
- ✅ Responsive design for mobile devices
- ✅ Professional gradient UI design
- ✅ Smooth animations and transitions

---

## Project Files

### 1. **index.html**
The HTML structure of the contact form with:
- Form inputs: Name, Email, Message
- Error message placeholders
- Success message container
- Semantic HTML structure

### 2. **styles.css**
Complete styling with:
- Modern gradient background
- Form styling and layout
- Error state styling (red borders, backgrounds)
- Success state styling (green borders, backgrounds)
- Focus states with shadows
- Character counter styling
- Responsive design for mobile
- Smooth animations for success message
- Gradient submit button with hover effects

### 3. **validation.js**
JavaScript validation logic featuring:
- Email regex pattern validation
- Input field validation functions
- Real-time validation as user types
- Error message management
- Form submission handling
- Focus/blur event listeners
- Success message display and auto-reset

### 4. **TEST_CASES.md**
Comprehensive test cases document including:
- 50+ test cases covering all scenarios
- Edge cases and special characters
- Expected results for each test
- Testing checklist
- Validation rules summary

---

## Validation Rules

### Name Field
- **Required**: Yes
- **Minimum Length**: 2 characters
- **Maximum Length**: 50 characters
- **Allowed Characters**: Letters (a-z, A-Z), spaces, hyphens (-), apostrophes (')
- **Pattern**: `/^[a-zA-Z\s'-]+$/`
- **Examples**:
  - ✅ Valid: "John Doe", "Marie-Jose", "O'Brien"
  - ❌ Invalid: "J", "John123", "John@Doe", "John#Smith"

### Email Field
- **Required**: Yes
- **Format**: Standard email format (local@domain.extension)
- **Regex Pattern**: `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`
- **Validation Rules**:
  - Must contain exactly one @ symbol
  - Must have characters before @ (local part)
  - Must have domain name
  - Must have domain extension (like .com, .org, etc.)
  - No spaces allowed
- **Examples**:
  - ✅ Valid: "john@example.com", "john.doe@mail.example.co.uk"
  - ❌ Invalid: "john@", "johnexample.com", "john@@example.com"

### Message Field
- **Required**: Yes
- **Minimum Length**: 10 characters
- **Maximum Length**: 500 characters
- **Allowed Characters**: Any character (letters, numbers, punctuation, emoji, HTML text)
- **Note**: HTML is NOT executed; it's sent as plain text
- **Character Counter**: Real-time counter displays current/max characters
- **Examples**:
  - ✅ Valid: "I would like to inquire about your services."
  - ❌ Invalid: "Hi there" (8 characters), 501+ characters

---

## How to Use

### Running the Form

1. **Open the form**:
   - Open `index.html` in your browser
   - Double-click the file or use right-click → "Open with"
   - Recommended browser: Chrome, Firefox, Edge, Safari (modern versions)

2. **Test the validation**:
   - Start typing in the Name field
   - Watch for real-time validation feedback
   - Invalid inputs show error messages in red
   - Valid inputs show success state with green border

3. **Submit the form**:
   - Fill all three fields with valid data
   - Click "Submit" button
   - If all fields are valid, success message appears
   - Form automatically resets after 3 seconds

4. **Test error cases**:
   - Leave fields empty and click Submit
   - Enter invalid email format
   - Type too short or too long messages
   - Watch error messages appear below fields

---

## Key Concepts Implemented

### 1. **Form Elements** (`<form>`, `<input>`, `<textarea>`)
- Semantic HTML form structure
- Proper labels for accessibility
- Input types: text, email, textarea
- Form attributes: id, name, novalidate (disables browser validation)

### 2. **Event Handling**
- `submit`: Triggered when form is submitted
- `input`: Real-time validation as user types
- `focus`: Clear error when user focuses on field
- `blur`: Validation handling when leaving field

### 3. **DOM Manipulation**
- `getElementById()`: Select form and input elements
- `classList.add/remove()`: Toggle CSS classes
- `textContent`: Set error messages
- `scrollIntoView()`: Scroll success message into view

### 4. **Regular Expressions (Regex)**
- Email validation: `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`
- Name validation: `/^[a-zA-Z\s'-]+$/`
- Pattern matching for format validation
- String method `test()` to validate against patterns

### 5. **Input Validation**
- Non-empty field checking (trim() whitespace)
- Length validation (min/max)
- Format validation (regex patterns)
- Comprehensive error messages
- Multiple validation rules per field

### 6. **User Feedback**
- Real-time error messages
- Visual color changes (green for valid, red for invalid)
- Success message with icon
- Character counter for message field
- Clear, helpful error text

### 7. **Form Security & Best Practices**
- Input validation (prevents XSS to some extent)
- Form submission prevention with `preventDefault()`
- Proper use of `novalidate` to use custom validation
- Input trimming to remove accidental spaces
- No sensitive data handling

---

## Regex Patterns Explained

### Email Regex: `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`
```
^           - Start of string
[^\s@]+     - One or more characters that are NOT whitespace or @
@           - Literal @ symbol
[^\s@]+     - One or more characters that are NOT whitespace or @
\.          - Literal dot (.)
[^\s@]+     - One or more characters that are NOT whitespace or @
$           - End of string
```
**Validates**: At least one character before and after @, and domain extension

### Name Regex: `/^[a-zA-Z\s'-]+$/`
```
^           - Start of string
[a-zA-Z]    - Any letter (uppercase or lowercase)
\s          - Whitespace (space)
'           - Single quote
-           - Hyphen
+           - One or more of the above characters
$           - End of string
```
**Validates**: Only letters, spaces, hyphens, and apostrophes

---

## Validation Flow Diagram

```
User Input
    ↓
Real-time Event (oninput)
    ↓
Validate Input (validateField())
    ↓
Valid? ──→ YES ──→ Show Green Success State ──→ Clear Error Message
    ↓
    NO
    ↓
Show Red Error State ──→ Display Specific Error Message
    ↓
Form Submit
    ↓
Validate All Fields
    ↓
All Valid? ──→ YES ──→ Show Success Message ──→ Reset Form After 3s
    ↓
    NO
    ↓
Focus First Invalid Field ──→ Prevent Submission
```

---

## Browser Compatibility

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

**Requirements**: 
- JavaScript enabled
- ES6 support (const, let, arrow functions)
- CSS3 support (gradients, transitions, flexbox)

---

## Testing the Form

### Quick Test Cases to Try

1. **Empty Form**: Click Submit without filling any field
   - Expected: Three error messages appear

2. **Invalid Email**: Enter "john@" and click Submit
   - Expected: Email error message about invalid format

3. **Short Message**: Enter message with < 10 characters
   - Expected: Message error about minimum length

4. **Valid Form**: Fill all fields correctly
   - Expected: Success message displays

5. **Character Counter**: Type various message lengths
   - Expected: Counter updates real-time (e.g., "25/500")

6. **Special Characters**: Enter "John@123#" in name field
   - Expected: Error message about allowed characters

For comprehensive test cases, see **TEST_CASES.md**

---

## Code Organization

### Validation Functions
- `validateName(name)` - Validates name field
- `validateEmail(email)` - Validates email with regex
- `validateMessage(message)` - Validates message content and length

### Display Functions
- `displayError(inputElement, errorElement, errorMessage)` - Shows error state
- `clearError(inputElement, errorElement)` - Clears error state
- `displaySuccess(inputElement, errorElement)` - Shows success state
- `showSuccessMessage()` - Displays success message
- `hideSuccessMessage()` - Hides success message

### Event Listeners
- Form submit event
- Real-time input events for each field
- Focus events for error clearing
- Real-time character counter

---

## Customization Guide

### Change Validation Rules
Edit `validation.js` and modify the `validationRules` object:
```javascript
const validationRules = {
    name: {
        minLength: 2,    // Change minimum length
        maxLength: 50,   // Change maximum length
        pattern: /^[a-zA-Z\s'-]+$/,  // Change allowed characters
        errors: { /* error messages */ }
    },
    // ... other rules
};
```

### Change Colors
Edit `styles.css` and modify color values:
- Success color: `#28a745` (green)
- Error color: `#dc3545` (red)
- Primary color: `#667eea` (purple)

### Change Success Message Timing
Edit `validation.js` line ~220:
```javascript
setTimeout(() => {
    // Reset code
}, 3000);  // Change 3000 to desired milliseconds
```

---

## Common Issues & Troubleshooting

### Issue: Form not validating
- **Solution**: Enable JavaScript in browser settings
- Check browser console (F12) for errors

### Issue: Styles not applying
- **Solution**: Make sure `styles.css` is in same folder as `index.html`
- Check file path in HTML `<link>` tag

### Issue: Validation not working in real-time
- **Solution**: Check that `validation.js` is loaded properly
- Ensure no JavaScript errors in console

### Issue: Success message not showing
- **Solution**: Verify all fields have valid input
- Check browser console for console.log output

---

## Learning Outcomes

By working with this project, you'll learn:
- ✅ How to create and structure HTML forms
- ✅ How to style forms with CSS for better UX
- ✅ How to handle form events in JavaScript
- ✅ How to validate user input programmatically
- ✅ How to use regular expressions for pattern matching
- ✅ How to manipulate the DOM based on validation state
- ✅ How to provide real-time user feedback
- ✅ How to prevent form submission with validation
- ✅ Best practices for client-side validation

---

## Future Enhancements

Possible improvements you could add:
- [ ] Server-side validation (PHP, Node.js, Python)
- [ ] Email verification with confirmation link
- [ ] CAPTCHA or other bot prevention
- [ ] File upload capability
- [ ] Database integration to store submissions
- [ ] Email notification to form owner
- [ ] Confirmation email to user
- [ ] Form submission analytics
- [ ] Multiple language support
- [ ] Accessibility improvements (ARIA labels)

---

## License & Usage

This is a learning project. Feel free to use, modify, and distribute as needed for educational purposes.

---

## Support

For questions or issues:
1. Check the browser console (F12) for error messages
2. Review the TEST_CASES.md for expected behaviors
3. Compare your code with the original validation.js
4. Test in different browsers for compatibility

---

**Project Created**: February 2026
**Purpose**: Learn form handling, validation, regex, and user feedback in web development
