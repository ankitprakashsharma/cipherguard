import React from "react";
import { Row, Col, Card } from "react-bootstrap";
import CipherPageTemplate from "../../components/CipherPageTemplate";

export const DESPage = () => (
  <CipherPageTemplate
    title="DES (Data Encryption Standard)"
    lead="Historical symmetric cipher — insecure today; included for education only."
    explanation={
      <>
        <p>
          DES is outdated and not secure due to its short 56-bit key. For any
          real use, prefer AES (AES-GCM or AES-CBC with HMAC).
        </p>
        <p>
          If you want an in-browser DES implementation for learning, include a
          small library or implement the algorithm step-by-step. This app
          intentionally omits a production DES implementation.
        </p>
      </>
    }
  >
    <Row>
      <Col md={12}>
        <Card className="shadow-sm">
          <Card.Body>
            <h5>Example</h5>
            <p>
              To include a DES demo, add a small library such as{" "}
              <code>des.js</code> or use Node's crypto in a server environment.
              Client-side DES is strongly discouraged.
            </p>
          </Card.Body>
        </Card>
      </Col>
    </Row>
  </CipherPageTemplate>
);
