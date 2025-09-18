package com.loanapp.model;

import com.fasterxml.jackson.annotation.JsonBackReference;
import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import java.time.LocalDateTime;

@Entity
@Table(name = "DOCUMENTS")
public class Document {
    
    @Id
    @GeneratedValue(strategy = GenerationType.SEQUENCE, generator = "document_seq")
    @SequenceGenerator(name = "document_seq", sequenceName = "DOCUMENT_SEQ", allocationSize = 1)
    @Column(name = "DOCUMENT_ID")
    private Long documentId;
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "APPLICATION_ID", nullable = false)
    @JsonBackReference("loan-documents")
    private LoanApplication loanApplication;
    
    @NotBlank
    @Size(max = 100)
    @Column(name = "DOCUMENT_TYPE", nullable = false)
    private String documentType;
    
    @NotBlank
    @Size(max = 200)
    @Column(name = "ORIGINAL_FILENAME", nullable = false)
    private String originalFilename;
    
    @NotBlank
    @Size(max = 500)
    @Column(name = "FILE_PATH", nullable = false)
    private String filePath;
    
    @Size(max = 50)
    @Column(name = "FILE_SIZE")
    private String fileSize;
    
    @Size(max = 20)
    @Column(name = "CONTENT_TYPE")
    private String contentType;
    
    @Column(name = "UPLOADED_AT")
    private LocalDateTime uploadedAt;
    
    @Column(name = "IS_VERIFIED")
    private Boolean isVerified = false;
    
    @Size(max = 500)
    @Column(name = "VERIFICATION_NOTES")
    private String verificationNotes;
    
    @PrePersist
    protected void onCreate() {
        uploadedAt = LocalDateTime.now();
    }
    
    // Constructors
    public Document() {}
    
    public Document(LoanApplication loanApplication, String documentType, String originalFilename, 
                   String filePath, String fileSize, String contentType) {
        this.loanApplication = loanApplication;
        this.documentType = documentType;
        this.originalFilename = originalFilename;
        this.filePath = filePath;
        this.fileSize = fileSize;
        this.contentType = contentType;
    }
    
    // Getters and Setters
    public Long getDocumentId() {
        return documentId;
    }
    
    public void setDocumentId(Long documentId) {
        this.documentId = documentId;
    }
    
    public LoanApplication getLoanApplication() {
        return loanApplication;
    }
    
    public void setLoanApplication(LoanApplication loanApplication) {
        this.loanApplication = loanApplication;
    }
    
    public String getDocumentType() {
        return documentType;
    }
    
    public void setDocumentType(String documentType) {
        this.documentType = documentType;
    }
    
    public String getOriginalFilename() {
        return originalFilename;
    }
    
    public void setOriginalFilename(String originalFilename) {
        this.originalFilename = originalFilename;
    }
    
    public String getFilePath() {
        return filePath;
    }
    
    public void setFilePath(String filePath) {
        this.filePath = filePath;
    }
    
    public String getFileSize() {
        return fileSize;
    }
    
    public void setFileSize(String fileSize) {
        this.fileSize = fileSize;
    }
    
    public String getContentType() {
        return contentType;
    }
    
    public void setContentType(String contentType) {
        this.contentType = contentType;
    }
    
    public LocalDateTime getUploadedAt() {
        return uploadedAt;
    }
    
    public void setUploadedAt(LocalDateTime uploadedAt) {
        this.uploadedAt = uploadedAt;
    }
    
    public Boolean getIsVerified() {
        return isVerified;
    }
    
    public void setIsVerified(Boolean isVerified) {
        this.isVerified = isVerified;
    }
    
    public String getVerificationNotes() {
        return verificationNotes;
    }
    
    public void setVerificationNotes(String verificationNotes) {
        this.verificationNotes = verificationNotes;
    }
}
