import { useState } from "react";
import { Row, Col, Card, Form, Button } from "react-bootstrap";
import CipherPageTemplate from "../../components/CipherPageTemplate";


const encrypt = (text, keyMap) => {
  const map = {};
  const alphabet = "abcdefghijklmnopqrstuvwxyz";
  keyMap = keyMap.toLowerCase();
  alphabet.split("").forEach((ch, i) => {
    map[ch] = keyMap[i];
  });
  return text
    .split("")
    .map((ch) => {
      const lower = ch.toLowerCase();
      if (/[a-z]/.test(lower)) {
        const cipherChar = map[lower];
        return ch === lower ? cipherChar : cipherChar.toUpperCase();
      }
      return ch;
    })
    .join("");
};

const decrypt = (text, keyMap) => {
  const map = {};
  const alphabet = "abcdefghijklmnopqrstuvwxyz";
  keyMap = keyMap.toLowerCase();
  alphabet.split("").forEach((ch, i) => {
    map[keyMap[i]] = ch;
  });
  return text
    .split("")
    .map((ch) => {
      const lower = ch.toLowerCase();
      if (/[a-z]/.test(lower)) {
        const plainChar = map[lower];
        return ch === lower ? plainChar : plainChar.toUpperCase();
      }
      return ch;
    })
    .join("");
};

export const MonoalphabeticCipherPage = () => {
  const [plaintext, setPlaintext] = useState("");
  const [ciphertext, setCiphertext] = useState("");
  const [keyMap, setKeyMap] = useState("phqgiumeaylnofdxjkrcvstzwb"); // default example key

  return (
    <CipherPageTemplate
      title="Monoalphabetic Cipher"
      lead="Substitute each letter with a fixed mapping. Keep the key unique (26-letter permutation)."
      explanation={
        <>
          <p>
            Enter a 26-letter permutation that represents the substitution
            alphabet. Example default key:{" "}
            <code>phqgiumeaylnofdxjkrcvstzwb</code>.
          </p>
          <p>
            Warning: monoalphabetic substitution is easily broken with frequency
            analysis in real use.
          </p>
        </>
      }
    >
      <Row className="mb-4">
        <Col md={6}>
          <Card className="shadow-sm h-100">
            <Card.Body>
              <Card.Title>Encrypt</Card.Title>
              <Form>
                <Form.Group className="mb-3">
                  <Form.Label>Key (26 letters)</Form.Label>
                  <Form.Control
                    value={keyMap}
                    onChange={(e) => setKeyMap(e.target.value)}
                  />
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label>Plaintext</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={4}
                    value={plaintext}
                    onChange={(e) => setPlaintext(e.target.value)}
                  />
                </Form.Group>
                <Button
                  onClick={() => setCiphertext(encrypt(plaintext, keyMap))}
                >
                  Encrypt
                </Button>
                {ciphertext && (
                  <div className="mt-3 p-3 bg-light border rounded">
                    <strong>Ciphertext:</strong>
                    <pre className="mb-0">{ciphertext}</pre>
                  </div>
                )}
              </Form>
            </Card.Body>
          </Card>
        </Col>

        <Col md={6}>
          <Card className="shadow-sm h-100">
            <Card.Body>
              <Card.Title>Decrypt</Card.Title>
              <Form>
                <Form.Group className="mb-3">
                  <Form.Label>Ciphertext</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={4}
                    value={ciphertext}
                    onChange={(e) => setCiphertext(e.target.value)}
                  />
                </Form.Group>
                <Button
                  variant="secondary"
                  onClick={() => setPlaintext(decrypt(ciphertext, keyMap))}
                >
                  Decrypt
                </Button>
                {plaintext && (
                  <div className="mt-3 p-3 bg-light border rounded">
                    <strong>Plaintext:</strong>
                    <pre className="mb-0">{plaintext}</pre>
                  </div>
                )}
              </Form>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </CipherPageTemplate>
  );
};
