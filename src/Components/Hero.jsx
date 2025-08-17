export default function Hero() {
  return (
    <section className="container my-4">
      <div className="p-5 mb-4 bg-light rounded-3 shadow-sm">
        <div className="container py-5">
          <h1 className="display-5 fw-bold text-primary">Welcome to BlogSpace</h1>
          <p className="col-lg-8 fs-5">
            A modern blog layout built with React + Bootstrap 5. 
            Explore posts, share your thoughts, and connect with others.
          </p>
          <a className="btn btn-primary btn-lg" href="#posts">Read Latest</a>
        </div>
      </div>
    </section>
  );
}
