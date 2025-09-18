package com.loanapp.model;

import com.fasterxml.jackson.annotation.*;
import jakarta.persistence.*;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

@Entity
@Table(name = "LOAN_APPLICATIONS")
public class LoanApplication {
    
    @Id
    @GeneratedValue(strategy = GenerationType.SEQUENCE, generator = "loan_app_seq")
    @SequenceGenerator(name = "loan_app_seq", sequenceName = "LOAN_APP_SEQ", allocationSize = 1)
    @Column(name = "APPLICATION_ID")
    private Long applicationId;
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "APPLICANT_ID", nullable = false)
    @JsonBackReference("user-loans")
    @JsonIgnoreProperties({"hibernateLazyInitializer", "handler"})
    private User applicant;
    
    // Personal Information
    @NotBlank
    @Size(max = 100)
    @Column(name = "FULL_NAME", nullable = false)
    private String fullName;
    
    @Column(name = "DATE_OF_BIRTH")
    private LocalDate dateOfBirth;
    
    @Size(max = 10)
    @Column(name = "GENDER")
    private String gender;
    
    @Size(max = 20)
    @Column(name = "MARITAL_STATUS")
    private String maritalStatus;
    
    @Size(max = 50)
    @Column(name = "NATIONALITY")
    private String nationality;
    
    @Column(name = "EXISTING_EMIS", precision = 15, scale = 2)
    @DecimalMin("0.0")
    private BigDecimal existingEMIs;
    
    @Size(max = 500)
    @Column(name = "CURRENT_ADDRESS")
    private String currentAddress;
    
    @Size(max = 500)
    @Column(name = "PERMANENT_ADDRESS")
    private String permanentAddress;
    
    // Contact Information
    @Size(max = 15)
    @Column(name = "MOBILE_NUMBER")
    private String mobileNumber;
    
    @Size(max = 100)
    @Column(name = "EMAIL_ADDRESS")
    private String emailAddress;
    
    // Employment Details
    @Size(max = 50)
    @Column(name = "EMPLOYMENT_STATUS")
    private String employmentStatus;
    
    @Size(max = 200)
    @Column(name = "COMPANY_NAME")
    private String companyName;
    
    @Size(max = 100)
    @Column(name = "OCCUPATION")
    private String occupation;
    
    @Column(name = "DATE_OF_JOINING")
    private LocalDate dateOfJoining;
    
    @Size(max = 500)
    @Column(name = "WORK_ADDRESS")
    private String workAddress;
    
    // Financial Details
    @DecimalMin("0.0")
    @Column(name = "MONTHLY_INCOME", precision = 15, scale = 2)
    private BigDecimal monthlyIncome;
    
    @DecimalMin("0.0")
    @Column(name = "OTHER_INCOME", precision = 15, scale = 2)
    private BigDecimal otherIncome;
    
    @Size(max = 200)
    @Column(name = "BANK_ACCOUNT_DETAILS")
    private String bankAccountDetails;
    
    // Loan Details
    @NotBlank
    @Size(max = 50)
    @Column(name = "LOAN_TYPE", nullable = false)
    private String loanType;
    
    @NotNull
    @DecimalMin("1000.0")
    @Column(name = "DESIRED_LOAN_AMOUNT", precision = 15, scale = 2, nullable = false)
    private BigDecimal desiredLoanAmount;
    
    @Column(name = "LOAN_TENURE_MONTHS")
    private Integer loanTenureMonths;
    
    @Size(max = 500)
    @Column(name = "LOAN_PURPOSE")
    private String loanPurpose;
    
    // Application Status and Workflow
    @Enumerated(EnumType.STRING)
    @Column(name = "STATUS", nullable = false)
    private ApplicationStatus status = ApplicationStatus.DRAFT;
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "ASSIGNED_MAKER_ID")
    @JsonIgnoreProperties({"hibernateLazyInitializer", "handler", "loanApplications"})
    private User assignedMaker;
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "ASSIGNED_CHECKER_ID")
    @JsonIgnoreProperties({"hibernateLazyInitializer", "handler", "loanApplications"})
    private User assignedChecker;
    
    @Column(name = "MAKER_NOTES", length = 2000)
    private String makerNotes;
    
    @Column(name = "CHECKER_NOTES", length = 2000)
    private String checkerNotes;
    
    @Column(name = "REJECTION_REASON", length = 1000)
    private String rejectionReason;
    
    // Timestamps
    @Column(name = "CREATED_AT")
    private LocalDateTime createdAt;
    
    @Column(name = "UPDATED_AT")
    private LocalDateTime updatedAt;
    
    @Column(name = "SUBMITTED_AT")
    private LocalDateTime submittedAt;
    
    @Column(name = "MAKER_PROCESSED_AT")
    private LocalDateTime makerProcessedAt;
    
    @Column(name = "CHECKER_PROCESSED_AT")
    private LocalDateTime checkerProcessedAt;
    
    @OneToMany(mappedBy = "loanApplication", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    @JsonManagedReference("loan-documents")
    private List<Document> documents;
    
    @OneToMany(mappedBy = "loanApplication", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    @JsonManagedReference("loan-history")
    private List<ApplicationHistory> applicationHistory;
    
    public enum ApplicationStatus {
        DRAFT, SUBMITTED, PENDING_WITH_MAKER, PENDING_WITH_CHECKER, APPROVED, REJECTED, RETURNED_TO_APPLICANT
    }
    
    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
        updatedAt = LocalDateTime.now();
    }
    
    @PreUpdate
    protected void onUpdate() {
        updatedAt = LocalDateTime.now();
    }
    
    // Constructors
    public LoanApplication() {}
    
    // Getters and Setters
    public Long getApplicationId() {
        return applicationId;
    }
    
    public void setApplicationId(Long applicationId) {
        this.applicationId = applicationId;
    }
    
    public User getApplicant() {
        return applicant;
    }
    
    public void setApplicant(User applicant) {
        this.applicant = applicant;
    }
    
    public String getFullName() {
        return fullName;
    }
    
    public void setFullName(String fullName) {
        this.fullName = fullName;
    }
    
    public LocalDate getDateOfBirth() {
        return dateOfBirth;
    }
    
    public void setDateOfBirth(LocalDate dateOfBirth) {
        this.dateOfBirth = dateOfBirth;
    }
    
    public String getGender() {
        return gender;
    }
    
    public void setGender(String gender) {
        this.gender = gender;
    }
    
    public String getMaritalStatus() {
        return maritalStatus;
    }
    
    public void setMaritalStatus(String maritalStatus) {
        this.maritalStatus = maritalStatus;
    }
    
    public String getNationality() {
        return nationality;
    }
    
    public void setNationality(String nationality) {
        this.nationality = nationality;
    }
    
    public String getCurrentAddress() {
        return currentAddress;
    }
    
    public void setCurrentAddress(String currentAddress) {
        this.currentAddress = currentAddress;
    }
    
    public String getPermanentAddress() {
        return permanentAddress;
    }
    
    public void setPermanentAddress(String permanentAddress) {
        this.permanentAddress = permanentAddress;
    }
    
    public String getMobileNumber() {
        return mobileNumber;
    }
    
    public void setMobileNumber(String mobileNumber) {
        this.mobileNumber = mobileNumber;
    }
    
    public String getEmailAddress() {
        return emailAddress;
    }
    
    public void setEmailAddress(String emailAddress) {
        this.emailAddress = emailAddress;
    }
    
    public String getEmploymentStatus() {
        return employmentStatus;
    }
    
    public void setEmploymentStatus(String employmentStatus) {
        this.employmentStatus = employmentStatus;
    }
    
    public String getCompanyName() {
        return companyName;
    }
    
    public void setCompanyName(String companyName) {
        this.companyName = companyName;
    }
    
    public String getOccupation() {
        return occupation;
    }
    
    public void setOccupation(String occupation) {
        this.occupation = occupation;
    }
    
    public LocalDate getDateOfJoining() {
        return dateOfJoining;
    }
    
    public void setDateOfJoining(LocalDate dateOfJoining) {
        this.dateOfJoining = dateOfJoining;
    }
    
    public String getWorkAddress() {
        return workAddress;
    }
    
    public void setWorkAddress(String workAddress) {
        this.workAddress = workAddress;
    }
    
    public BigDecimal getMonthlyIncome() {
        return monthlyIncome;
    }
    
    public void setMonthlyIncome(BigDecimal monthlyIncome) {
        this.monthlyIncome = monthlyIncome;
    }
    
    public BigDecimal getOtherIncome() {
        return otherIncome;
    }
    
    public void setOtherIncome(BigDecimal otherIncome) {
        this.otherIncome = otherIncome;
    }
    
    public BigDecimal getExistingEMIs() {
        return existingEMIs;
    }
    
    public void setExistingEMIs(BigDecimal existingEMIs) {
        this.existingEMIs = existingEMIs;
    }
    
    public String getBankAccountDetails() {
        return bankAccountDetails;
    }
    
    public void setBankAccountDetails(String bankAccountDetails) {
        this.bankAccountDetails = bankAccountDetails;
    }
    
    public String getLoanType() {
        return loanType;
    }
    
    public void setLoanType(String loanType) {
        this.loanType = loanType;
    }
    
    public BigDecimal getDesiredLoanAmount() {
        return desiredLoanAmount;
    }
    
    public void setDesiredLoanAmount(BigDecimal desiredLoanAmount) {
        this.desiredLoanAmount = desiredLoanAmount;
    }
    
    public Integer getLoanTenureMonths() {
        return loanTenureMonths;
    }
    
    public void setLoanTenureMonths(Integer loanTenureMonths) {
        this.loanTenureMonths = loanTenureMonths;
    }
    
    public String getLoanPurpose() {
        return loanPurpose;
    }
    
    public void setLoanPurpose(String loanPurpose) {
        this.loanPurpose = loanPurpose;
    }
    
    public ApplicationStatus getStatus() {
        return status;
    }
    
    public void setStatus(ApplicationStatus status) {
        this.status = status;
    }
    
    public User getAssignedMaker() {
        return assignedMaker;
    }
    
    public void setAssignedMaker(User assignedMaker) {
        this.assignedMaker = assignedMaker;
    }
    
    public User getAssignedChecker() {
        return assignedChecker;
    }
    
    public void setAssignedChecker(User assignedChecker) {
        this.assignedChecker = assignedChecker;
    }
    
    public String getMakerNotes() {
        return makerNotes;
    }
    
    public void setMakerNotes(String makerNotes) {
        this.makerNotes = makerNotes;
    }
    
    public String getCheckerNotes() {
        return checkerNotes;
    }
    
    public void setCheckerNotes(String checkerNotes) {
        this.checkerNotes = checkerNotes;
    }
    
    public String getRejectionReason() {
        return rejectionReason;
    }
    
    public void setRejectionReason(String rejectionReason) {
        this.rejectionReason = rejectionReason;
    }
    
    public LocalDateTime getCreatedAt() {
        return createdAt;
    }
    
    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }
    
    public LocalDateTime getUpdatedAt() {
        return updatedAt;
    }
    
    public void setUpdatedAt(LocalDateTime updatedAt) {
        this.updatedAt = updatedAt;
    }
    
    public LocalDateTime getSubmittedAt() {
        return submittedAt;
    }
    
    public void setSubmittedAt(LocalDateTime submittedAt) {
        this.submittedAt = submittedAt;
    }
    
    public LocalDateTime getMakerProcessedAt() {
        return makerProcessedAt;
    }
    
    public void setMakerProcessedAt(LocalDateTime makerProcessedAt) {
        this.makerProcessedAt = makerProcessedAt;
    }
    
    public LocalDateTime getCheckerProcessedAt() {
        return checkerProcessedAt;
    }
    
    public void setCheckerProcessedAt(LocalDateTime checkerProcessedAt) {
        this.checkerProcessedAt = checkerProcessedAt;
    }
    
    public List<Document> getDocuments() {
        return documents;
    }
    
    public void setDocuments(List<Document> documents) {
        this.documents = documents;
    }
    
    public List<ApplicationHistory> getApplicationHistory() {
        return applicationHistory;
    }
    
    public void setApplicationHistory(List<ApplicationHistory> applicationHistory) {
        this.applicationHistory = applicationHistory;
    }
}
