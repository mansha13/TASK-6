# Contact Form Validation - Test Cases

## Overview
This document outlines all test cases for the contact form validation system, including edge cases and expected behaviors.

---

## Test Case Categories

### 1. NAME FIELD VALIDATION

#### Test Case 1.1: Empty Name
- **Input**: (empty/space only)
- **Expected Result**: Error message "Name is required."
- **Validation Status**: FAIL
- **Form Submission**: BLOCKED

#### Test Case 1.2: Name Too Short
- **Input**: "J" (1 character)
- **Expected Result**: Error message "Name must be at least 2 characters long."
- **Validation Status**: FAIL
- **Form Submission**: BLOCKED

#### Test Case 1.3: Valid Name (Minimum Length)
- **Input**: "Jo" (2 characters)
- **Expected Result**: No error message, success state
- **Validation Status**: PASS
- **Form Submission**: ALLOWED (if other fields valid)

#### Test Case 1.4: Valid Name (Normal)
- **Input**: "John Doe"
- **Expected Result**: No error message, success state
- **Validation Status**: PASS
- **Form Submission**: ALLOWED (if other fields valid)

#### Test Case 1.5: Name with Hyphens
- **Input**: "Marie-Jose"
- **Expected Result**: No error message, success state
- **Validation Status**: PASS
- **Form Submission**: ALLOWED (if other fields valid)

#### Test Case 1.6: Name with Apostrophes
- **Input**: "O'Brien"
- **Expected Result**: No error message, success state
- **Validation Status**: PASS
- **Form Submission**: ALLOWED (if other fields valid)

#### Test Case 1.7: Name Too Long
- **Input**: "Alexander Christopher Benjamin Montgomery Smith Johnson Williams" (>50 chars)
- **Expected Result**: Error message "Name must not exceed 50 characters."
- **Validation Status**: FAIL
- **Form Submission**: BLOCKED

#### Test Case 1.8: Name with Numbers
- **Input**: "John123"
- **Expected Result**: Error message "Name can only contain letters, spaces, hyphens, and apostrophes."
- **Validation Status**: FAIL
- **Form Submission**: BLOCKED

#### Test Case 1.9: Name with Special Characters
- **Input**: "John@Doe" or "John#Doe"
- **Expected Result**: Error message "Name can only contain letters, spaces, hyphens, and apostrophes."
- **Validation Status**: FAIL
- **Form Submission**: BLOCKED

---

### 2. EMAIL FIELD VALIDATION

#### Test Case 2.1: Empty Email
- **Input**: (empty/space only)
- **Expected Result**: Error message "Email address is required."
- **Validation Status**: FAIL
- **Form Submission**: BLOCKED

#### Test Case 2.2: Valid Email (Standard Format)
- **Input**: "john@example.com"
- **Expected Result**: No error message, success state
- **Validation Status**: PASS
- **Form Submission**: ALLOWED (if other fields valid)

#### Test Case 2.3: Valid Email (Subdomain)
- **Input**: "john@mail.example.com"
- **Expected Result**: No error message, success state
- **Validation Status**: PASS
- **Form Submission**: ALLOWED (if other fields valid)

#### Test Case 2.4: Valid Email (With Numbers)
- **Input**: "john123@example.com"
- **Expected Result**: No error message, success state
- **Validation Status**: PASS
- **Form Submission**: ALLOWED (if other fields valid)

#### Test Case 2.5: Valid Email (With Dots)
- **Input**: "john.doe@example.com"
- **Expected Result**: No error message, success state
- **Validation Status**: PASS
- **Form Submission**: ALLOWED (if other fields valid)

#### Test Case 2.6: Valid Email (With Hyphens)
- **Input**: "john-doe@example.com"
- **Expected Result**: No error message, success state
- **Validation Status**: PASS
- **Form Submission**: ALLOWED (if other fields valid)

#### Test Case 2.7: Email Missing @ Symbol
- **Input**: "johnexample.com"
- **Expected Result**: Error message "Please enter a valid email address (e.g., user@example.com)."
- **Validation Status**: FAIL
- **Form Submission**: BLOCKED

#### Test Case 2.8: Email Missing Domain
- **Input**: "john@"
- **Expected Result**: Error message "Please enter a valid email address (e.g., user@example.com)."
- **Validation Status**: FAIL
- **Form Submission**: BLOCKED

