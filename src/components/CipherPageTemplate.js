import { Container, Row, Col, Card } from "react-bootstrap";

const CipherPageTemplate = ({ title, lead, explanation, children }) => {
  return (
    <Container className="my-5">
      <h2 className="text-center mb-4">{title}</h2>
      {lead && <p className="lead text-center mb-4">{lead}</p>}
      <Row className="mb-5">
        <Col md={12}>
          <Card className="shadow-sm">
            <Card.Body>{explanation}</Card.Body>
          </Card>
        </Col>
      </Row>
      {children}
    </Container>
  );
};

export default CipherPageTemplate;
