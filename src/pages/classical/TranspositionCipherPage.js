import React, { useState } from "react";
import { Row, Col, Card, Form, Button } from "react-bootstrap";
import CipherPageTemplate from "../../components/CipherPageTemplate";

// --- Columnar Transposition Cipher ---
const encrypt = (text, keyStr) => {
  const keyOrder = keyStr.split("").map(Number);
  const n = keyOrder.length;
  const rows = Math.ceil(text.length / n);
  const matrix = Array.from({ length: rows }, (_, r) =>
    text
      .slice(r * n, r * n + n)
      .padEnd(n, "x")
      .split("")
  );

  // reorder columns according to key
  return Array.from({ length: rows }, (_, r) =>
    keyOrder.map((_, c) => matrix[r][keyOrder.indexOf(c + 1)]).join("")
  ).join("");
};

const decrypt = (text, keyStr) => {
  const keyOrder = keyStr.split("").map(Number);
  const n = keyOrder.length;
  const rows = Math.ceil(text.length / n);
  const order = keyOrder.map((k, i) => ({ k, i })).sort((a, b) => a.k - b.k);

  const matrix = Array.from({ length: rows }, () => Array(n).fill(""));
  let idx = 0;
  for (const col of order) {
    for (let r = 0; r < rows; r++) matrix[r][col.i] = text[idx++] || "x";
  }
  return matrix
    .map((r) => r.join(""))
    .join("")
    .replace(/x+$/, "");
};

export const TranspositionCipherPage = () => {
  const [plaintext, setPlaintext] = useState("");
  const [ciphertext, setCiphertext] = useState("");
  const [key, setKey] = useState("");

  return (
    <CipherPageTemplate
      title="Transposition Cipher (Columnar)"
      lead="Rearrange the characters by columns using a numeric key that indicates column order."
      explanation={
        <p>
          Enter an ordering key like <code>4312</code> where numbers are 1..n in
          some permutation. This page demonstrates a simple columnar
          transposition.
        </p>
      }
    >
      <Row>
        <Col md={6} className="mb-4">
          <Card className="shadow-sm h-100">
            <Card.Body>
              <Card.Title>Encrypt</Card.Title>
              <Form>
                <Form.Group className="mb-3">
                  <Form.Label>Key (e.g. 4312)</Form.Label>
                  <Form.Control
                    value={key}
                    onChange={(e) => setKey(e.target.value)}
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
                  onClick={() =>
                    setCiphertext(encrypt(plaintext.replace(/\s+/g, ""), key))
                  }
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

        <Col md={6} className="mb-4">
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
                  onClick={() => setPlaintext(decrypt(ciphertext, key))}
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
