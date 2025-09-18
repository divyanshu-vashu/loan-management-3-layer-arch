import React from 'react';
import { Row, Col, Form } from 'react-bootstrap';

const EmploymentStep = ({ formData, onInputChange }) => {
  const handleChange = (e) => {
    onInputChange(e.target.name, e.target.value);
  };

  return (
    <div>
      <h5 className="mb-4">Employment Details</h5>
      
      <Row>
        <Col md={6}>
          <Form.Group className="mb-3">
            <Form.Label>Employment Status *</Form.Label>
            <Form.Select
              name="employmentStatus"
              value={formData.employmentStatus}
              onChange={handleChange}
              required
            >
              <option value="">Select Employment Status</option>
              <option value="Salaried">Salaried</option>
              <option value="Self-employed">Self-employed</option>
              <option value="Business Owner">Business Owner</option>
              <option value="Retired">Retired</option>
              <option value="Unemployed">Unemployed</option>
            </Form.Select>
          </Form.Group>
        </Col>
        <Col md={6}>
          <Form.Group className="mb-3">
            <Form.Label>Company Name</Form.Label>
            <Form.Control
              type="text"
              name="companyName"
              value={formData.companyName}
              onChange={handleChange}
              placeholder="Enter your company name"
            />
          </Form.Group>
        </Col>
      </Row>

      <Row>
        <Col md={6}>
          <Form.Group className="mb-3">
            <Form.Label>Occupation/Designation</Form.Label>
            <Form.Control
              type="text"
              name="occupation"
              value={formData.occupation}
              onChange={handleChange}
              placeholder="Enter your occupation or designation"
            />
          </Form.Group>
        </Col>
        <Col md={6}>
          <Form.Group className="mb-3">
            <Form.Label>Date of Joining</Form.Label>
            <Form.Control
              type="date"
              name="dateOfJoining"
              value={formData.dateOfJoining}
              onChange={handleChange}
            />
          </Form.Group>
        </Col>
      </Row>

      <Form.Group className="mb-3">
        <Form.Label>Work Address</Form.Label>
        <Form.Control
          as="textarea"
          rows={3}
          name="workAddress"
          value={formData.workAddress}
          onChange={handleChange}
          placeholder="Enter your work address"
        />
      </Form.Group>

      <div className="alert alert-warning">
        <i className="bi bi-exclamation-triangle me-2"></i>
        <strong>Important:</strong> Employment information will be verified during the application process. Please ensure all details are accurate.
      </div>
    </div>
  );
};

export default EmploymentStep;