#### Test Case 2.9: Email Missing Domain Extension
- **Input**: "john@example"
- **Expected Result**: Error message "Please enter a valid email address (e.g., user@example.com)."
- **Validation Status**: FAIL
- **Form Submission**: BLOCKED

#### Test Case 2.10: Email with Spaces
- **Input**: "john doe@example.com" or " john@example.com "
- **Expected Result**: Error message "Please enter a valid email address (e.g., user@example.com)."
- **Validation Status**: FAIL
- **Form Submission**: BLOCKED

#### Test Case 2.11: Email with Multiple @ Symbols
- **Input**: "john@@example.com"
- **Expected Result**: Error message "Please enter a valid email address (e.g., user@example.com)."
- **Validation Status**: FAIL
- **Form Submission**: BLOCKED

#### Test Case 2.12: Email with Leading/Trailing Spaces
- **Input**: "  john@example.com  "
- **Expected Result**: Trimmed automatically, no error, success state
- **Validation Status**: PASS
- **Form Submission**: ALLOWED (if other fields valid)

---

### 3. MESSAGE FIELD VALIDATION

#### Test Case 3.1: Empty Message
- **Input**: (empty/space only)
- **Expected Result**: Error message "Message is required."
- **Validation Status**: FAIL
- **Form Submission**: BLOCKED

#### Test Case 3.2: Message Too Short
- **Input**: "Hi there" (8 characters)
- **Expected Result**: Error message "Message must be at least 10 characters long."
- **Validation Status**: FAIL
- **Form Submission**: BLOCKED

#### Test Case 3.3: Valid Message (Minimum Length)
- **Input**: "Hello World" (11 characters)
- **Expected Result**: No error message, success state
- **Character Count**: "11/500 characters"
- **Validation Status**: PASS
- **Form Submission**: ALLOWED (if other fields valid)

#### Test Case 3.4: Valid Message (Normal)
- **Input**: "I would like to inquire about your services. Please contact me ASAP."
- **Expected Result**: No error message, success state
- **Validation Status**: PASS
- **Form Submission**: ALLOWED (if other fields valid)

#### Test Case 3.5: Message at Maximum Length
- **Input**: 500 character message
- **Expected Result**: No error message, success state
- **Character Count**: "500/500 characters"
- **Validation Status**: PASS
- **Form Submission**: ALLOWED (if other fields valid)

#### Test Case 3.6: Message Exceeding Maximum Length
- **Input**: >500 characters
- **Expected Result**: Error message "Message must not exceed 500 characters."
- **Validation Status**: FAIL
- **Form Submission**: BLOCKED

#### Test Case 3.7: Message with Special Characters
- **Input**: "Hello! @#$% World? Yes, definitely..."
- **Expected Result**: No error message (special chars and punctuation allowed), success state
- **Validation Status**: PASS
- **Form Submission**: ALLOWED (if other fields valid)

#### Test Case 3.8: Message with Line Breaks
- **Input**: "Line 1\nLine 2\nLine 3 with multiple breaks"
- **Expected Result**: No error message, success state
- **Validation Status**: PASS
- **Form Submission**: ALLOWED (if other fields valid)

#### Test Case 3.9: Message with HTML/Script Content
- **Input**: "<script>alert('test')</script> Message here"
- **Expected Result**: No error message (content accepted as plain text), success state
- **Validation Status**: PASS
- **Form Submission**: ALLOWED (if other fields valid)
- **Note**: HTML is NOT executed - form sends as plain text

#### Test Case 3.10: Message with Emoji
- **Input**: "I love your service! 😊❤️ More content here..."
- **Expected Result**: No error message, success state
- **Validation Status**: PASS
- **Form Submission**: ALLOWED (if other fields valid)

#### Test Case 3.11: Character Counter Test
- **Input**: Various message lengths
- **Expected Result**: Counter updates in real-time (e.g., "120/500 characters")
- **Visual Feedback**: Display updates as user types

---

### 4. COMBINED FORM VALIDATION (Multiple Fields)

#### Test Case 4.1: All Fields Empty
- **Inputs**: All fields empty
- **Expected Result**: Error messages on all fields
- **Form Submission**: BLOCKED
- **Errors Displayed**: "Name is required.", "Email address is required.", "Message is required."

