// ============================================
// VEETROS - Main JavaScript File
// Author: Student Project
// Description: Form validation, navigation toggle,
//              menu filter tabs, gallery filter
// ============================================

// ---- Wait for the page to fully load ----
document.addEventListener('DOMContentLoaded', function () {

  // ============================================
  // 1. MOBILE NAVIGATION TOGGLE
  // Toggles the mobile hamburger menu open/closed
  // ============================================
  const hamburger = document.querySelector('.hamburger');
  const navLinks  = document.querySelector('.nav-links');

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', function () {
      // Toggle the 'open' class to show/hide the nav
      navLinks.classList.toggle('open');
    });

    // Close menu when a nav link is clicked
    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navLinks.classList.remove('open');
      });
    });
  }


  // ============================================
  // 2. ACTIVE NAV LINK HIGHLIGHTING
  // Adds 'active' class to the current page link
  // ============================================
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  const allNavLinks = document.querySelectorAll('.nav-links a');

  allNavLinks.forEach(function (link) {
    const href = link.getAttribute('href');
    if (href === currentPage) {
      link.classList.add('active');
    }
  });


  // ============================================
  // 3. MENU PAGE - CATEGORY TABS
  // Filters menu cards by category when a tab is clicked
  // ============================================
  const menuTabs  = document.querySelectorAll('.menu-tab');
  const menuCards = document.querySelectorAll('.menu-card');

  if (menuTabs.length > 0) {
    menuTabs.forEach(function (tab) {
      tab.addEventListener('click', function () {

        // Remove 'active' from all tabs, add to clicked tab
        menuTabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');

        const category = tab.getAttribute('data-category');

        // Show or hide cards based on category
        menuCards.forEach(function (card) {
          const cardCategory = card.getAttribute('data-category');

          if (category === 'all' || cardCategory === category) {
            // Show the card with a fade effect
            card.style.display = 'block';
            card.style.opacity = '0';
            setTimeout(function () {
              card.style.transition = 'opacity 0.3s';
              card.style.opacity    = '1';
            }, 50);
          } else {
            // Hide the card
            card.style.display = 'none';
          }
        });
      });
    });
  }


  // ============================================
  // 4. GALLERY PAGE - FILTER BUTTONS
  // Shows/hides gallery images by category
  // ============================================
  const filterBtns   = document.querySelectorAll('.filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');

  if (filterBtns.length > 0) {
    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {

        // Update active button
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filter = btn.getAttribute('data-filter');

        // Show or hide gallery items
        galleryItems.forEach(function (item) {
          const itemCategory = item.getAttribute('data-category');

          if (filter === 'all' || itemCategory === filter) {
            item.style.display = 'block';
          } else {
            item.style.display = 'none';
          }
        });
      });
    });
  }


  // ============================================
  // 5. CONTACT FORM VALIDATION
  // Checks all fields before allowing submission
  // ============================================
  const contactForm = document.getElementById('contactForm');

  if (contactForm) {
    contactForm.addEventListener('submit', function (event) {
      // Stop the form from submitting to a server
      event.preventDefault();

      // Run validation — only submit if it passes
      if (validateForm()) {
        showSuccessMessage();
        contactForm.reset(); // Clear all fields
      }
    });
  }

  /**
   * validateForm()
   * Checks each required field.
   * Returns true if ALL fields are valid, false if any fail.
   */
  function validateForm() {
    let isValid = true; // Assume valid until a check fails

    // --- Get all field values (trimmed of whitespace) ---
    const nameField    = document.getElementById('name');
    const emailField   = document.getElementById('email');
    const phoneField   = document.getElementById('phone');
    const subjectField = document.getElementById('subject');
    const messageField = document.getElementById('message');

    // --- Clear previous errors first ---
    clearErrors();

    // --- VALIDATE: Name (required, minimum 2 characters) ---
    if (!nameField || nameField.value.trim() === '') {
      showError(nameField, 'nameError', 'Please enter your full name.');
      isValid = false;
    } else if (nameField.value.trim().length < 2) {
      showError(nameField, 'nameError', 'Name must be at least 2 characters.');
      isValid = false;
    }

    // --- VALIDATE: Email (required + valid format) ---
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailField || emailField.value.trim() === '') {
      showError(emailField, 'emailError', 'Please enter your email address.');
      isValid = false;
    } else if (!emailRegex.test(emailField.value.trim())) {
      showError(emailField, 'emailError', 'Please enter a valid email (e.g. name@example.com).');
      isValid = false;
    }

    // --- VALIDATE: Phone (optional but must be valid if provided) ---
    if (phoneField && phoneField.value.trim() !== '') {
      const phoneRegex = /^[+\d\s\-()]{7,15}$/;
      if (!phoneRegex.test(phoneField.value.trim())) {
        showError(phoneField, 'phoneError', 'Please enter a valid phone number.');
        isValid = false;
      }
    }

    // --- VALIDATE: Subject (required) ---
    if (!subjectField || subjectField.value === '') {
      showError(subjectField, 'subjectError', 'Please select a subject.');
      isValid = false;
    }

    // --- VALIDATE: Message (required, minimum 10 characters) ---
    if (!messageField || messageField.value.trim() === '') {
      showError(messageField, 'messageError', 'Please write your message.');
      isValid = false;
    } else if (messageField.value.trim().length < 10) {
      showError(messageField, 'messageError', 'Message must be at least 10 characters long.');
      isValid = false;
    }

    return isValid;
  }

  /**
   * showError(field, errorId, message)
   * Highlights an invalid field and shows the error message below it.
   */
  function showError(field, errorId, message) {
    if (field) field.classList.add('error'); // Red border on field

    const errorElement = document.getElementById(errorId);
    if (errorElement) {
      errorElement.textContent = message;
      errorElement.style.display = 'block'; // Make message visible
    }
  }

  /**
   * clearErrors()
   * Removes all error highlights and messages from the form.
   */
  function clearErrors() {
    // Remove red borders from all fields
    const fields = contactForm.querySelectorAll('input, textarea, select');
    fields.forEach(function (field) {
      field.classList.remove('error');
    });

    // Hide all error messages
    const errorMessages = contactForm.querySelectorAll('.error-msg');
    errorMessages.forEach(function (msg) {
      msg.style.display = 'none';
      msg.textContent   = '';
    });

    // Also hide any previous success message
    const successMsg = document.getElementById('successMessage');
    if (successMsg) successMsg.classList.remove('show');
  }

  /**
   * showSuccessMessage()
   * Displays a success confirmation after valid form submission.
   */
  function showSuccessMessage() {
    const successMsg = document.getElementById('successMessage');
    if (successMsg) {
      successMsg.classList.add('show');
      // Scroll to the success message so the user can see it
      successMsg.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }


  // ============================================
  // 6. REAL-TIME FIELD VALIDATION
  // Clears the error on a field as soon as the user starts typing
  // ============================================
  if (contactForm) {
    const allFormFields = contactForm.querySelectorAll('input, textarea, select');

    allFormFields.forEach(function (field) {
      field.addEventListener('input', function () {
        field.classList.remove('error');

        // Hide the matching error message
        const errorId  = field.id + 'Error';
        const errorMsg = document.getElementById(errorId);
        if (errorMsg) {
          errorMsg.style.display = 'none';
        }
      });
    });
  }


  // ============================================
  // 7. SMOOTH SCROLL for anchor links (e.g. #section)
  // ============================================
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

}); // End DOMContentLoaded
