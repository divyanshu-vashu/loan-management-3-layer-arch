import React from 'react';
import { Row, Col, Form } from 'react-bootstrap';

const FinancialStep = ({ formData, onInputChange }) => {
  const handleChange = (e) => {
    onInputChange(e.target.name, e.target.value);
  };

  return (
    <div>
      <h5 className="mb-4">Financial Details</h5>
      
      <Row>
        <Col md={6}>
          <Form.Group className="mb-3">
            <Form.Label>Monthly Income *</Form.Label>
            <Form.Control
              type="number"
              name="monthlyIncome"
              value={formData.monthlyIncome}
              onChange={handleChange}
              required
              placeholder="Enter your monthly income"
              min="0"
              step="0.01"
            />
          </Form.Group>
        </Col>
        <Col md={6}>
          <Form.Group className="mb-3">
            <Form.Label>Other Income Sources</Form.Label>
            <Form.Control
              type="number"
              name="otherIncome"
              value={formData.otherIncome}
              onChange={handleChange}
              placeholder="Enter other income (if any)"
              min="0"
              step="0.01"
            />
          </Form.Group>
        </Col>
      </Row>

      <Row>
        <Col md={6}>
          <Form.Group className="mb-3">
            <Form.Label>Existing EMIs</Form.Label>
            <Form.Control
              type="number"
              name="existingEmis"
              value={formData.existingEmis}
              onChange={handleChange}
              placeholder="Total existing EMI obligations"
              min="0"
              step="0.01"
            />
          </Form.Group>
        </Col>
        <Col md={6}>
          <Form.Group className="mb-3">
            <Form.Label>Bank Account Details</Form.Label>
            <Form.Control
              type="text"
              name="bankAccountDetails"
              value={formData.bankAccountDetails}
              onChange={handleChange}
              placeholder="Bank name and account number"
            />
          </Form.Group>
        </Col>
      </Row>

      <div className="alert alert-info">
        <i className="bi bi-info-circle me-2"></i>
        <strong>Financial Assessment:</strong> Your financial information helps us determine your loan eligibility and appropriate loan amount. All information will be verified through bank statements and income documents.
      </div>

      <div className="card bg-light">
        <div className="card-body">
          <h6>Income Summary</h6>
          <div className="row">
            <div className="col-md-4">
              <small className="text-muted">Total Monthly Income</small>
              <div className="fw-bold">
                ₹{(parseFloat(formData.monthlyIncome || 0) + parseFloat(formData.otherIncome || 0)).toLocaleString()}
              </div>
            </div>
            <div className="col-md-4">
              <small className="text-muted">Existing EMIs</small>
              <div className="fw-bold">₹{parseFloat(formData.existingEmis || 0).toLocaleString()}</div>
            </div>
            <div className="col-md-4">
              <small className="text-muted">Available Income</small>
              <div className="fw-bold text-success">
                ₹{(parseFloat(formData.monthlyIncome || 0) + parseFloat(formData.otherIncome || 0) - parseFloat(formData.existingEmis || 0)).toLocaleString()}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FinancialStep;
