import { useState } from "react"; // React + hooks
import { Row, Col, Card, Form, Button, Alert } from "react-bootstrap"; // Bootstrap components
import CipherPageTemplate from "../../components/CipherPageTemplate"; // Your page template
import { str2ab, buf2hex, hex2buf } from "../../utils/cryptoUtils"; // Crypto helpers

export const DigitalSignaturesPage = () => {
  const [message, setMessage] = useState("Sign this message");
  const [sigHex, setSigHex] = useState("");
  const [pubJwk, setPubJwk] = useState(null);
  const [privJwk, setPrivJwk] = useState(null);
  const [verifyResult, setVerifyResult] = useState("");

  const gen = async () => {
    const kp = await window.crypto.subtle.generateKey(
      {
        name: "RSA-PSS",
        modulusLength: 2048,
        publicExponent: new Uint8Array([1, 0, 1]),
        hash: "SHA-256",
      },
      true,
      ["sign", "verify"]
    );
    const pub = await window.crypto.subtle.exportKey("jwk", kp.publicKey);
    const priv = await window.crypto.subtle.exportKey("jwk", kp.privateKey);
    setPubJwk(pub);
    setPrivJwk(priv);
  };

  const sign = async () => {
    const priv = await window.crypto.subtle.importKey(
      "jwk",
      privJwk,
      { name: "RSA-PSS", hash: "SHA-256" },
      false,
      ["sign"]
    );
    const signature = await window.crypto.subtle.sign(
      { name: "RSA-PSS", saltLength: 32 },
      priv,
      str2ab(message)
    );
    setSigHex(buf2hex(signature));
  };

  const verify = async () => {
    const pub = await window.crypto.subtle.importKey(
      "jwk",
      pubJwk,
      { name: "RSA-PSS", hash: "SHA-256" },
      false,
      ["verify"]
    );
    const ok = await window.crypto.subtle.verify(
      { name: "RSA-PSS", saltLength: 32 },
      pub,
      hex2buf(sigHex),
      str2ab(message)
    );
    setVerifyResult(ok ? "Signature valid" : "Signature invalid");
  };

  return (
    <CipherPageTemplate
      title="Digital Signatures (RSA-PSS)"
      lead="Sign a message and verify the signature using RSA-PSS (Web Crypto)."
      explanation={
        <p>
          Digital signatures provide non-repudiation and integrity. This is a
          browser demo — production code requires careful key management and
          typically separate signing services.
        </p>
      }
    >
      <Row>
        <Col md={12}>
          <Card className="shadow-sm">
            <Card.Body>
              <Button onClick={gen}>Generate RSA-PSS Keypair</Button>
              <Form className="mt-3">
                <Form.Group className="mb-3">
                  <Form.Label>Message</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                  />
                </Form.Group>
                <Button onClick={sign} disabled={!privJwk}>
                  Sign
                </Button>
                <Button
                  variant="secondary"
                  className="ms-2"
                  onClick={verify}
                  disabled={!pubJwk || !sigHex}
                >
                  Verify
                </Button>
              </Form>
              {sigHex && (
                <div className="mt-3">
                  <strong>Signature (hex):</strong>
                  <pre style={{ wordBreak: "break-all" }}>{sigHex}</pre>
                </div>
              )}
              {verifyResult && (
                <Alert
                  className="mt-3"
                  variant={
                    verifyResult.includes("invalid") ? "danger" : "success"
                  }
                >
                  {verifyResult}
                </Alert>
              )}
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </CipherPageTemplate>
  );
};
