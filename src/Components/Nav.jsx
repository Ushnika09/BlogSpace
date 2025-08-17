export default function Nav() {
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-lg justify-content-center align-items-center d-flex">
      <div className="container pb-2">
        <a className="navbar-brand text-primary fs-2 fw-bold" href="#hero">BlogSpace</a>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto gap-5">
            <li className="nav-item">
              <a className="nav-link fs-5" href="#hero">Home</a>
            </li>
            <li className="nav-item">
              <a className="nav-link fs-5" href="#posts">Posts</a>
            </li>
            <li className="nav-item">
              <a className="nav-link fs-5" href="#about">Contact</a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
