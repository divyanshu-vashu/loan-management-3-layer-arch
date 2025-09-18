import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Table, Badge, Alert } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { checkerAPI } from '../services/api';
import { getUser } from '../utils/auth';

const CheckerDashboardPage = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const user = getUser();

  useEffect(() => {
    loadApplications();
  }, []);

  const loadApplications = async () => {
    try {
      const response = await checkerAPI.getPendingApplications();
      setApplications(response.data);
    } catch (error) {
      setError('Failed to load applications');
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status) => {
    const statusConfig = {
      'PENDING_WITH_CHECKER': { variant: 'primary', text: 'Pending Approval' }
    };
    
    const config = statusConfig[status] || { variant: 'secondary', text: status };
    return <Badge bg={config.variant}>{config.text}</Badge>;
  };

  const formatCurrency = (amount) => {
    return amount ? `₹${parseFloat(amount).toLocaleString()}` : '-';
  };

  const formatDate = (date) => {
    return date ? new Date(date).toLocaleDateString() : '-';
  };

  const getRiskLevel = (loanAmount, monthlyIncome) => {
    if (!loanAmount || !monthlyIncome) return 'medium';
    
    const loanToIncomeRatio = parseFloat(loanAmount) / (parseFloat(monthlyIncome) * 12);
    if (loanToIncomeRatio > 5) return 'high';
    if (loanToIncomeRatio > 3) return 'medium';
    return 'low';
  };

  const getRiskBadge = (riskLevel) => {
    const riskConfig = {
      'high': { variant: 'danger', text: 'High Risk', icon: 'exclamation-triangle' },
      'medium': { variant: 'warning', text: 'Medium Risk', icon: 'exclamation-circle' },
      'low': { variant: 'success', text: 'Low Risk', icon: 'check-circle' }
    };
    
    const config = riskConfig[riskLevel];
    return (
      <Badge bg={config.variant}>
        <i className={`bi bi-${config.icon} me-1`}></i>
        {config.text}
      </Badge>
    );
  };

  if (loading) {
    return (
      <Container className="py-4">
        <div className="text-center">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-2">Loading applications for approval...</p>
        </div>
      </Container>
    );
  }

  return (
    <Container className="py-4">
      <Row className="mb-4">
        <Col>
          <div className="d-flex justify-content-between align-items-center">
            <div>
              <h2>Checker Dashboard</h2>
              <p className="text-muted">Welcome, {user?.fullName} - Final approval authority</p>
            </div>
            <Button variant="outline-primary" onClick={loadApplications}>
              <i className="bi bi-arrow-clockwise me-2"></i>
              Refresh
            </Button>
          </div>
        </Col>
      </Row>

      {error && <Alert variant="danger">{error}</Alert>}

      {/* Statistics Cards */}
      <Row className="mb-4">
        <Col md={3}>
          <Card className="text-center">
            <Card.Body>
              <i className="bi bi-clipboard-check display-4 text-primary"></i>
              <h5 className="mt-2">{applications.length}</h5>
              <p className="text-muted mb-0">Pending Approval</p>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3}>
          <Card className="text-center">
            <Card.Body>
              <i className="bi bi-shield-exclamation display-4 text-danger"></i>
              <h5 className="mt-2">
                {applications.filter(app => getRiskLevel(app.desiredLoanAmount, app.monthlyIncome) === 'high').length}
              </h5>
              <p className="text-muted mb-0">High Risk</p>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3}>
          <Card className="text-center">
            <Card.Body>
              <i className="bi bi-currency-rupee display-4 text-success"></i>
              <h5 className="mt-2">
                ₹{applications.reduce((total, app) => total + parseFloat(app.desiredLoanAmount || 0), 0).toLocaleString()}
              </h5>
              <p className="text-muted mb-0">Total Value</p>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3}>
          <Card className="text-center">
            <Card.Body>
              <i className="bi bi-award display-4 text-warning"></i>
              <h5 className="mt-2">92%</h5>
              <p className="text-muted mb-0">Approval Rate</p>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Applications for Approval */}
      <Card>
        <Card.Header>
          <div className="d-flex justify-content-between align-items-center">
            <h5 className="mb-0">Applications for Final Approval</h5>
            <small className="text-muted">
              {applications.length} applications awaiting decision
            </small>
          </div>
        </Card.Header>
        <Card.Body>
          {applications.length === 0 ? (
            <div className="text-center py-5">
              <i className="bi bi-check-circle display-1 text-success"></i>
              <h4 className="mt-3">All Applications Reviewed!</h4>
              <p className="text-muted">No applications pending final approval at the moment.</p>
            </div>
          ) : (
            <Table responsive hover>
              <thead>
                <tr>
                  <th>Application ID</th>
                  <th>Applicant</th>
                  <th>Loan Details</th>
                  <th>Income</th>
                  <th>Risk Level</th>
                  <th>Maker Review</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {applications
                  .sort((a, b) => {
                    // Sort by risk level first (high risk first), then by maker processed date
                    const riskOrder = { 'high': 3, 'medium': 2, 'low': 1 };
                    const aRisk = getRiskLevel(a.desiredLoanAmount, a.monthlyIncome);
                    const bRisk = getRiskLevel(b.desiredLoanAmount, b.monthlyIncome);
                    
                    if (riskOrder[aRisk] !== riskOrder[bRisk]) {
                      return riskOrder[bRisk] - riskOrder[aRisk];
                    }
                    
                    return new Date(a.makerProcessedAt) - new Date(b.makerProcessedAt);
                  })
                  .map((app) => (
                    <tr key={app.applicationId}>
                      <td>
                        <strong>#{app.applicationId}</strong>
                      </td>
                      <td>
                        <div>
                          <strong>{app.fullName}</strong>
                          <br />
                          <small className="text-muted">{app.emailAddress}</small>
                        </div>
                      </td>
                      <td>
                        <div>
                          <strong>{app.loanType}</strong>
                          <br />
                          <small className="text-muted">{formatCurrency(app.desiredLoanAmount)}</small>
                        </div>
                      </td>
                      <td>
                        <div>
                          <strong>{formatCurrency(app.monthlyIncome)}</strong>
                          <br />
                          <small className="text-muted">Monthly</small>
                        </div>
                      </td>
                      <td>{getRiskBadge(getRiskLevel(app.desiredLoanAmount, app.monthlyIncome))}</td>
                      <td>
                        <div>
                          <small className="text-success">
                            <i className="bi bi-check-circle me-1"></i>
                            Verified
                          </small>
                          <br />
                          <small className="text-muted">{formatDate(app.makerProcessedAt)}</small>
                        </div>
                      </td>
                      <td>{getStatusBadge(app.status)}</td>
                      <td>
                        <Link 
                          to={`/checker/application/${app.applicationId}`}
                          className="btn btn-primary btn-sm"
                        >
                          <i className="bi bi-clipboard-check me-1"></i>
                          Review
                        </Link>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </Table>
          )}
        </Card.Body>
      </Card>

      {/* Decision Guidelines */}
      <Row className="mt-4">
        <Col md={4}>
          <Card>
            <Card.Body>
              <h6>Approval Guidelines</h6>
              <p className="text-muted">Review the latest approval criteria and risk assessment guidelines.</p>
              <Button variant="outline-success" size="sm">
                <i className="bi bi-shield-check me-2"></i>
                View Guidelines
              </Button>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4}>
          <Card>
            <Card.Body>
              <h6>Risk Assessment</h6>
              <p className="text-muted">Tools and metrics for evaluating loan application risk.</p>
              <Button variant="outline-warning" size="sm">
                <i className="bi bi-graph-up me-2"></i>
                Risk Calculator
              </Button>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4}>
          <Card>
            <Card.Body>
              <h6>Escalation</h6>
              <p className="text-muted">Need to escalate a complex application decision?</p>
              <Button variant="outline-danger" size="sm">
                <i className="bi bi-arrow-up-circle me-2"></i>
                Escalate
              </Button>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default CheckerDashboardPage;
