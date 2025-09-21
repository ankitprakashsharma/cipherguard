import { useState, useEffect } from "react"; // React + hooks
import { Row, Col, Card, Form, Button } from "react-bootstrap"; // Bootstrap components
import CipherPageTemplate from "../../components/CipherPageTemplate"; // Your page template
import { str2ab, buf2hex } from "../../utils/cryptoUtils"; // Crypto helpers

export const SHA2Page = () => {
  const [text, setText] = useState("hello");
  const [hashHex, setHashHex] = useState("");

  const compute = async () => {
    const buf = await window.crypto.subtle.digest("SHA-256", str2ab(text));
    setHashHex(buf2hex(buf));
  };

  useEffect(() => {
    compute();
  }, []);

  return (
    <CipherPageTemplate
      title="SHA-2 (SHA-256)"
      lead="Secure hash from the SHA-2 family — use SHA-256 or SHA-512 for most needs."
      explanation={
        <p>This demo computes a SHA-256 digest using SubtleCrypto.</p>
      }
    >
      <Row>
        <Col md={12}>
          <Card className="shadow-sm">
            <Card.Body>
              <Form>
                <Form.Group className="mb-3">
                  <Form.Label>Input</Form.Label>
                  <Form.Control
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                  />
                </Form.Group>
                <Button onClick={compute}>Compute SHA-256</Button>
              </Form>
              {hashHex && (
                <div className="mt-3">
                  <strong>SHA-256:</strong>
                  <pre style={{ wordBreak: "break-all" }}>{hashHex}</pre>
                </div>
              )}
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </CipherPageTemplate>
  );
};
