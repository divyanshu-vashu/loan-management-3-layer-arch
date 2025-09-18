import React from 'react';
import { Row, Col, Form } from 'react-bootstrap';

const PersonalInfoStep = ({ formData, onInputChange }) => {
  const handleChange = (e) => {
    onInputChange(e.target.name, e.target.value);
  };

  return (
    <div>
      <h5 className="mb-4">Personal Information</h5>
      
      <Row>
        <Col md={6}>
          <Form.Group className="mb-3">
            <Form.Label>Full Name *</Form.Label>
            <Form.Control
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              required
              placeholder="Enter your full name"
            />
          </Form.Group>
        </Col>
        <Col md={6}>
          <Form.Group className="mb-3">
            <Form.Label>Date of Birth *</Form.Label>
            <Form.Control
              type="date"
              name="dateOfBirth"
              value={formData.dateOfBirth}
              onChange={handleChange}
              required
            />
          </Form.Group>
        </Col>
      </Row>

      <Row>
        <Col md={6}>
          <Form.Group className="mb-3">
            <Form.Label>Gender</Form.Label>
            <Form.Select
              name="gender"
              value={formData.gender}
              onChange={handleChange}
            >
              <option value="">Select Gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </Form.Select>
          </Form.Group>
        </Col>
        <Col md={6}>
          <Form.Group className="mb-3">
            <Form.Label>Marital Status</Form.Label>
            <Form.Select
              name="maritalStatus"
              value={formData.maritalStatus}
              onChange={handleChange}
            >
              <option value="">Select Marital Status</option>
              <option value="Single">Single</option>
              <option value="Married">Married</option>
              <option value="Divorced">Divorced</option>
              <option value="Widowed">Widowed</option>
            </Form.Select>
          </Form.Group>
        </Col>
      </Row>

      <Form.Group className="mb-3">
        <Form.Label>Nationality</Form.Label>
        <Form.Control
          type="text"
          name="nationality"
          value={formData.nationality}
          onChange={handleChange}
          placeholder="Enter your nationality"
        />
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Current Address *</Form.Label>
        <Form.Control
          as="textarea"
          rows={3}
          name="currentAddress"
          value={formData.currentAddress}
          onChange={handleChange}
          required
          placeholder="Enter your current address"
        />
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Permanent Address</Form.Label>
        <Form.Control
          as="textarea"
          rows={3}
          name="permanentAddress"
          value={formData.permanentAddress}
          onChange={handleChange}
          placeholder="Enter your permanent address (if different from current)"
        />
      </Form.Group>
    </div>
  );
};

export default PersonalInfoStep;
