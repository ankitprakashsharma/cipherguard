import { Row, Col, Card } from "react-bootstrap"; // Bootstrap components
import CipherPageTemplate from "../../components/CipherPageTemplate"; // Your page template

export const DiffieHellmanPage = () => {
  // This page is essentially the same as ECC/ECDH demo but framed as "Diffie-Hellman"
  return (
    <CipherPageTemplate
      title="Diffie-Hellman (ECDH)"
      lead="Key exchange demo using elliptic curves (ECDH/P-256)."
      explanation={
        <p>
          Use ECDH to establish a shared secret over an insecure channel. This
          app's ECDH demo is under Public Key Crypto &gt; ECC.
        </p>
      }
    >
      <Row>
        <Col md={12}>
          <Card className="shadow-sm">
            <Card.Body>
              <p>
                The ECDH demonstration is available on the ECC page. ECDH is the
                elliptic-curve variant of Diffie-Hellman; parameters and APIs
                differ but the goal is identical: derive a shared secret without
                sending it across the wire.
              </p>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </CipherPageTemplate>
  );
};
