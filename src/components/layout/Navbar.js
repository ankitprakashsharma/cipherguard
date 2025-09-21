import React from "react";
import { Link, NavLink } from "react-router-dom";
import { Navbar, Nav, NavDropdown, Container } from "react-bootstrap";

const AppNavbar = () => {
  return (
    <Navbar bg="light" expand="lg" className="shadow-sm">
      <Container>
        <Navbar.Brand as={Link} to="/">
          CipherGuard
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <NavLink as={Link} to="/" className="nav-link">
              Home
            </NavLink>

            <NavDropdown
              title="Classical Ciphers"
              id="classical-ciphers-nav-dropdown"
            >
              <NavDropdown.Item as={Link} to="/classical/caesar">
                Caesar Cipher
              </NavDropdown.Item>
              <NavDropdown.Item as={Link} to="/classical/monoalphabetic">
                Monoalphabetic Cipher
              </NavDropdown.Item>
              <NavDropdown.Item as={Link} to="/classical/transposition">
                Transposition Cipher
              </NavDropdown.Item>
            </NavDropdown>

            <NavDropdown
              title="Symmetric Encryption"
              id="symmetric-encryption-nav-dropdown"
            >
              <NavDropdown.Item as={Link} to="/symmetric/des">
                DES
              </NavDropdown.Item>
              <NavDropdown.Item as={Link} to="/symmetric/aes">
                AES
              </NavDropdown.Item>
            </NavDropdown>

            <NavDropdown
              title="Public Key Crypto"
              id="public-key-crypto-nav-dropdown"
            >
              <NavDropdown.Item as={Link} to="/publickey/rsa">
                RSA
              </NavDropdown.Item>
              <NavDropdown.Item as={Link} to="/publickey/ecc">
                ECC
              </NavDropdown.Item>
            </NavDropdown>

            <NavDropdown
              title="Other Concepts"
              id="other-concepts-nav-dropdown"
            >
              <NavDropdown.Item as={Link} to="/others/digital-signatures">
                Digital Signatures
              </NavDropdown.Item>
              <NavDropdown.Item as={Link} to="/keyexchange/diffie-hellman">
                Diffie-Hellman
              </NavDropdown.Item>
            </NavDropdown>

            <NavDropdown
              title="Hash Functions"
              id="hash-functions-nav-dropdown"
            >
              <NavDropdown.Item as={Link} to="/hash/md5">
                MD5
              </NavDropdown.Item>
              <NavDropdown.Item as={Link} to="/hash/sha2">
                SHA-2
              </NavDropdown.Item>
              <NavDropdown.Item as={Link} to="/hash/sha3">
                SHA-3
              </NavDropdown.Item>
            </NavDropdown>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default AppNavbar;
