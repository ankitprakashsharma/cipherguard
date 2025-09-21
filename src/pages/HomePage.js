import { Card, Button } from "react-bootstrap";
import { Link } from "react-router-dom";

const HomePage = () => {
  return (
    <div className="text-center my-5">
      <h2 className="display-4 mb-4">Welcome to CipherGuard!</h2>
      <p className="lead mb-5">
        Explore the fascinating world of network security and cryptography
        through interactive tools, detailed explanations, and code
        implementations.
      </p>
      <div className="row justify-content-center">
        <div className="col-md-6 col-lg-4 mb-4">
          <Card className="shadow-sm h-100">
            <Card.Body>
              <Card.Title>Classical Ciphers</Card.Title>
              <Card.Text>
                Dive into the history of encryption with Caesar, Monoalphabetic,
                and Transposition ciphers.
              </Card.Text>
              <Button as={Link} to="/classical/caesar" variant="primary">
                Learn More
              </Button>
            </Card.Body>
          </Card>
        </div>
        <div className="col-md-6 col-lg-4 mb-4">
          <Card className="shadow-sm h-100">
            <Card.Body>
              <Card.Title>Modern Encryption</Card.Title>
              <Card.Text>
                Understand the power behind AES, DES, RSA, and ECC that secure
                our digital world.
              </Card.Text>
              <Button as={Link} to="/symmetric/aes" variant="primary">
                Explore Modern Crypto
              </Button>
            </Card.Body>
          </Card>
        </div>
        <div className="col-md-6 col-lg-4 mb-4">
          <Card className="shadow-sm h-100">
            <Card.Body>
              <Card.Title>Key Concepts</Card.Title>
              <Card.Text>
                Grasp essential concepts like Digital Signatures, Hash
                Functions, and Key Exchange Protocols.
              </Card.Text>
              <Button
                as={Link}
                to="/others/digital-signatures"
                variant="primary"
              >
                Discover Concepts
              </Button>
            </Card.Body>
          </Card>
        </div>
      </div>
      <div className="my-5">
        <h3>What you'll find here:</h3>
        <ul
          className="list-unstyled text-start mx-auto"
          style={{ maxWidth: "600px" }}
        >
          <li>
            <i className="bi bi-check-circle-fill text-success me-2"></i>
            In-depth explanations of cryptographic algorithms.
          </li>
          <li>
            <i className="bi bi-check-circle-fill text-success me-2"></i>
            Interactive tools for encryption and decryption.
          </li>
          <li>
            <i className="bi bi-check-circle-fill text-success me-2"></i>Code
            implementations in multiple programming languages.
          </li>
          <li>
            <i className="bi bi-check-circle-fill text-success me-2"></i>
            Mobile-responsive design for learning on the go.
          </li>
        </ul>
      </div>
    </div>
  );
};

export default HomePage;