#### Test Case 4.2: One Valid, Two Invalid
- **Inputs**: Name valid, Email invalid, Message empty
- **Expected Result**: Error messages on email and message
- **Form Submission**: BLOCKED

#### Test Case 4.3: All Fields Valid
- **Inputs**: 
  - Name: "John Doe"
  - Email: "john@example.com"
  - Message: "I would like to inquire about your services."
- **Expected Result**: All green success states, no errors
- **Form Submission**: ALLOWED
- **Behavior**: Shows success message, resets form after 3 seconds

#### Test Case 4.4: Complex Valid Input
- **Inputs**:
  - Name: "Marie-José O'Brien"
  - Email: "marie.jose@company.co.uk"
  - Message: "Hello! 😊 I'm interested in learning more about your amazing services..."
- **Expected Result**: All validation passes
- **Form Submission**: ALLOWED

---

### 5. USER INTERACTION & FEEDBACK

#### Test Case 5.1: Real-Time Validation Feedback
- **Action**: User types valid name, then deletes it
- **Expected Result**: 
  - Error appears as soon as field becomes empty
  - Input field turns red with error message
  - Error clears when user starts typing again

#### Test Case 5.2: Focus/Blur Behavior
- **Action**: 
  1. User enters invalid email
  2. User focuses on another field (blur)
  3. Return to email field and fix it
- **Expected Result**: Error persists until fixed, then clears when corrected

#### Test Case 5.3: Success Message Display
- **Action**: Submit valid form
- **Expected Result**:
  - Success message appears with green background
  - Success icon and text "Message Sent Successfully!"
  - Form resets after 3 seconds
  - Success message hides

#### Test Case 5.4: Multiple Submissions
- **Action**: Submit valid form, then submit again
- **Expected Result**: Success message appears again without issues

#### Test Case 5.5: Form Reset After Submission
- **Action**: Submit valid form
- **Expected Result**:
  - After 3 seconds: All input fields are cleared
  - Success states are removed
  - Character counter resets to "0/500 characters"
  - Form is ready for new input

---

### 6. BROWSER COMPATIBILITY & EDGE CASES

#### Test Case 6.1: Very Long Name
- **Input**: Maximum 50 character name
- **Expected Result**: Accepted
- **Input**: 51 character name
- **Expected Result**: Error message about exceeding max length

#### Test Case 6.2: Non-ASCII Characters
- **Input**: "José García" (with accents)
- **Expected Result**: Error (basic validation allows only ASCII letters)
- **Note**: Current validation uses [a-zA-Z\s'-] pattern

#### Test Case 6.3: Copy-Paste Validation
- **Action**: Copy and paste valid email with spaces
- **Input**: "  john@example.com  "
- **Expected Result**: Spaces trimmed, validation passes

#### Test Case 6.4: Tab Navigation
- **Action**: Use Tab key to navigate between fields
- **Expected Result**: Focus transitions correctly, real-time validation works

#### Test Case 6.5: Keyboard Submit
- **Action**: Press Enter/Return in last field
- **Expected Result**: Form submits if valid

---

## Testing Checklist

- [ ] All name format validations working
- [ ] All email format validations working
- [ ] All message length validations working
- [ ] Error messages display correctly
- [ ] Success message displays on valid submission
- [ ] Form resets after successful submission
- [ ] Real-time validation feedback works
- [ ] Invalid submissions are blocked
- [ ] Character counter updates correctly
- [ ] Special characters are handled properly
- [ ] Email regex validation comprehensive
- [ ] Trim whitespace appropriately
- [ ] Mobile responsiveness tested
- [ ] Browser console shows no errors
- [ ] Keyboard navigation works
- [ ] Visual feedback is clear and helpful
- [ ] Success message auto-hides after 3 seconds

---

## How to Run Tests

1. Open `index.html` in Chrome or another modern browser
2. Test each case individually
3. Check browser console (F12) for any JavaScript errors
4. Verify visual feedback matches expected results
5. Test on mobile device for responsive design

---

## Expected Validation Results Summary

| Field | Min Length | Max Length | Required | Pattern |
|-------|-----------|-----------|----------|---------|
| Name | 2 | 50 | Yes | Letters, spaces, hyphens, apostrophes only |
| Email | - | - | Yes | Valid email format (regex) |
| Message | 10 | 500 | Yes | Any characters allowed |

