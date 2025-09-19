import React from 'react';
import { Container, Button, Card } from 'react-bootstrap';

const Welcome = () => (
  <Container className="py-5">
    <Card className="text-center">
      <Card.Body className="py-5">
        <Card.Title as="h1" className="display-4 mb-4">
          Images Gallery
        </Card.Title>
        <Card.Text className="lead mb-4">
          This is simple application that retrieves photos using Unspash API. In
          order to start enter any search term in the input field.
        </Card.Text>
        <Button variant="primary" href="https://unsplash.com" target="_blank">
          Learn more
        </Button>
      </Card.Body>
    </Card>
  </Container>
);

export default Welcome;
