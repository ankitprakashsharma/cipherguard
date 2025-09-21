import React, { useState } from "react"; // React + hooks
import { Row, Col, Card, Form, Button, Alert } from "react-bootstrap"; // Bootstrap components
import CipherPageTemplate from "../../components/CipherPageTemplate"; // Your page template
import { str2ab, ab2str, buf2hex, hex2buf } from "../../utils/cryptoUtils"; // Crypto helpers

export const RSAPage = () => {
  const [plaintext, setPlaintext] = useState("Hello RSA-OAEP");
  const [publicKeyJwk, setPublicKeyJwk] = useState(null);
  const [privateKeyJwk, setPrivateKeyJwk] = useState(null);
  const [cipherHex, setCipherHex] = useState("");
  const [decrypted, setDecrypted] = useState("");

  const generate = async () => {
    const keyPair = await window.crypto.subtle.generateKey(
      {
        name: "RSA-OAEP",
        modulusLength: 2048,
        publicExponent: new Uint8Array([1, 0, 1]),
        hash: "SHA-256",
      },
      true,
      ["encrypt", "decrypt"]
    );
    const pubJwk = await window.crypto.subtle.exportKey(
      "jwk",
      keyPair.publicKey
    );
    const privJwk = await window.crypto.subtle.exportKey(
      "jwk",
      keyPair.privateKey
    );
    setPublicKeyJwk(pubJwk);
    setPrivateKeyJwk(privJwk);
  };

  const encrypt = async () => {
    const pubKey = await window.crypto.subtle.importKey(
      "jwk",
      publicKeyJwk,
      { name: "RSA-OAEP", hash: "SHA-256" },
      false,
      ["encrypt"]
    );
    const ct = await window.crypto.subtle.encrypt(
      { name: "RSA-OAEP" },
      pubKey,
      str2ab(plaintext)
    );
    setCipherHex(buf2hex(ct));
  };

  const decrypt = async () => {
    try {
      const privKey = await window.crypto.subtle.importKey(
        "jwk",
        privateKeyJwk,
        { name: "RSA-OAEP", hash: "SHA-256" },
        false,
        ["decrypt"]
      );
      const pt = await window.crypto.subtle.decrypt(
        { name: "RSA-OAEP" },
        privKey,
        hex2buf(cipherHex)
      );
      setDecrypted(ab2str(pt));
    } catch (e) {
      setDecrypted("Decryption failed: " + (e.message || e));
    }
  };

  return (
    <CipherPageTemplate
      title="RSA (RSA-OAEP Demo)"
      lead="Public-key demo: generate keypair, encrypt with public key, decrypt with private key (Web Crypto)."
      explanation={
        <p>
          RSA-OAEP is suitable for small payload encryption; in practice hybrid
          encryption (random symmetric key + RSA wrap) is used for larger data.
        </p>
      }
    >
      <Row>
        <Col md={12} className="mb-4">
          <Card className="shadow-sm">
            <Card.Body>
              <Form>
                <Button onClick={generate}>Generate Keypair (2048-bit)</Button>
                <div className="mt-3">
                  {publicKeyJwk ? (
                    <div>
                      <strong>Public JWK:</strong>
                      <pre style={{ maxHeight: 200, overflow: "auto" }}>
                        {JSON.stringify(publicKeyJwk, null, 2)}
                      </pre>
                    </div>
                  ) : (
                    <small className="text-muted">No keypair yet.</small>
                  )}
                </div>
                <Form.Group className="mb-3 mt-3">
                  <Form.Label>Plaintext</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={2}
                    value={plaintext}
                    onChange={(e) => setPlaintext(e.target.value)}
                  />
                </Form.Group>
                <Button onClick={encrypt} disabled={!publicKeyJwk}>
                  Encrypt
                </Button>
                <Button
                  variant="secondary"
                  className="ms-2"
                  onClick={decrypt}
                  disabled={!privateKeyJwk || !cipherHex}
                >
                  Decrypt
                </Button>

                {cipherHex && (
                  <div className="mt-3">
                    <strong>Cipher hex:</strong>
                    <pre style={{ wordBreak: "break-all" }}>{cipherHex}</pre>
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
                    {decrypted}
                  </Alert>
                )}
              </Form>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </CipherPageTemplate>
  );
};
