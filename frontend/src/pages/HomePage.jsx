import React from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { isAuthenticated } from '../utils/auth';
import './HomePage.css';

const HomePage = () => {
  return (
    <div className="homepage">
      {/* Animated Hero Section */}
      <div className="hero-section">
        <Container className="hero-content">
          <Row className="text-center">
            <Col>
              <h1 className="hero-title">Streamline Your Loan Origination</h1>
              <p className="hero-subtitle">
                Simplify loan applications, accelerate approvals, and manage your lending process with our comprehensive origination system.
              </p>
              <div className="hero-buttons">
                {!isAuthenticated() ? (
                  <>
                    <Link to="/register">
                      <Button variant="primary" size="lg" className="me-3 cta-button">
                        Start Your Application
                      </Button>
                    </Link>
                    <Link to="/login">
                      <Button variant="outline-light" size="lg" className="cta-button">
                        Access Your Account
                      </Button>
                    </Link>
                  </>
                ) : (
                  <Link to="/dashboard">
                    <Button variant="primary" size="lg" className="cta-button">
                      Go to Dashboard
                    </Button>
                  </Link>
                )}
              </div>
            </Col>
          </Row>
        </Container>
      </div>

      {/* Features Section */}
      <Container className="py-5">

      <Row className="mb-5">
        <Col md={4} className="mb-4">
          <div className="flip-card">
            <div className="flip-card-inner">
              <div className="flip-card-front">
                <i className="bi bi-person-plus display-4 text-primary mb-3"></i>
                <h5>Apply for Loan</h5>
                <p>Submit your loan application with required documents</p>
              </div>
              <div className="flip-card-back">
                <h5>Apply for Loan</h5>
                <p>Submit your loan application with all required documents and track its progress in real-time.</p>
                <i className="bi bi-file-earmark-text display-6 text-white"></i>
              </div>
            </div>
          </div>
        </Col>
        <Col md={4} className="mb-4">
          <div className="flip-card">
            <div className="flip-card-inner">
              <div className="flip-card-front">
                <i className="bi bi-check-circle display-4 text-success mb-3"></i>
                <h5>Maker Verification</h5>
                <p>First-level verification and document validation</p>
              </div>
              <div className="flip-card-back">
                <h5>Maker Verification</h5>
                <p>First-level verification of loan applications with document validation and data review.</p>
                <i className="bi bi-clipboard-check display-6 text-white"></i>
              </div>
            </div>
          </div>
        </Col>
        <Col md={4} className="mb-4">
          <div className="flip-card">
            <div className="flip-card-inner">
              <div className="flip-card-front">
                <i className="bi bi-award display-4 text-warning mb-3"></i>
                <h5>Checker Approval</h5>
                <p>Final approval with comprehensive review</p>
              </div>
              <div className="flip-card-back">
                <h5>Checker Approval</h5>
                <p>Final approval process with comprehensive review and decision-making authority.</p>
                <i className="bi bi-patch-check display-6 text-white"></i>
              </div>
            </div>
          </div>
        </Col>
      </Row>

      {/* Why Choose LoanFlow Section */}
      <Row className="text-center mb-5">
        <Col>
          <h2 className="section-title mb-2">Why Choose LoanFlow?</h2>
          <p className="section-subtitle mb-5">
            We've revolutionized the lending process with cutting-edge technology and customer-first approach.
          </p>
        </Col>
      </Row>

      <Row className="mb-5">
        <Col lg={4} md={6} className="mb-4">
          <div className="flip-card">
            <div className="flip-card-inner">
              <div className="flip-card-front">
                <i className="bi bi-shield-check display-4 text-primary mb-3"></i>
                <h5>Secure Processing</h5>
                <p>Bank-grade security with end-to-end encryption</p>
              </div>
              <div className="flip-card-back">
                <h5>Secure Processing</h5>
                <p>Bank-grade security with end-to-end encryption for all your financial data.</p>
                <i className="bi bi-lock-fill display-6 text-white"></i>
              </div>
            </div>
          </div>
        </Col>
        <Col lg={4} md={6} className="mb-4">
          <div className="flip-card">
            <div className="flip-card-inner">
              <div className="flip-card-front">
                <i className="bi bi-lightning-charge display-4 text-success mb-3"></i>
                <h5>Fast Approval</h5>
                <p>Get approved in as little as 24 hours</p>
              </div>
              <div className="flip-card-back">
                <h5>Fast Approval</h5>
                <p>Get your loan approved in as little as 24 hours with our streamlined process.</p>
                <i className="bi bi-stopwatch display-6 text-white"></i>
              </div>
            </div>
          </div>
        </Col>
        <Col lg={4} md={6} className="mb-4">
          <div className="flip-card">
            <div className="flip-card-inner">
              <div className="flip-card-front">
                <i className="bi bi-ui-checks display-4 text-info mb-3"></i>
                <h5>Easy Application</h5>
                <p>Simple, step-by-step process</p>
              </div>
              <div className="flip-card-back">
                <h5>Easy Application</h5>
                <p>Simple, step-by-step application process with real-time status updates.</p>
                <i className="bi bi-check2-circle display-6 text-white"></i>
              </div>
            </div>
          </div>
        </Col>
        <Col lg={4} md={6} className="mb-4">
          <div className="flip-card">
            <div className="flip-card-inner">
              <div className="flip-card-front">
                <i className="bi bi-people display-4 text-warning mb-3"></i>
                <h5>Expert Support</h5>
                <p>Dedicated loan specialists</p>
              </div>
              <div className="flip-card-back">
                <h5>Expert Support</h5>
                <p>Dedicated loan specialists to guide you through every step.</p>
                <i className="bi bi-headset display-6 text-white"></i>
              </div>
            </div>
          </div>
        </Col>
        <Col lg={4} md={6} className="mb-4">
          <div className="flip-card">
            <div className="flip-card-inner">
              <div className="flip-card-front">
                <i className="bi bi-folder-check display-4 text-danger mb-3"></i>
                <h5>Document Management</h5>
                <p>Secure document storage</p>
              </div>
              <div className="flip-card-back">
                <h5>Document Management</h5>
                <p>Upload and manage all your documents securely in one place.</p>
                <i className="bi bi-cloud-upload display-6 text-white"></i>
              </div>
            </div>
          </div>
        </Col>
        <Col lg={4} md={6} className="mb-4">
          <div className="flip-card">
            <div className="flip-card-inner">
              <div className="flip-card-front">
                <i className="bi bi-graph-up display-4 text-purple mb-3"></i>
                <h5>Competitive Rates</h5>
                <p>Best interest rates for you</p>
              </div>
              <div className="flip-card-back">
                <h5>Competitive Rates</h5>
                <p>Get the best interest rates tailored to your financial profile.</p>
                <i className="bi bi-percent display-6 text-white"></i>
              </div>
            </div>
          </div>
        </Col>
      </Row>

      {/* Our Loan Products Section */}
      <Row className="text-center mb-5 mt-5">
        <Col>
          <h2 className="section-title mb-2">Our Loan Products</h2>
          <p className="section-subtitle mb-5">
            Choose from our comprehensive range of loan products designed for every need.
          </p>
        </Col>
      </Row>

      <Row className="mb-5">
        <Col lg={3} md={6} className="mb-4">
          <Card className="h-100 product-card">
            <Card.Body className="text-center">
              <i className="bi bi-person-circle display-4 text-primary mb-3"></i>
              <Card.Title>Personal Loan</Card.Title>
              <div className="rate-badge mb-3">From 8.5% APR</div>
              <div className="amount-text mb-3">Up to ₹50 Lakhs</div>
              <Button variant="outline-primary" className="learn-more-btn">
                Learn More
              </Button>
            </Card.Body>
          </Card>
        </Col>
        <Col lg={3} md={6} className="mb-4">
          <Card className="h-100 product-card">
            <Card.Body className="text-center">
              <i className="bi bi-house-door display-4 text-success mb-3"></i>
              <Card.Title>Home Loan</Card.Title>
              <div className="rate-badge mb-3">From 7.2% APR</div>
              <div className="amount-text mb-3">Up to ₹5 Crores</div>
              <Button variant="outline-success" className="learn-more-btn">
                Learn More
              </Button>
            </Card.Body>
          </Card>
        </Col>
        <Col lg={3} md={6} className="mb-4">
          <Card className="h-100 product-card">
            <Card.Body className="text-center">
              <i className="bi bi-car-front display-4 text-info mb-3"></i>
              <Card.Title>Car Loan</Card.Title>
              <div className="rate-badge mb-3">From 7.8% APR</div>
              <div className="amount-text mb-3">Up to ₹1 Crore</div>
              <Button variant="outline-info" className="learn-more-btn">
                Learn More
              </Button>
            </Card.Body>
          </Card>
        </Col>
        <Col lg={3} md={6} className="mb-4">
          <Card className="h-100 product-card">
            <Card.Body className="text-center">
              <i className="bi bi-briefcase display-4 text-warning mb-3"></i>
              <Card.Title>Business Loan</Card.Title>
              <div className="rate-badge mb-3">From 9.2% APR</div>
              <div className="amount-text mb-3">Up to ₹2 Crores</div>
              <Button variant="outline-warning" className="learn-more-btn">
                Learn More
              </Button>
            </Card.Body>
          </Card>
        </Col>
      </Row>


      {/* Features Section */}
      <Row className="text-center mb-5 mt-5">
        <Col>
          <h2 className="section-title mb-2">Platform Features</h2>
          <p className="section-subtitle mb-5">
            Discover the powerful features that make our loan origination system stand out.
          </p>
        </Col>
      </Row>

      <Row className="mb-5">
        <Col lg={4} md={6} className="mb-4">
          <div className="flip-card">
            <div className="flip-card-inner">
              <div className="flip-card-front">
                <i className="bi bi-ui-checks-grid display-4 text-primary mb-3"></i>
                <h5>Multi-step Application</h5>
                <p>Comprehensive loan application form</p>
              </div>
              <div className="flip-card-back">
                <h5>Multi-step Application</h5>
                <p>User-friendly multi-step loan application form with progress tracking and validation at each step.</p>
                <i className="bi bi-list-check display-6 text-white"></i>
              </div>
            </div>
          </div>
        </Col>
        <Col lg={4} md={6} className="mb-4">
          <div className="flip-card">
            <div className="flip-card-inner">
              <div className="flip-card-front">
                <i className="bi bi-cloud-upload display-4 text-success mb-3"></i>
                <h5>Document Upload</h5>
                <p>Secure document management system</p>
              </div>
              <div className="flip-card-back">
                <h5>Document Upload</h5>
                <p>Secure document upload and verification system with automatic format validation and storage.</p>
                <i className="bi bi-file-earmark-check display-6 text-white"></i>
              </div>
            </div>
          </div>
        </Col>
        <Col lg={4} md={6} className="mb-4">
          <div className="flip-card">
            <div className="flip-card-inner">
              <div className="flip-card-front">
                <i className="bi bi-person-gear display-4 text-info mb-3"></i>
                <h5>Role-based Access</h5>
                <p>Secure user role management</p>
              </div>
              <div className="flip-card-back">
                <h5>Role-based Access</h5>
                <p>Advanced role-based access control ensuring users only see relevant features and data.</p>
                <i className="bi bi-shield-lock display-6 text-white"></i>
              </div>
            </div>
          </div>
        </Col>
        <Col lg={4} md={6} className="mb-4">
          <div className="flip-card">
            <div className="flip-card-inner">
              <div className="flip-card-front">
                <i className="bi bi-activity display-4 text-warning mb-3"></i>
                <h5>Real-time Tracking</h5>
                <p>Live application status updates</p>
              </div>
              <div className="flip-card-back">
                <h5>Real-time Tracking</h5>
                <p>Real-time status tracking with instant notifications and progress updates throughout the process.</p>
                <i className="bi bi-broadcast display-6 text-white"></i>
              </div>
            </div>
          </div>
        </Col>
        <Col lg={4} md={6} className="mb-4">
          <div className="flip-card">
            <div className="flip-card-inner">
              <div className="flip-card-front">
                <i className="bi bi-journal-text display-4 text-danger mb-3"></i>
                <h5>Audit Trail</h5>
                <p>Complete transaction history</p>
              </div>
              <div className="flip-card-back">
                <h5>Audit Trail</h5>
                <p>Comprehensive audit trail and history tracking for compliance and transparency.</p>
                <i className="bi bi-clock-history display-6 text-white"></i>
              </div>
            </div>
          </div>
        </Col>
      </Row>

      {/* Workflow Section */}
      <Row className="text-center mb-5 mt-5">
        <Col>
          <h2 className="section-title mb-2">Application Workflow</h2>
          <p className="section-subtitle mb-5">
            Follow our streamlined 4-step process for quick and efficient loan processing.
          </p>
        </Col>
      </Row>

      <Row className="mb-5">
        <Col lg={3} md={6} className="mb-4">
          <div className="flip-card workflow-card">
            <div className="flip-card-inner">
              <div className="flip-card-front">
                <div className="step-number">1</div>
                <i className="bi bi-person-plus display-4 text-primary mb-3"></i>
                <h5>Submit Application</h5>
                <p>Applicant submits loan application</p>
              </div>
              <div className="flip-card-back">
                <h5>Step 1: Submit</h5>
                <p>Applicant fills out the comprehensive loan application form with personal and financial details, uploads required documents.</p>
                <i className="bi bi-send display-6 text-white"></i>
              </div>
            </div>
          </div>
        </Col>
        <Col lg={3} md={6} className="mb-4">
          <div className="flip-card workflow-card">
            <div className="flip-card-inner">
              <div className="flip-card-front">
                <div className="step-number">2</div>
                <i className="bi bi-search display-4 text-info mb-3"></i>
                <h5>Maker Review</h5>
                <p>Maker verifies documents and data</p>
              </div>
              <div className="flip-card-back">
                <h5>Step 2: Review</h5>
                <p>Maker performs initial verification, validates documents, checks data accuracy, and conducts preliminary assessment.</p>
                <i className="bi bi-clipboard-data display-6 text-white"></i>
              </div>
            </div>
          </div>
        </Col>
        <Col lg={3} md={6} className="mb-4">
          <div className="flip-card workflow-card">
            <div className="flip-card-inner">
              <div className="flip-card-front">
                <div className="step-number">3</div>
                <i className="bi bi-clipboard-check display-4 text-warning mb-3"></i>
                <h5>Checker Approval</h5>
                <p>Checker makes final decision</p>
              </div>
              <div className="flip-card-back">
                <h5>Step 3: Approve</h5>
                <p>Checker conducts final review, makes approval decision based on risk assessment and company policies.</p>
                <i className="bi bi-award display-6 text-white"></i>
              </div>
            </div>
          </div>
        </Col>
        <Col lg={3} md={6} className="mb-4">
          <div className="flip-card workflow-card">
            <div className="flip-card-inner">
              <div className="flip-card-front">
                <div className="step-number">4</div>
                <i className="bi bi-check-circle display-4 text-success mb-3"></i>
                <h5>Final Status</h5>
                <p>Application approved or rejected</p>
              </div>
              <div className="flip-card-back">
                <h5>Step 4: Complete</h5>
                <p>Final decision communicated to applicant with detailed feedback and next steps for loan disbursement or reapplication.</p>
                <i className="bi bi-flag display-6 text-white"></i>
              </div>
            </div>
          </div>
        </Col>
      </Row>

      {/* Statistics Section */}
      <Row className="text-center mb-5 mt-5 py-5 stats-section">
        <Col>
          <h2 className="section-title mb-2">Our Impact</h2>
          <p className="section-subtitle mb-5">
            Numbers that speak for our excellence and customer satisfaction.
          </p>
        </Col>
      </Row>

      <Row className="mb-5 text-center">
        <Col md={3} className="mb-4">
          <div className="stat-card">
            <i className="bi bi-people display-4 text-primary mb-3"></i>
            <h3 className="stat-number">50,000+</h3>
            <p className="stat-label">Happy Customers</p>
          </div>
        </Col>
        <Col md={3} className="mb-4">
          <div className="stat-card">
            <i className="bi bi-currency-rupee display-4 text-success mb-3"></i>
            <h3 className="stat-number">₹500 Cr+</h3>
            <p className="stat-label">Loans Disbursed</p>
          </div>
        </Col>
        <Col md={3} className="mb-4">
          <div className="stat-card">
            <i className="bi bi-clock display-4 text-info mb-3"></i>
            <h3 className="stat-number">24 Hours</h3>
            <p className="stat-label">Average Approval Time</p>
          </div>
        </Col>
        <Col md={3} className="mb-4">
          <div className="stat-card">
            <i className="bi bi-star-fill display-4 text-warning mb-3"></i>
            <h3 className="stat-number">4.9/5</h3>
            <p className="stat-label">Customer Rating</p>
          </div>
        </Col>
      </Row>

      {/* Testimonials Section */}
      <Row className="text-center mb-5 mt-5">
        <Col>
          <h2 className="section-title mb-2">What Our Customers Say</h2>
          <p className="section-subtitle mb-5">
            Real experiences from real customers who trusted us with their financial needs.
          </p>
        </Col>
      </Row>

      <Row className="mb-5">
        <Col lg={4} md={6} className="mb-4">
          <div className="testimonial-card">
            <div className="testimonial-content">
              <i className="bi bi-quote display-4 text-primary mb-3"></i>
              <p>"LoanFlow made my home loan process incredibly smooth. Got approved in just 18 hours!"</p>
              <div className="testimonial-author">
                <strong>Priya Sharma</strong>
                <small className="text-muted">Home Loan Customer</small>
              </div>
            </div>
          </div>
        </Col>
        <Col lg={4} md={6} className="mb-4">
          <div className="testimonial-card">
            <div className="testimonial-content">
              <i className="bi bi-quote display-4 text-success mb-3"></i>
              <p>"Excellent customer service and competitive rates. Highly recommend for business loans."</p>
              <div className="testimonial-author">
                <strong>Rajesh Kumar</strong>
                <small className="text-muted">Business Loan Customer</small>
              </div>
            </div>
          </div>
        </Col>
        <Col lg={4} md={6} className="mb-4">
          <div className="testimonial-card">
            <div className="testimonial-content">
              <i className="bi bi-quote display-4 text-info mb-3"></i>
              <p>"The digital process is amazing. No paperwork hassles, everything online and transparent."</p>
              <div className="testimonial-author">
                <strong>Anita Patel</strong>
                <small className="text-muted">Personal Loan Customer</small>
              </div>
            </div>
          </div>
        </Col>
      </Row>
      </Container>
    </div>
  );
};

export default HomePage;
