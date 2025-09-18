import React from 'react';
import { Row, Col, Card, Table } from 'react-bootstrap';

const ReviewStep = ({ formData }) => {
  const formatCurrency = (amount) => {
    return amount ? `₹${parseFloat(amount).toLocaleString()}` : 'Not specified';
  };

  const formatDate = (date) => {
    return date ? new Date(date).toLocaleDateString() : 'Not specified';
  };

  return (
    <div>
      <h5 className="mb-4">Review Your Application</h5>
      <p className="text-muted">Please review all the information below before submitting your application.</p>

      {/* Personal Information */}
      <Card className="mb-4">
        <Card.Header>
          <h6 className="mb-0">Personal Information</h6>
        </Card.Header>
        <Card.Body>
          <Row>
            <Col md={6}>
              <Table borderless size="sm">
                <tbody>
                  <tr>
                    <td><strong>Full Name:</strong></td>
                    <td>{formData.fullName || 'Not specified'}</td>
                  </tr>
                  <tr>
                    <td><strong>Date of Birth:</strong></td>
                    <td>{formatDate(formData.dateOfBirth)}</td>
                  </tr>
                  <tr>
                    <td><strong>Gender:</strong></td>
                    <td>{formData.gender || 'Not specified'}</td>
                  </tr>
                  <tr>
                    <td><strong>Marital Status:</strong></td>
                    <td>{formData.maritalStatus || 'Not specified'}</td>
                  </tr>
                </tbody>
              </Table>
            </Col>
            <Col md={6}>
              <Table borderless size="sm">
                <tbody>
                  <tr>
                    <td><strong>Nationality:</strong></td>
                    <td>{formData.nationality || 'Not specified'}</td>
                  </tr>
                  <tr>
                    <td><strong>Current Address:</strong></td>
                    <td>{formData.currentAddress || 'Not specified'}</td>
                  </tr>
                  <tr>
                    <td><strong>Permanent Address:</strong></td>
                    <td>{formData.permanentAddress || 'Same as current'}</td>
                  </tr>
                </tbody>
              </Table>
            </Col>
          </Row>
        </Card.Body>
      </Card>

      {/* Contact Information */}
      <Card className="mb-4">
        <Card.Header>
          <h6 className="mb-0">Contact Information</h6>
        </Card.Header>
        <Card.Body>
          <Row>
            <Col md={6}>
              <Table borderless size="sm">
                <tbody>
                  <tr>
                    <td><strong>Mobile Number:</strong></td>
                    <td>{formData.mobileNumber || 'Not specified'}</td>
                  </tr>
                  <tr>
                    <td><strong>Email Address:</strong></td>
                    <td>{formData.emailAddress || 'Not specified'}</td>
                  </tr>
                </tbody>
              </Table>
            </Col>
          </Row>
        </Card.Body>
      </Card>

      {/* Employment Details */}
      <Card className="mb-4">
        <Card.Header>
          <h6 className="mb-0">Employment Details</h6>
        </Card.Header>
        <Card.Body>
          <Row>
            <Col md={6}>
              <Table borderless size="sm">
                <tbody>
                  <tr>
                    <td><strong>Employment Status:</strong></td>
                    <td>{formData.employmentStatus || 'Not specified'}</td>
                  </tr>
                  <tr>
                    <td><strong>Company Name:</strong></td>
                    <td>{formData.companyName || 'Not specified'}</td>
                  </tr>
                  <tr>
                    <td><strong>Occupation:</strong></td>
                    <td>{formData.occupation || 'Not specified'}</td>
                  </tr>
                </tbody>
              </Table>
            </Col>
            <Col md={6}>
              <Table borderless size="sm">
                <tbody>
                  <tr>
                    <td><strong>Date of Joining:</strong></td>
                    <td>{formatDate(formData.dateOfJoining)}</td>
                  </tr>
                  <tr>
                    <td><strong>Work Address:</strong></td>
                    <td>{formData.workAddress || 'Not specified'}</td>
                  </tr>
                </tbody>
              </Table>
            </Col>
          </Row>
        </Card.Body>
      </Card>

      {/* Financial Details */}
      <Card className="mb-4">
        <Card.Header>
          <h6 className="mb-0">Financial Details</h6>
        </Card.Header>
        <Card.Body>
          <Row>
            <Col md={6}>
              <Table borderless size="sm">
                <tbody>
                  <tr>
                    <td><strong>Monthly Income:</strong></td>
                    <td>{formatCurrency(formData.monthlyIncome)}</td>
                  </tr>
                  <tr>
                    <td><strong>Other Income:</strong></td>
                    <td>{formatCurrency(formData.otherIncome)}</td>
                  </tr>
                </tbody>
              </Table>
            </Col>
            <Col md={6}>
              <Table borderless size="sm">
                <tbody>
                  <tr>
                    <td><strong>Existing EMIs:</strong></td>
                    <td>{formatCurrency(formData.existingEmis)}</td>
                  </tr>
                  <tr>
                    <td><strong>Bank Account:</strong></td>
                    <td>{formData.bankAccountDetails || 'Not specified'}</td>
                  </tr>
                </tbody>
              </Table>
            </Col>
          </Row>
        </Card.Body>
      </Card>

      {/* Loan Details */}
      <Card className="mb-4">
        <Card.Header>
          <h6 className="mb-0">Loan Details</h6>
        </Card.Header>
        <Card.Body>
          <Row>
            <Col md={6}>
              <Table borderless size="sm">
                <tbody>
                  <tr>
                    <td><strong>Loan Type:</strong></td>
                    <td>{formData.loanType || 'Not specified'}</td>
                  </tr>
                  <tr>
                    <td><strong>Desired Amount:</strong></td>
                    <td>{formatCurrency(formData.desiredLoanAmount)}</td>
                  </tr>
                </tbody>
              </Table>
            </Col>
            <Col md={6}>
              <Table borderless size="sm">
                <tbody>
                  <tr>
                    <td><strong>Tenure:</strong></td>
                    <td>{formData.loanTenureMonths ? `${formData.loanTenureMonths} months` : 'Not specified'}</td>
                  </tr>
                  <tr>
                    <td><strong>Purpose:</strong></td>
                    <td>{formData.loanPurpose || 'Not specified'}</td>
                  </tr>
                </tbody>
              </Table>
            </Col>
          </Row>
        </Card.Body>
      </Card>

      <div className="alert alert-warning">
        <i className="bi bi-exclamation-triangle me-2"></i>
        <strong>Declaration:</strong> I hereby declare that all the information provided above is true and accurate to the best of my knowledge. I understand that any false information may result in the rejection of my loan application.
      </div>

      <div className="alert alert-info">
        <i className="bi bi-info-circle me-2"></i>
        <strong>Next Steps:</strong> After submission, your application will be reviewed by our team. You will receive updates on your registered email and mobile number.
      </div>
    </div>
  );
};

export default ReviewStep;
