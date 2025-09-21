import { useState } from "react"; // React + hooks
import { Row, Col, Card, Button } from "react-bootstrap"; // Bootstrap components
import CipherPageTemplate from "../../components/CipherPageTemplate"; // Your page template
import { buf2hex } from "../../utils/cryptoUtils"; // Crypto helpers

export const ECCPage = () => {
  const [keyPairA, setKeyPairA] = useState(null);
  const [keyPairB, setKeyPairB] = useState(null);
  const [sharedHexA, setSharedHexA] = useState("");
  const [sharedHexB, setSharedHexB] = useState("");

  const gen = async () => {
    const a = await window.crypto.subtle.generateKey(
      { name: "ECDH", namedCurve: "P-256" },
      true,
      ["deriveKey", "deriveBits"]
    );
    const b = await window.crypto.subtle.generateKey(
      { name: "ECDH", namedCurve: "P-256" },
      true,
      ["deriveKey", "deriveBits"]
    );
    setKeyPairA(a);
    setKeyPairB(b);
  };

  const derive = async () => {
    const pubB = await window.crypto.subtle.exportKey(
      "raw",
      keyPairB.publicKey
    );
    const pubA = await window.crypto.subtle.exportKey(
      "raw",
      keyPairA.publicKey
    );
    const privA = keyPairA.privateKey;
    const privB = keyPairB.privateKey;
    const sharedA = await window.crypto.subtle.deriveBits(
      {
        name: "ECDH",
        public: await window.crypto.subtle.importKey(
          "raw",
          pubB,
          { name: "ECDH", namedCurve: "P-256" },
          true,
          []
        ),
      },
      privA,
      256
    );
    const sharedB = await window.crypto.subtle.deriveBits(
      {
        name: "ECDH",
        public: await window.crypto.subtle.importKey(
          "raw",
          pubA,
          { name: "ECDH", namedCurve: "P-256" },
          true,
          []
        ),
      },
      privB,
      256
    );
    setSharedHexA(buf2hex(sharedA));
    setSharedHexB(buf2hex(sharedB));
  };

  return (
    <CipherPageTemplate
      title="ECC (ECDH Demo)"
      lead="Elliptic Curve Diffie-Hellman key agreement using P-256 (Web Crypto)."
      explanation={
        <p>
          Generates two parties' keypairs and demonstrates deriving the same
          shared secret on both sides.
        </p>
      }
    >
      <Row>
        <Col md={12}>
          <Card className="shadow-sm">
            <Card.Body>
              <Button onClick={gen}>Generate Keypairs for A and B</Button>
              <Button
                variant="secondary"
                className="ms-2"
                onClick={derive}
                disabled={!keyPairA || !keyPairB}
              >
                Derive Shared Secret
              </Button>
              <div className="mt-3">
                <strong>Shared secret A:</strong>
                <pre style={{ wordBreak: "break-all" }}>{sharedHexA}</pre>
                <strong>Shared secret B:</strong>
                <pre style={{ wordBreak: "break-all" }}>{sharedHexB}</pre>
              </div>
              <small className="text-muted">
                If both hex values match, key agreement succeeded.
              </small>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </CipherPageTemplate>
  );
};
