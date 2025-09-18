import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Table, Badge, Alert, Modal, Form } from 'react-bootstrap';
import { useParams, useNavigate } from 'react-router-dom';
import { loanAPI, makerAPI, checkerAPI, documentAPI } from '../services/api';

const ApplicationDetailsPage = ({ userRole }) => {
  const [application, setApplication] = useState(null);
  const [documents, setDocuments] = useState([]);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [showActionModal, setShowActionModal] = useState(false);
  const [actionType, setActionType] = useState('');
  const [actionNotes, setActionNotes] = useState('');
  const [actionLoading, setActionLoading] = useState(false);
  
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    loadApplicationDetails();
  }, [id, userRole]);

  const loadApplicationDetails = async () => {
    try {
      let appResponse;
      let historyResponse;
      
      // Load application based on user role
      switch (userRole) {
        case 'LOAN_APPLICANT':
          appResponse = await loanAPI.getApplication(id);
          historyResponse = await loanAPI.getApplicationHistory(id);
          break;
        case 'MAKER':
          appResponse = await makerAPI.getApplication(id);
          historyResponse = await makerAPI.getApplicationHistory(id);
          break;
        case 'CHECKER':
          appResponse = await checkerAPI.getApplication(id);
          historyResponse = await checkerAPI.getApplicationHistory(id);
          break;
        default:
          throw new Error('Invalid user role');
      }
      
      setApplication(appResponse.data);
      setHistory(historyResponse.data);
      
      // Load documents
      const docsResponse = await documentAPI.getDocumentsByApplication(id);
      setDocuments(docsResponse.data);
      
    } catch (error) {
      setError('Failed to load application details');
    } finally {
      setLoading(false);
    }
  };

  const handleAction = async () => {
    setActionLoading(true);
    setError('');
    setSuccess('');

    try {
      let response;
      
      switch (userRole) {
        case 'MAKER':
          switch (actionType) {
            case 'verify':
              response = await makerAPI.verifyAndForward(id, actionNotes);
              break;
            case 'reject':
              response = await makerAPI.rejectApplication(id, actionNotes);
              break;
            case 'return':
              response = await makerAPI.returnToApplicant(id, actionNotes);
              break;
          }
          break;
        case 'CHECKER':
          switch (actionType) {
            case 'approve':
              response = await checkerAPI.approveApplication(id, actionNotes);
              break;
            case 'reject':
              response = await checkerAPI.rejectApplication(id, actionNotes);
              break;
            case 'return':
              response = await checkerAPI.returnToMaker(id, actionNotes);
              break;
          }
          break;
      }
      
      setSuccess(`Application ${actionType}d successfully`);
      setShowActionModal(false);
      setActionNotes('');
      loadApplicationDetails();
      
    } catch (error) {
      setError(`Failed to ${actionType} application`);
    } finally {
      setActionLoading(false);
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

  const formatDateTime = (date) => {
    return date ? new Date(date).toLocaleString() : '-';
  };

  const canTakeAction = () => {
    if (userRole === 'MAKER' && application?.status === 'PENDING_WITH_MAKER') return true;
    if (userRole === 'CHECKER' && application?.status === 'PENDING_WITH_CHECKER') return true;
    return false;
  };

  const openActionModal = (type) => {
    setActionType(type);
    setShowActionModal(true);
  };

  if (loading) {
    return (
      <Container className="py-4">
        <div className="text-center">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-2">Loading application details...</p>
        </div>
      </Container>
    );
  }

  if (!application) {
    return (
      <Container className="py-4">
        <Alert variant="danger">Application not found</Alert>
      </Container>
    );
  }

  return (
    <Container className="py-4">
      {/* Header */}
      <Row className="mb-4">
        <Col>
          <div className="d-flex justify-content-between align-items-center">
            <div>
              <h2>Application #{application.applicationId}</h2>
              <p className="text-muted mb-0">
                {getStatusBadge(application.status)} • Applied on {formatDate(application.createdAt)}
              </p>
            </div>
            <div>
              <Button variant="outline-secondary" onClick={() => navigate(-1)} className="me-2">
                <i className="bi bi-arrow-left me-2"></i>
                Back
              </Button>
              {canTakeAction() && (
                <div className="btn-group">
                  {userRole === 'MAKER' && (
                    <>
                      <Button variant="success" onClick={() => openActionModal('verify')}>
                        <i className="bi bi-check-circle me-2"></i>
                        Verify & Forward
                      </Button>
                      <Button variant="warning" onClick={() => openActionModal('return')}>
                        <i className="bi bi-arrow-return-left me-2"></i>
                        Return
                      </Button>
                      <Button variant="danger" onClick={() => openActionModal('reject')}>
                        <i className="bi bi-x-circle me-2"></i>
                        Reject
                      </Button>
                    </>
                  )}
                  {userRole === 'CHECKER' && (
                    <>
                      <Button variant="success" onClick={() => openActionModal('approve')}>
                        <i className="bi bi-check-circle me-2"></i>
                        Approve
                      </Button>
                      <Button variant="warning" onClick={() => openActionModal('return')}>
                        <i className="bi bi-arrow-return-left me-2"></i>
                        Return to Maker
                      </Button>
                      <Button variant="danger" onClick={() => openActionModal('reject')}>
                        <i className="bi bi-x-circle me-2"></i>
                        Reject
                      </Button>
                    </>
                  )}
                </div>
              )}
            </div>
          </div>
        </Col>
      </Row>

      {error && <Alert variant="danger">{error}</Alert>}
      {success && <Alert variant="success">{success}</Alert>}

      <Row>
        <Col lg={8}>
          {/* Personal Information */}
          <Card className="mb-4">
            <Card.Header>
              <h5 className="mb-0">Personal Information</h5>
            </Card.Header>
            <Card.Body>
              <Row>
                <Col md={6}>
                  <Table borderless size="sm">
                    <tbody>
                      <tr>
                        <td><strong>Full Name:</strong></td>
                        <td>{application.fullName}</td>
                      </tr>
                      <tr>
                        <td><strong>Date of Birth:</strong></td>
                        <td>{formatDate(application.dateOfBirth)}</td>
                      </tr>
                      <tr>
                        <td><strong>Gender:</strong></td>
                        <td>{application.gender || '-'}</td>
                      </tr>
                      <tr>
                        <td><strong>Marital Status:</strong></td>
                        <td>{application.maritalStatus || '-'}</td>
                      </tr>
                    </tbody>
                  </Table>
                </Col>
                <Col md={6}>
                  <Table borderless size="sm">
                    <tbody>
                      <tr>
                        <td><strong>Mobile:</strong></td>
                        <td>{application.mobileNumber}</td>
                      </tr>
                      <tr>
                        <td><strong>Email:</strong></td>
                        <td>{application.emailAddress}</td>
                      </tr>
                      <tr>
                        <td><strong>Current Address:</strong></td>
                        <td>{application.currentAddress}</td>
                      </tr>
                    </tbody>
                  </Table>
                </Col>
              </Row>
            </Card.Body>
          </Card>

          {/* Employment & Financial Details */}
          <Card className="mb-4">
            <Card.Header>
              <h5 className="mb-0">Employment & Financial Details</h5>
            </Card.Header>
            <Card.Body>
              <Row>
                <Col md={6}>
                  <Table borderless size="sm">
                    <tbody>
                      <tr>
                        <td><strong>Employment Status:</strong></td>
                        <td>{application.employmentStatus || '-'}</td>
                      </tr>
                      <tr>
                        <td><strong>Company:</strong></td>
                        <td>{application.companyName || '-'}</td>
                      </tr>
                      <tr>
                        <td><strong>Monthly Income:</strong></td>
                        <td>{formatCurrency(application.monthlyIncome)}</td>
                      </tr>
                      <tr>
                        <td><strong>Other Income:</strong></td>
                        <td>{formatCurrency(application.otherIncome)}</td>
                      </tr>
                    </tbody>
                  </Table>
                </Col>
                <Col md={6}>
                  <Table borderless size="sm">
                    <tbody>
                      <tr>
                        <td><strong>Existing EMIs:</strong></td>
                        <td>{formatCurrency(application.existingEmis)}</td>
                      </tr>
                      <tr>
                        <td><strong>Net Income:</strong></td>
                        <td className="text-success">
                          <strong>
                            {formatCurrency(
                              (parseFloat(application.monthlyIncome || 0) + 
                               parseFloat(application.otherIncome || 0) - 
                               parseFloat(application.existingEmis || 0))
                            )}
                          </strong>
                        </td>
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
              <h5 className="mb-0">Loan Details</h5>
            </Card.Header>
            <Card.Body>
              <Row>
                <Col md={6}>
                  <Table borderless size="sm">
                    <tbody>
                      <tr>
                        <td><strong>Loan Type:</strong></td>
                        <td>{application.loanType}</td>
                      </tr>
                      <tr>
                        <td><strong>Desired Amount:</strong></td>
                        <td><strong>{formatCurrency(application.desiredLoanAmount)}</strong></td>
                      </tr>
                    </tbody>
                  </Table>
                </Col>
                <Col md={6}>
                  <Table borderless size="sm">
                    <tbody>
                      <tr>
                        <td><strong>Tenure:</strong></td>
                        <td>{application.loanTenureMonths} months</td>
                      </tr>
                      <tr>
                        <td><strong>Purpose:</strong></td>
                        <td>{application.loanPurpose || '-'}</td>
                      </tr>
                    </tbody>
                  </Table>
                </Col>
              </Row>
            </Card.Body>
          </Card>

          {/* Documents */}
          <Card className="mb-4">
            <Card.Header>
              <h5 className="mb-0">Documents ({documents.length})</h5>
            </Card.Header>
            <Card.Body>
              {documents.length === 0 ? (
                <p className="text-muted">No documents uploaded</p>
              ) : (
                <Table responsive>
                  <thead>
                    <tr>
                      <th>Document Type</th>
                      <th>File Name</th>
                      <th>Upload Date</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {documents.map((doc) => (
                      <tr key={doc.documentId}>
                        <td>{doc.documentType.replace('_', ' ')}</td>
                        <td>{doc.originalFilename}</td>
                        <td>{formatDate(doc.uploadedAt)}</td>
                        <td>
                          {doc.isVerified ? (
                            <Badge bg="success">Verified</Badge>
                          ) : (
                            <Badge bg="warning">Pending</Badge>
                          )}
                        </td>
                        <td>
                          <Button
                            variant="outline-primary"
                            size="sm"
                            onClick={() => window.open(`/api/documents/${doc.documentId}/download`)}
                          >
                            <i className="bi bi-download"></i>
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              )}
            </Card.Body>
          </Card>
        </Col>

        <Col lg={4}>
          {/* Application Timeline */}
          <Card>
            <Card.Header>
              <h5 className="mb-0">Application Timeline</h5>
            </Card.Header>
            <Card.Body>
              {history.length === 0 ? (
                <p className="text-muted">No history available</p>
              ) : (
                <div className="timeline">
                  {history.map((entry, index) => (
                    <div key={entry.historyId} className="timeline-item">
                      <div className="timeline-marker">
                        <i className="bi bi-circle-fill"></i>
                      </div>
                      <div className="timeline-content">
                        <h6 className="mb-1">{entry.action.replace('_', ' ')}</h6>
                        <p className="text-muted small mb-1">
                          by {entry.user?.fullName} • {formatDateTime(entry.actionTimestamp)}
                        </p>
                        {entry.comments && (
                          <p className="small mb-0">{entry.comments}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </Card.Body>
          </Card>

          {/* Notes */}
          {(application.makerNotes || application.checkerNotes) && (
            <Card className="mt-4">
              <Card.Header>
                <h5 className="mb-0">Review Notes</h5>
              </Card.Header>
              <Card.Body>
                {application.makerNotes && (
                  <div className="mb-3">
                    <h6>Maker Notes:</h6>
                    <p className="text-muted">{application.makerNotes}</p>
                  </div>
                )}
                {application.checkerNotes && (
                  <div>
                    <h6>Checker Notes:</h6>
                    <p className="text-muted">{application.checkerNotes}</p>
                  </div>
                )}
              </Card.Body>
            </Card>
          )}
        </Col>
      </Row>

      {/* Action Modal */}
      <Modal show={showActionModal} onHide={() => setShowActionModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>
            {actionType === 'verify' && 'Verify and Forward'}
            {actionType === 'approve' && 'Approve Application'}
            {actionType === 'reject' && 'Reject Application'}
            {actionType === 'return' && 'Return Application'}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form.Group>
            <Form.Label>
              {actionType === 'reject' ? 'Rejection Reason *' : 'Notes'}
            </Form.Label>
            <Form.Control
              as="textarea"
              rows={4}
              value={actionNotes}
              onChange={(e) => setActionNotes(e.target.value)}
              placeholder={`Enter ${actionType === 'reject' ? 'rejection reason' : 'notes'}...`}
              required={actionType === 'reject'}
            />
          </Form.Group>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowActionModal(false)}>
            Cancel
          </Button>
          <Button
            variant={actionType === 'reject' ? 'danger' : 'primary'}
            onClick={handleAction}
            disabled={actionLoading || (actionType === 'reject' && !actionNotes.trim())}
          >
            {actionLoading ? (
              <>
                <span className="spinner-border spinner-border-sm me-2"></span>
                Processing...
              </>
            ) : (
              `${actionType.charAt(0).toUpperCase() + actionType.slice(1)} Application`
            )}
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
};

export default ApplicationDetailsPage;
