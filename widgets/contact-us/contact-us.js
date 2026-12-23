export default function decorate(widget) {
  widget.innerHTML = `
    <div class="atsops-contact">
      <div class="contact-intro">
        <span class="contact-eyebrow">CONNECT WITH ATSOPS</span>
        <h2>Let's Build Better Digital Experiences Together</h2>
        <p>
          Need architecture guidance, technical consultation,
          or platform support? Reach out to ATSOPS.
        </p>
      </div>

      <form id="atsops-contact-form">
        <div class="form-grid">
          <div class="form-field">
            <label for="contact-name">Full Name *</label>
            <input
              type="text"
              id="contact-name"
              name="name"
              required
            >
          </div>

          <div class="form-field">
            <label for="contact-email">Email Address *</label>
            <input
              type="email"
              id="contact-email"
              name="email"
              required
            >
          </div>

          <div class="form-field">
            <label for="request-type">Request Type *</label>
            <select id="request-type" name="requestType" required>
              <option value="">Select request type</option>
              <option>Architecture Consultation</option>
              <option>Technical Solution</option>
              <option>Platform Support</option>
              <option>Performance Optimization</option>
              <option>Automation Request</option>
              <option>General Inquiry</option>
            </select>
          </div>

          <div class="form-field">
            <label for="contact-priority">Priority</label>
            <select id="contact-priority" name="priority">
              <option>Low</option>
              <option selected>Medium</option>
              <option>High</option>
            </select>
          </div>

          <div class="form-field full-width">
            <label for="contact-subject">Subject *</label>
            <input
              type="text"
              id="contact-subject"
              name="subject"
              required
            >
          </div>

          <div class="form-field full-width">
            <label for="contact-description">Description *</label>
            <textarea
              id="contact-description"
              name="description"
              rows="6"
              required
            ></textarea>
          </div>
        </div>

        <button type="submit" class="contact-submit">
          Send Request
        </button>

        <p class="form-message" role="status" aria-live="polite"></p>
      </form>
    </div>
  `;

  const form = widget.querySelector('#atsops-contact-form');
  const message = widget.querySelector('.form-message');

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    message.textContent =
      'The form is ready. Submission integration is not configured yet.';
  });
}