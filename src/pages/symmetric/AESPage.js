import React, { useState } from "react";
import { Row, Col, Card, Form, Button, Alert } from "react-bootstrap";
import CipherPageTemplate from "../../components/CipherPageTemplate";
import { str2ab, ab2str, buf2hex, hex2buf } from "../../utils/cryptoUtils";

async function deriveKey(password, salt) {
  const baseKey = await window.crypto.subtle.importKey(
    "raw",
    str2ab(password),
    "PBKDF2",
    false,
    ["deriveKey"]
  );

  return window.crypto.subtle.deriveKey(
    {
      name: "PBKDF2",
      salt,
      iterations: 100000,
      hash: "SHA-256",
    },
    baseKey,
    { name: "AES-GCM", length: 256 },
    false,
    ["encrypt", "decrypt"]
  );
}

export const AESPage = () => {
  const [password, setPassword] = useState("");
  const [plaintext, setPlaintext] = useState("");
  const [cipherHex, setCipherHex] = useState("");
  const [decrypted, setDecrypted] = useState("");

  const encrypt = async () => {
    const salt = window.crypto.getRandomValues(new Uint8Array(16));
    const iv = window.crypto.getRandomValues(new Uint8Array(12));
    const key = await deriveKey(password, salt);

    const ct = await window.crypto.subtle.encrypt(
      { name: "AES-GCM", iv },
      key,
      str2ab(plaintext)
    );

    const payload = buf2hex(salt) + ":" + buf2hex(iv) + ":" + buf2hex(ct);
    setCipherHex(payload);
    setDecrypted("");
  };

  const decrypt = async () => {
    try {
      const [saltHex, ivHex, ctHex] = cipherHex.split(":");
      const salt = hex2buf(saltHex);
      const iv = new Uint8Array(hex2buf(ivHex));
      const ct = hex2buf(ctHex);
      const key = await deriveKey(password, salt);
      const ptBuf = await window.crypto.subtle.decrypt(
        { name: "AES-GCM", iv },
        key,
        ct
      );
      setDecrypted(ab2str(ptBuf));
    } catch (e) {
      setDecrypted("Decryption failed: " + (e.message || e));
    }
  };

  return (
    <CipherPageTemplate
      title="AES (AES-GCM Demo)"
      lead="Modern symmetric encryption using AES-GCM (Web Crypto API demo)."
      explanation={
        <p>
          This demo shows how to derive a key from a password with PBKDF2 and
          use AES-GCM to encrypt and decrypt. In production, use randomly
          generated strong keys and proper storage/transport.
        </p>
      }
    >
      <Row>
        <Col md={12} className="mb-4">
          <Card className="shadow-sm">
            <Card.Body>
              <Form>
                <Form.Group className="mb-3">
                  <Form.Label>Password (used to derive key)</Form.Label>
                  <Form.Control
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label>Plaintext</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={3}
                    value={plaintext}
                    onChange={(e) => setPlaintext(e.target.value)}
                  />
                </Form.Group>
                <Button onClick={encrypt}>Encrypt</Button>
                <Button variant="secondary" className="ms-2" onClick={decrypt}>
                  Decrypt
                </Button>
              </Form>

              {cipherHex && (
                <div className="mt-3">
                  <strong>Cipher (salt:iv:cipherHex):</strong>
                  <pre className="mb-0" style={{ wordBreak: "break-all" }}>
                    {cipherHex}
                  </pre>
                </div>
              )}

              {decrypted && (
                <Alert
                  className="mt-3"
                  variant={
                    decrypted.startsWith("Decryption failed")
                      ? "danger"
                      : "success"
                  }
                >
                  <strong>Decrypted:</strong>
                  <div>{decrypted}</div>
                </Alert>
              )}
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </CipherPageTemplate>
  );
};
