export default function Footer() {
  return (
    <footer className="border-top mt-auto py-4 bg-light">
      <div className="container d-flex flex-column flex-md-row align-items-center justify-content-between">
        <p className="mb-2 mb-md-0 small text-muted">
          &copy; 2025 BlogSpace. All rights reserved.
        </p>
        <div className="d-flex gap-3 fs-5">
          <a href="#" className="link-dark"><i className="bi bi-twitter"></i></a>
          <a href="#" className="link-dark"><i className="bi bi-github"></i></a>
          <a href="#" className="link-dark"><i className="bi bi-linkedin"></i></a>
        </div>
      </div>
    </footer>
  );
}
