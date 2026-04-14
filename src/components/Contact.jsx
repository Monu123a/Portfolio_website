export default function Contact() {
  return (
    <section className="contact section" id="contact">
      <div className="container">
        <h2 className="section-title fade-in">Contact Me</h2>
        <p className="section-subtitle fade-in fade-in-delay-1" style={{ fontSize: '2rem', fontWeight: 700, color: '#aaa', marginTop: '-8px' }}>
          Let's connect!
        </p>

        <form className="contact-form fade-in fade-in-delay-2" onSubmit={(e) => e.preventDefault()}>
          <div className="form-group">
            <label className="form-label">Name</label>
            <input type="text" className="form-input" placeholder="Harsh Ahlawat" />
          </div>
          <div className="form-group">

            <label className="form-label">Email</label>
            <input type="email" className="form-input" placeholder="abc@abc.com" />
          </div>
          <div className="form-group">
            <label className="form-label">Message</label>
            <textarea className="form-textarea" placeholder="Your message..."></textarea>
          </div>
          <button type="submit" className="form-submit">Submit</button>
        </form>
      </div>
    </section>
  );
}
