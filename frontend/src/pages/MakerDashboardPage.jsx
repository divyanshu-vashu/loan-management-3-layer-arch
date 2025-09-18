import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Table, Badge, Alert } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { makerAPI } from '../services/api';
import { getUser } from '../utils/auth';

const MakerDashboardPage = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const user = getUser();

  useEffect(() => {
    loadApplications();
  }, []);

  const loadApplications = async () => {
    try {
      const response = await makerAPI.getPendingApplications();
      setApplications(response.data);
    } catch (error) {
      setError('Failed to load applications');
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status) => {
    const statusConfig = {
      'PENDING_WITH_MAKER': { variant: 'warning', text: 'Pending Review' },
      'SUBMITTED': { variant: 'info', text: 'New Application' }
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

  const getPriorityLevel = (submittedAt) => {
    if (!submittedAt) return 'normal';
    
    const daysDiff = Math.floor((new Date() - new Date(submittedAt)) / (1000 * 60 * 60 * 24));
    if (daysDiff > 7) return 'high';
    if (daysDiff > 3) return 'medium';
    return 'normal';
  };

  const getPriorityBadge = (priority) => {
    const priorityConfig = {
      'high': { variant: 'danger', text: 'High Priority', icon: 'exclamation-triangle' },
      'medium': { variant: 'warning', text: 'Medium Priority', icon: 'exclamation-circle' },
      'normal': { variant: 'success', text: 'Normal', icon: 'check-circle' }
    };
    
    const config = priorityConfig[priority];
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
          <p className="mt-2">Loading pending applications...</p>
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
              <h2>Maker Dashboard</h2>
              <p className="text-muted">Welcome, {user?.fullName} - Review and verify loan applications</p>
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
              <i className="bi bi-file-earmark-check display-4 text-primary"></i>
              <h5 className="mt-2">{applications.length}</h5>
              <p className="text-muted mb-0">Pending Applications</p>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3}>
          <Card className="text-center">
            <Card.Body>
              <i className="bi bi-exclamation-triangle display-4 text-danger"></i>
              <h5 className="mt-2">
                {applications.filter(app => getPriorityLevel(app.submittedAt) === 'high').length}
              </h5>
              <p className="text-muted mb-0">High Priority</p>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3}>
          <Card className="text-center">
            <Card.Body>
              <i className="bi bi-clock display-4 text-warning"></i>
              <h5 className="mt-2">
                {applications.filter(app => {
                  const daysDiff = Math.floor((new Date() - new Date(app.submittedAt)) / (1000 * 60 * 60 * 24));
                  return daysDiff <= 1;
                }).length}
              </h5>
              <p className="text-muted mb-0">New Today</p>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3}>
          <Card className="text-center">
            <Card.Body>
              <i className="bi bi-graph-up display-4 text-success"></i>
              <h5 className="mt-2">85%</h5>
              <p className="text-muted mb-0">Approval Rate</p>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Applications Queue */}
      <Card>
        <Card.Header>
          <div className="d-flex justify-content-between align-items-center">
            <h5 className="mb-0">Application Queue</h5>
            <small className="text-muted">
              {applications.length} applications pending review
            </small>
          </div>
        </Card.Header>
        <Card.Body>
          {applications.length === 0 ? (
            <div className="text-center py-5">
              <i className="bi bi-check-circle display-1 text-success"></i>
              <h4 className="mt-3">All Caught Up!</h4>
              <p className="text-muted">No applications pending review at the moment.</p>
            </div>
          ) : (
            <Table responsive hover>
              <thead>
                <tr>
                  <th>Application ID</th>
                  <th>Applicant</th>
                  <th>Loan Type</th>
                  <th>Amount</th>
                  <th>Submitted</th>
                  <th>Priority</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {applications
                  .sort((a, b) => {
                    // Sort by priority first, then by submission date
                    const priorityOrder = { 'high': 3, 'medium': 2, 'normal': 1 };
                    const aPriority = getPriorityLevel(a.submittedAt);
                    const bPriority = getPriorityLevel(b.submittedAt);
                    
                    if (priorityOrder[aPriority] !== priorityOrder[bPriority]) {
                      return priorityOrder[bPriority] - priorityOrder[aPriority];
                    }
                    
                    return new Date(a.submittedAt) - new Date(b.submittedAt);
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
                      <td>{app.loanType || '-'}</td>
                      <td>{formatCurrency(app.desiredLoanAmount)}</td>
                      <td>{formatDate(app.submittedAt)}</td>
                      <td>{getPriorityBadge(getPriorityLevel(app.submittedAt))}</td>
                      <td>{getStatusBadge(app.status)}</td>
                      <td>
                        <Link 
                          to={`/maker/application/${app.applicationId}`}
                          className="btn btn-primary btn-sm"
                        >
                          <i className="bi bi-eye me-1"></i>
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

      {/* Quick Actions */}
      <Row className="mt-4">
        <Col md={4}>
          <Card>
            <Card.Body>
              <h6>Verification Guidelines</h6>
              <p className="text-muted">Review the latest verification guidelines and requirements.</p>
              <Button variant="outline-info" size="sm">
                <i className="bi bi-book me-2"></i>
                View Guidelines
              </Button>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4}>
          <Card>
            <Card.Body>
              <h6>Document Checklist</h6>
              <p className="text-muted">Ensure all required documents are properly verified.</p>
              <Button variant="outline-warning" size="sm">
                <i className="bi bi-list-check me-2"></i>
                View Checklist
              </Button>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4}>
          <Card>
            <Card.Body>
              <h6>Support</h6>
              <p className="text-muted">Need help with application review process?</p>
              <Button variant="outline-primary" size="sm">
                <i className="bi bi-question-circle me-2"></i>
                Get Help
              </Button>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default MakerDashboardPage;
