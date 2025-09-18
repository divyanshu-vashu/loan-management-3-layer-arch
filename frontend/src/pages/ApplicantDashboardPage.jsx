import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Table, Badge, Alert } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { loanAPI } from '../services/api';
import { getUser } from '../utils/auth';

const ApplicantDashboardPage = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const user = getUser();

  useEffect(() => {
    loadApplications();
  }, []);

  const loadApplications = async () => {
    try {
      const response = await loanAPI.getMyApplications();
      setApplications(response.data);
    } catch (error) {
      setError('Failed to load applications');
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status) => {
    const statusConfig = {
      'DRAFT': { variant: 'secondary', text: 'Draft' },
      'SUBMITTED': { variant: 'info', text: 'Submitted' },
      'PENDING_WITH_MAKER': { variant: 'warning', text: 'Under Review' },
      'PENDING_WITH_CHECKER': { variant: 'primary', text: 'Final Review' },
      'APPROVED': { variant: 'success', text: 'Approved' },
      'REJECTED': { variant: 'danger', text: 'Rejected' },
      'RETURNED_TO_APPLICANT': { variant: 'warning', text: 'Action Required' }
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

  if (loading) {
    return (
      <Container className="py-4">
        <div className="text-center">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-2">Loading your applications...</p>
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
              <h2>Welcome, {user?.fullName}</h2>
              <p className="text-muted">Manage your loan applications</p>
            </div>
            <Link to="/applicant/apply">
              <Button variant="primary" size="lg">
                <i className="bi bi-plus-circle me-2"></i>
                New Application
              </Button>
            </Link>
          </div>
        </Col>
      </Row>

      {error && <Alert variant="danger">{error}</Alert>}

      {/* Statistics Cards */}
      <Row className="mb-4">
        <Col md={3}>
          <Card className="text-center">
            <Card.Body>
              <i className="bi bi-file-earmark-text display-4 text-primary"></i>
              <h5 className="mt-2">{applications.length}</h5>
              <p className="text-muted mb-0">Total Applications</p>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3}>
          <Card className="text-center">
            <Card.Body>
              <i className="bi bi-clock-history display-4 text-warning"></i>
              <h5 className="mt-2">
                {applications.filter(app => 
                  ['SUBMITTED', 'PENDING_WITH_MAKER', 'PENDING_WITH_CHECKER'].includes(app.status)
                ).length}
              </h5>
              <p className="text-muted mb-0">Pending Review</p>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3}>
          <Card className="text-center">
            <Card.Body>
              <i className="bi bi-check-circle display-4 text-success"></i>
              <h5 className="mt-2">
                {applications.filter(app => app.status === 'APPROVED').length}
              </h5>
              <p className="text-muted mb-0">Approved</p>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3}>
          <Card className="text-center">
            <Card.Body>
              <i className="bi bi-x-circle display-4 text-danger"></i>
              <h5 className="mt-2">
                {applications.filter(app => app.status === 'REJECTED').length}
              </h5>
              <p className="text-muted mb-0">Rejected</p>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Applications Table */}
      <Card>
        <Card.Header>
          <h5 className="mb-0">Your Applications</h5>
        </Card.Header>
        <Card.Body>
          {applications.length === 0 ? (
            <div className="text-center py-5">
              <i className="bi bi-file-earmark-plus display-1 text-muted"></i>
              <h4 className="mt-3">No Applications Yet</h4>
              <p className="text-muted">Start your loan journey by creating your first application.</p>
              <Link to="/applicant/apply">
                <Button variant="primary">Create Application</Button>
              </Link>
            </div>
          ) : (
            <Table responsive hover>
              <thead>
                <tr>
                  <th>Application ID</th>
                  <th>Loan Type</th>
                  <th>Amount</th>
                  <th>Status</th>
                  <th>Applied Date</th>
                  <th>Last Updated</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {applications.map((app) => (
                  <tr key={app.applicationId}>
                    <td>
                      <strong>#{app.applicationId}</strong>
                    </td>
                    <td>{app.loanType || '-'}</td>
                    <td>{formatCurrency(app.desiredLoanAmount)}</td>
                    <td>{getStatusBadge(app.status)}</td>
                    <td>{formatDate(app.createdAt)}</td>
                    <td>{formatDate(app.updatedAt)}</td>
                    <td>
                      <div className="btn-group" role="group">
                        <Link 
                          to={`/applicant/application/${app.applicationId}`}
                          className="btn btn-outline-primary btn-sm"
                        >
                          <i className="bi bi-eye"></i>
                        </Link>
                        {app.status === 'DRAFT' && (
                          <Link 
                            to={`/applicant/apply/${app.applicationId}`}
                            className="btn btn-outline-secondary btn-sm"
                          >
                            <i className="bi bi-pencil"></i>
                          </Link>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          )}
        </Card.Body>
      </Card>

      {/* Quick Actions */}
      <Row className="mt-4">
        <Col md={6}>
          <Card>
            <Card.Body>
              <h6>Need Help?</h6>
              <p className="text-muted">Contact our support team for assistance with your application.</p>
              <Button variant="outline-primary" size="sm">
                <i className="bi bi-telephone me-2"></i>
                Contact Support
              </Button>
            </Card.Body>
          </Card>
        </Col>
        <Col md={6}>
          <Card>
            <Card.Body>
              <h6>Application Tips</h6>
              <p className="text-muted">Learn how to improve your chances of loan approval.</p>
              <Button variant="outline-info" size="sm">
                <i className="bi bi-lightbulb me-2"></i>
                View Tips
              </Button>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default ApplicantDashboardPage;
