import CodeBlock from "../../components/CodeBlock";
import { Row, Col, Card } from "react-bootstrap"; // Bootstrap components
import CipherPageTemplate from "../../components/CipherPageTemplate"; // Your page template

export const SHA3Page = () => {
  const codeExample = `// Using js-sha3 (npm i js-sha3)
import { sha3_256 } from 'js-sha3';
console.log(sha3_256('hello'));
`;
  return (
    <CipherPageTemplate
      title="SHA-3"
      lead="Newer hashing family (Keccak) — use js-sha3 for browser support."
      explanation={
        <>
          <p>
            SHA-3 (Keccak) is a different design than SHA-2. Browser-native
            SubtleCrypto doesn't expose SHA-3 as of current standards, so
            include a JS library like <code>js-sha3</code>.
          </p>
        </>
      }
    >
      <Row>
        <Col md={12}>
          <Card className="shadow-sm">
            <Card.Body>
              <CodeBlock language="javascript" code={codeExample} />
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </CipherPageTemplate>
  );
};
