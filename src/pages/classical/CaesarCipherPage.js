import React, { useState } from "react";
import { Row, Col, Card, Form, Button, Tabs, Tab } from "react-bootstrap";
import CipherPageTemplate from "../../components/CipherPageTemplate";
import CodeBlock from "../../components/CodeBlock";

// Caesar Cipher logic
const caesarEncrypt = (text, shift) => {
  return text
    .split("")
    .map((char) => {
      if (char.match(/[a-z]/i)) {
        const code = char.charCodeAt(0);
        const offset = code >= 65 && code <= 90 ? 65 : 97;
        return String.fromCharCode(((code - offset + shift) % 26) + offset);
      }
      return char;
    })
    .join("");
};

const caesarDecrypt = (text, shift) => caesarEncrypt(text, 26 - (shift % 26));

const CaesarCipherPage = () => {
  const [plaintext, setPlaintext] = useState("");
  const [ciphertext, setCiphertext] = useState("");
  const [key, setKey] = useState(3);
  const [encryptedResult, setEncryptedResult] = useState("");
  const [decryptedResult, setDecryptedResult] = useState("");

  const handleEncrypt = () => setEncryptedResult(caesarEncrypt(plaintext, key));
  const handleDecrypt = () =>
    setDecryptedResult(caesarDecrypt(ciphertext, key));

  const explanation = (
    <>
      <p>
        The Caesar cipher is a substitution cipher where each letter in the
        plaintext is shifted a fixed number of positions down the alphabet.
      </p>
      <p>Example: A shift of 3 transforms D → A, E → B, etc.</p>
      <ul>
        <li>Choose a shift value (1–25) as the key.</li>
        <li>Shift each letter by the key.</li>
        <li>The alphabet wraps around past 'Z' or 'z'.</li>
      </ul>
      <p>Note: Easily broken; not secure for real communication.</p>
    </>
  );

  const codeExamples = {
    javascript: `
function caesarEncrypt(text, shift) {
  return text.split('').map(char => {
    if (char.match(/[a-z]/i)) {
      const code = char.charCodeAt(0);
      const offset = code >= 65 && code <= 90 ? 65 : 97;
      return String.fromCharCode(((code - offset + shift) % 26) + offset);
    }
    return char;
  }).join('');
}

function caesarDecrypt(text, shift) {
  return caesarEncrypt(text, 26 - (shift % 26));
}

console.log(caesarEncrypt("HELLO", 3)); // KHOOR
console.log(caesarDecrypt("KHOOR", 3)); // HELLO
    `,
    python: `
def caesar_encrypt(text, shift):
    result = ""
    for char in text:
        if char.isalpha():
            start = ord('A') if char.isupper() else ord('a')
            result += chr((ord(char) - start + shift) % 26 + start)
        else:
            result += char
    return result

def caesar_decrypt(text, shift):
    return caesar_encrypt(text, -shift)

print(caesar_encrypt("HELLO", 3)) # KHOOR
print(caesar_decrypt("KHOOR", 3)) # HELLO
    `,
  };

  return (
    <CipherPageTemplate
      title="Caesar Cipher"
      lead="The simplest form of substitution cipher, shifting letters by a fixed number."
      explanation={explanation}
    >
      <Row className="mb-4">
        <Col md={6} className="mb-4">
          <Card className="shadow-sm h-100">
            <Card.Body>
              <Card.Title>Encrypt Text</Card.Title>
              <Form>
                <Form.Group className="mb-3">
                  <Form.Label>Plaintext</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={3}
                    value={plaintext}
                    onChange={(e) => setPlaintext(e.target.value)}
                    placeholder="Enter text to encrypt"
                  />
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label>Shift Key (1–25)</Form.Label>
                  <Form.Control
                    type="number"
                    min="1"
                    max="25"
                    value={key}
                    onChange={(e) => setKey(parseInt(e.target.value, 10) || 0)}
                  />
                </Form.Group>
                <Button variant="primary" onClick={handleEncrypt}>
                  Encrypt
                </Button>
                {encryptedResult && (
                  <div className="mt-3 p-3 bg-light border rounded">
                    <strong>Ciphertext:</strong>
                    <pre className="mb-0">{encryptedResult}</pre>
                  </div>
                )}
              </Form>
            </Card.Body>
          </Card>
        </Col>

        <Col md={6} className="mb-4">
          <Card className="shadow-sm h-100">
            <Card.Body>
              <Card.Title>Decrypt Text</Card.Title>
              <Form>
                <Form.Group className="mb-3">
                  <Form.Label>Ciphertext</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={3}
                    value={ciphertext}
                    onChange={(e) => setCiphertext(e.target.value)}
                    placeholder="Enter text to decrypt"
                  />
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label>Shift Key (1–25)</Form.Label>
                  <Form.Control
                    type="number"
                    min="1"
                    max="25"
                    value={key}
                    onChange={(e) => setKey(parseInt(e.target.value, 10) || 0)}
                  />
                </Form.Group>
                <Button variant="secondary" onClick={handleDecrypt}>
                  Decrypt
                </Button>
                {decryptedResult && (
                  <div className="mt-3 p-3 bg-light border rounded">
                    <strong>Plaintext:</strong>
                    <pre className="mb-0">{decryptedResult}</pre>
                  </div>
                )}
              </Form>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Row className="mb-5">
        <Col md={12}>
          <Card className="shadow-sm">
            <Card.Body>
              <Card.Title>Implementation Code</Card.Title>
              <Tabs
                defaultActiveKey="javascript"
                id="code-tabs"
                className="mb-3"
              >
                <Tab eventKey="javascript" title="JavaScript">
                  <CodeBlock
                    language="javascript"
                    code={codeExamples.javascript}
                  />
                </Tab>
                <Tab eventKey="python" title="Python">
                  <CodeBlock language="python" code={codeExamples.python} />
                </Tab>
              </Tabs>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </CipherPageTemplate>
  );
};

export default CaesarCipherPage;
