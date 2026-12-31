/**
 * HUBLI SHAMIYANA SUPPLIERS - Contact & Enquiry Engine
 * Form validation, dynamic phone binding, instant REST API submission
 */

document.addEventListener('DOMContentLoaded', () => {
  const enquiryForm = document.getElementById('enquiry-form');
  const alertBox = document.getElementById('form-alert');

  if (enquiryForm) {
    enquiryForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      if (alertBox) {
        alertBox.className = 'form-status-alert';
        alertBox.style.display = 'none';
        alertBox.textContent = '';
      }

      const submitBtn = enquiryForm.querySelector('button[type="submit"]');
      const originalText = submitBtn ? submitBtn.textContent : 'Submit';
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Submitting Enquiry...';
      }

      // Collect data
      const formData = {
        name: enquiryForm.name.value.trim(),
        email: enquiryForm.email ? enquiryForm.email.value.trim() : '',
        phone: enquiryForm.phone.value.trim(),
        eventType: enquiryForm.eventType ? enquiryForm.eventType.value : (enquiryForm.event_type ? enquiryForm.event_type.value : 'Wedding'),
        eventDate: enquiryForm.eventDate ? enquiryForm.eventDate.value : '',
        eventLocation: enquiryForm.eventLocation ? enquiryForm.eventLocation.value.trim() : '',
        guests: enquiryForm.guests ? enquiryForm.guests.value.trim() : '',
        message: enquiryForm.message.value.trim()
      };

      // Validation
      if (!formData.name || !formData.phone || !formData.message) {
        showAlert('Please fill out all required fields: Name, Phone Number, and Requirements.', 'error');
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = originalText;
        }
        return;
      }

      // Indian mobile phone validation (at least 10 digits)
      const digitsOnly = formData.phone.replace(/\D/g, '');
      if (digitsOnly.length < 10) {
        showAlert('Please enter a valid 10-digit mobile number.', 'error');
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = originalText;
        }
        return;
      }

      try {
        const result = await HSS_API.submitEnquiry(formData);
        if (result.success) {
          showAlert(result.message || 'Thank you! Your enquiry has been received. Our team will contact you shortly.', 'success');
          enquiryForm.reset();
        } else {
          showAlert(result.error || 'Failed to submit enquiry. Please try again or call us directly.', 'error');
        }
      } catch (err) {
        showAlert('An unexpected error occurred. Please contact us directly at +91 98452 50550.', 'error');
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = originalText;
        }
      }
    });
  }

  function showAlert(msg, type) {
    if (!alertBox) {
      alert(msg);
      return;
    }
    alertBox.textContent = msg;
    alertBox.className = `form-status-alert ${type}`;
    alertBox.style.display = 'block';
    alertBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
});
