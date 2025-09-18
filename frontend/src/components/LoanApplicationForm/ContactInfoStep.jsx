import React from 'react';
import { Row, Col, Form } from 'react-bootstrap';

const ContactInfoStep = ({ formData, onInputChange }) => {
  const handleChange = (e) => {
    onInputChange(e.target.name, e.target.value);
  };

  return (
    <div>
      <h5 className="mb-4">Contact Information</h5>
      
      <Row>
        <Col md={6}>
          <Form.Group className="mb-3">
            <Form.Label>Mobile Number *</Form.Label>
            <Form.Control
              type="tel"
              name="mobileNumber"
              value={formData.mobileNumber}
              onChange={handleChange}
              required
              placeholder="Enter your mobile number"
            />
          </Form.Group>
        </Col>
        <Col md={6}>
          <Form.Group className="mb-3">
            <Form.Label>Email Address *</Form.Label>
            <Form.Control
              type="email"
              name="emailAddress"
              value={formData.emailAddress}
              onChange={handleChange}
              required
              placeholder="Enter your email address"
            />
          </Form.Group>
        </Col>
      </Row>

      <div className="alert alert-info">
        <i className="bi bi-info-circle me-2"></i>
        <strong>Note:</strong> We will use this contact information to communicate with you regarding your loan application status and any additional requirements.
      </div>
    </div>
  );
};

export default ContactInfoStep;
