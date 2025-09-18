import React from 'react';
import { Row, Col, Form } from 'react-bootstrap';

const LoanDetailsStep = ({ formData, onInputChange }) => {
  const handleChange = (e) => {
    onInputChange(e.target.name, e.target.value);
  };

  const calculateEMI = () => {
    const principal = parseFloat(formData.desiredLoanAmount || 0);
    const tenure = parseInt(formData.loanTenureMonths || 0);
    const rate = 0.12; // Assuming 12% annual interest rate
    
    if (principal > 0 && tenure > 0) {
      const monthlyRate = rate / 12;
      const emi = (principal * monthlyRate * Math.pow(1 + monthlyRate, tenure)) / 
                  (Math.pow(1 + monthlyRate, tenure) - 1);
      return emi.toFixed(2);
    }
    return 0;
  };

  return (
    <div>
      <h5 className="mb-4">Loan Details</h5>
      
      <Row>
        <Col md={6}>
          <Form.Group className="mb-3">
            <Form.Label>Loan Type *</Form.Label>
            <Form.Select
              name="loanType"
              value={formData.loanType}
              onChange={handleChange}
              required
            >
              <option value="">Select Loan Type</option>
              <option value="Personal Loan">Personal Loan</option>
              <option value="Home Loan">Home Loan</option>
              <option value="Auto Loan">Auto Loan</option>
              <option value="Business Loan">Business Loan</option>
              <option value="Education Loan">Education Loan</option>
            </Form.Select>
          </Form.Group>
        </Col>
        <Col md={6}>
          <Form.Group className="mb-3">
            <Form.Label>Desired Loan Amount *</Form.Label>
            <Form.Control
              type="number"
              name="desiredLoanAmount"
              value={formData.desiredLoanAmount}
              onChange={handleChange}
              required
              placeholder="Enter loan amount"
              min="1000"
              step="1000"
            />
          </Form.Group>
        </Col>
      </Row>

      <Row>
        <Col md={6}>
          <Form.Group className="mb-3">
            <Form.Label>Loan Tenure (Months) *</Form.Label>
            <Form.Select
              name="loanTenureMonths"
              value={formData.loanTenureMonths}
              onChange={handleChange}
              required
            >
              <option value="">Select Tenure</option>
              <option value="12">12 months (1 year)</option>
              <option value="24">24 months (2 years)</option>
              <option value="36">36 months (3 years)</option>
              <option value="48">48 months (4 years)</option>
              <option value="60">60 months (5 years)</option>
              <option value="84">84 months (7 years)</option>
              <option value="120">120 months (10 years)</option>
              <option value="180">180 months (15 years)</option>
              <option value="240">240 months (20 years)</option>
              <option value="300">300 months (25 years)</option>
              <option value="360">360 months (30 years)</option>
            </Form.Select>
          </Form.Group>
        </Col>
        <Col md={6}>
          <Form.Group className="mb-3">
            <Form.Label>Purpose of Loan</Form.Label>
            <Form.Control
              type="text"
              name="loanPurpose"
              value={formData.loanPurpose}
              onChange={handleChange}
              placeholder="Enter the purpose of loan"
            />
          </Form.Group>
        </Col>
      </Row>

      <div className="card bg-light">
        <div className="card-body">
          <h6>Loan Summary</h6>
          <div className="row">
            <div className="col-md-3">
              <small className="text-muted">Loan Amount</small>
              <div className="fw-bold">₹{parseFloat(formData.desiredLoanAmount || 0).toLocaleString()}</div>
            </div>
            <div className="col-md-3">
              <small className="text-muted">Tenure</small>
              <div className="fw-bold">{formData.loanTenureMonths || 0} months</div>
            </div>
            <div className="col-md-3">
              <small className="text-muted">Interest Rate</small>
              <div className="fw-bold">12% p.a.*</div>
            </div>
            <div className="col-md-3">
              <small className="text-muted">Estimated EMI</small>
              <div className="fw-bold text-primary">₹{parseFloat(calculateEMI()).toLocaleString()}</div>
            </div>
          </div>
          <small className="text-muted">*Interest rate is indicative and subject to approval</small>
        </div>
      </div>

      <div className="alert alert-warning mt-3">
        <i className="bi bi-exclamation-triangle me-2"></i>
        <strong>Note:</strong> The final loan amount, interest rate, and tenure will be determined based on your eligibility assessment and credit profile.
      </div>
    </div>
  );
};

export default LoanDetailsStep;
