import { Link } from "react-router-dom";

const Header = () => {
  return (
    <header className="bg-dark text-white py-3">
      <div className="container">
        <h1 className="mb-0 text-center">
          <Link to="/" className="text-white text-decoration-none">
            CipherGuard: Protecting Information, Past to Present
          </Link>
        </h1>
      </div>
    </header>
  );
};

export default Header;
