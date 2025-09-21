import { Row, Col, Card } from "react-bootstrap"; // Bootstrap components
import CodeBlock from "../../components/CodeBlock";
import CipherPageTemplate from "../../components/CipherPageTemplate"; // Your page template

export const MD5Page = () => {
  const codeJS = `// Using crypto-js (npm i crypto-js)
import CryptoJS from 'crypto-js';
const hash = CryptoJS.MD5('message').toString();
console.log(hash);
`;
  return (
    <CipherPageTemplate
      title="MD5"
      lead="Legacy hash algorithm — fast but broken for collision resistance."
      explanation={
        <>
          <p>
            MD5 is widely considered broken for cryptographic purposes because
            collisions can be found. Use SHA-256 or stronger for
            integrity/crypto applications.
          </p>
          <p>
            If you need to compute MD5 in the browser, add a library like{" "}
            <code>crypto-js</code> or a small MD5 script.
          </p>
        </>
      }
    >
      <Row>
        <Col md={12}>
          <Card className="shadow-sm">
            <Card.Body>
              <Card.Title>Example (crypto-js)</Card.Title>
              <CodeBlock language="javascript" code={codeJS} />
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </CipherPageTemplate>
  );
};
