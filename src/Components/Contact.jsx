export default function Contact() {
  return (
    <section id="contact" className="container pb-5">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <h2 className="h3 fw-bold mb-3 text-center">Contact Us</h2>
          <p className="text-muted text-center mb-4">
            Have feedback or questions? Drop us a message!
          </p>
          <form className="p-4 border rounded-3 shadow-sm bg-light">
            <div className="mb-3">
              <label htmlFor="name" className="form-label">Name</label>
              <input type="text" className="form-control" id="name" placeholder="Your name" />
            </div>
            <div className="mb-3">
              <label htmlFor="email" className="form-label">Email</label>
              <input type="email" className="form-control" id="email" placeholder="your@email.com" />
            </div>
            <div className="mb-3">
              <label htmlFor="message" className="form-label">Message</label>
              <textarea className="form-control" id="message" rows="4" placeholder="Write your message..."></textarea>
            </div>
            <button type="submit" className="btn btn-primary">Send Message</button>
          </form>
        </div>
      </div>
    </section>
  );
}
