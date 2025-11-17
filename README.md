

This project is a **multi-step corporate registration form** built with HTML, CSS, Bootstrap, SASS, and JavaScript. Below are some key points to understand its workflow:

1. **Step 1: SECP Registration**
   - User must select Yes or No for SECP registration.
   - Next button is disabled until a choice is made.
   - If No is selected, user cannot proceed.

2. **Step 2: Business Details**
   - Collects all business-related information.
   - Includes validation for SECP and Trade registration.
   - Checks that all fields are filled before moving to the next step.

3. **Step 3: Personal Details**
   - Collects user personal info like CNIC, Name, Nationality, Address, Contact.
   - Validates SECP status and ensures all fields are filled.

4. **Step 4: Preview**
   - Shows all data entered in previous steps.
   - Inputs are disabled to prevent changes.
   - Submit button triggers final confirmation and moves to Thank You or next step.

5. **Global Variables & Functions**
   - `formData` stores all data from step2 and step3.
   - `goToNextStep()` and `backStep()` handle step navigation.
   - `populatePreview()` fills the preview step inputs.
   - `handleFinalSubmit()` handles final submission and moves to next step.

> These notes are intended to help new contributors or reviewers quickly understand the project workflow and code structure.
