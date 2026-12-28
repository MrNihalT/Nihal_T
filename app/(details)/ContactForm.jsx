"use client";

export default function ContactForm({ email }) {
  function compose(e) {
    e.preventDefault();
    const fields = new FormData(e.currentTarget);
    const name = fields.get("name");
    const signature = [name, fields.get("email"), fields.get("phone")].filter(Boolean).join("\n");
    const subject = encodeURIComponent("Portfolio enquiry from " + name);
    const body = encodeURIComponent(fields.get("message") + "\n\n" + signature);
    window.location.href = "mailto:" + email + "?subject=" + subject + "&body=" + body;
  }
  return (
    <form
      id="contact-form"
      className="contact-form"
      onSubmit={compose}
      action={"mailto:" + email}
      method="post"
      encType="text/plain"
    >
      <div className="form-grid">
        <label className="form-field">
          <span className="form-label">Your Name *</span>
          <input
            className="form-input"
            name="name"
            required
            autoComplete="name"
            placeholder="Your name"
          />
        </label>
        <label className="form-field">
          <span className="form-label">Email Address *</span>
          <input
            className="form-input"
            name="email"
            required
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
          />
        </label>
      </div>
      <label className="form-field">
        <span className="form-label">Phone Number</span>
        <input
          className="form-input"
          name="phone"
          type="tel"
          autoComplete="tel"
          placeholder="Optional"
        />
      </label>
      <label className="form-field">
        <span className="form-label">Message *</span>
        <textarea
          className="form-textarea"
          name="message"
          required
          rows={6}
          placeholder="Tell me about your project, role or question."
        />
      </label>
      <div className="form-actions">
        <button className="link-btn primary form-submit" type="submit">
          <i className="bi bi-send" /> Open email draft
        </button>
      </div>
      <p className="form-note">
        Review and send the message in your email app. You can also write to{" "}
        <a href={"mailto:" + email}>{email}</a>.
      </p>
    </form>
  );
}
