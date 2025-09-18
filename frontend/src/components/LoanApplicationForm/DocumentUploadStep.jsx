import React, { useState, useEffect } from 'react';
import { Row, Col, Card, Button, Alert, ListGroup, Badge } from 'react-bootstrap';
import { documentAPI } from '../../services/api';

const DocumentUploadStep = ({ applicationId }) => {
  const [documents, setDocuments] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const requiredDocuments = [
    { type: 'IDENTITY_PROOF', label: 'Proof of Identity', description: 'Aadhaar Card, Passport, or PAN Card' },
    { type: 'ADDRESS_PROOF', label: 'Proof of Address', description: 'Utility bill, Rent agreement, or Aadhaar Card' },
    { type: 'INCOME_PROOF', label: 'Proof of Income', description: 'Salary slips, ITR, or Financial statements' },
    { type: 'BANK_STATEMENTS', label: 'Bank Statements', description: 'Last 6-12 months bank statements' },
    { type: 'PHOTOGRAPH', label: 'Photograph', description: 'Recent passport-sized photograph' }
  ];

  useEffect(() => {
    if (applicationId) {
      loadDocuments();
    }
  }, [applicationId]);

  const loadDocuments = async () => {
    try {
      const response = await documentAPI.getDocumentsByApplication(applicationId);
      setDocuments(response.data);
    } catch (error) {
      setError('Failed to load documents');
    }
  };

  const handleFileUpload = async (documentType, file) => {
    if (!file) return;

    setUploading(true);
    setError('');
    setSuccess('');

    try {
      await documentAPI.uploadDocument(applicationId, file, documentType);
      setSuccess(`${file.name} uploaded successfully`);
      loadDocuments();
    } catch (error) {
      setError(`Failed to upload ${file.name}`);
    } finally {
      setUploading(false);
    }
  };

  const handleDeleteDocument = async (documentId) => {
    try {
      await documentAPI.deleteDocument(documentId);
      setSuccess('Document deleted successfully');
      loadDocuments();
    } catch (error) {
      setError('Failed to delete document');
    }
  };

  const getDocumentsByType = (type) => {
    return documents.filter(doc => doc.documentType === type);
  };

  const isDocumentTypeUploaded = (type) => {
    return getDocumentsByType(type).length > 0;
  };

  return (
    <div>
      <h5 className="mb-4">Document Upload</h5>
      
      {error && <Alert variant="danger">{error}</Alert>}
      {success && <Alert variant="success">{success}</Alert>}

      {!applicationId && (
        <Alert variant="warning">
          <i className="bi bi-exclamation-triangle me-2"></i>
          Please save your application first before uploading documents.
        </Alert>
      )}

      <Row>
        {requiredDocuments.map((docType) => (
          <Col md={6} key={docType.type} className="mb-4">
            <Card className="h-100">
              <Card.Header className="d-flex justify-content-between align-items-center">
                <div>
                  <strong>{docType.label}</strong>
                  {isDocumentTypeUploaded(docType.type) && (
                    <Badge bg="success" className="ms-2">
                      <i className="bi bi-check"></i>
                    </Badge>
                  )}
                </div>
              </Card.Header>
              <Card.Body>
                <p className="text-muted small">{docType.description}</p>
                
                {/* Upload Area */}
                <div 
                  className="document-upload-area mb-3"
                  onClick={() => document.getElementById(`file-${docType.type}`).click()}
                >
                  <i className="bi bi-cloud-upload display-6 text-muted"></i>
                  <p className="mb-0">Click to upload or drag and drop</p>
                  <small className="text-muted">PDF, JPG, PNG (Max 10MB)</small>
                </div>
                
                <input
                  type="file"
                  id={`file-${docType.type}`}
                  style={{ display: 'none' }}
                  accept=".pdf,.jpg,.jpeg,.png"
                  onChange={(e) => handleFileUpload(docType.type, e.target.files[0])}
                  disabled={!applicationId || uploading}
                />

                {/* Uploaded Documents */}
                {getDocumentsByType(docType.type).length > 0 && (
                  <ListGroup variant="flush">
                    {getDocumentsByType(docType.type).map((doc) => (
                      <ListGroup.Item key={doc.documentId} className="d-flex justify-content-between align-items-center px-0">
                        <div>
                          <small className="text-muted">{doc.originalFilename}</small>
                          <br />
                          <small className="text-muted">{doc.fileSize} bytes</small>
                        </div>
                        <div>
                          <Button
                            variant="outline-primary"
                            size="sm"
                            className="me-2"
                            onClick={() => window.open(`/api/documents/${doc.documentId}/download`)}
                          >
                            <i className="bi bi-download"></i>
                          </Button>
                          <Button
                            variant="outline-danger"
                            size="sm"
                            onClick={() => handleDeleteDocument(doc.documentId)}
                          >
                            <i className="bi bi-trash"></i>
                          </Button>
                        </div>
                      </ListGroup.Item>
                    ))}
                  </ListGroup>
                )}
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      <div className="alert alert-info">
        <i className="bi bi-info-circle me-2"></i>
        <strong>Document Guidelines:</strong>
        <ul className="mb-0 mt-2">
          <li>All documents should be clear and legible</li>
          <li>Supported formats: PDF, JPG, PNG</li>
          <li>Maximum file size: 10MB per document</li>
          <li>Ensure all required documents are uploaded before submission</li>
        </ul>
      </div>

      {uploading && (
        <div className="text-center">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Uploading...</span>
          </div>
          <p className="mt-2">Uploading document...</p>
        </div>
      )}
    </div>
  );
};

export default DocumentUploadStep;
