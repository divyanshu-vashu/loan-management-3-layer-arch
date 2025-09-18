package com.loanapp.repository;

import com.loanapp.model.Document;
import com.loanapp.model.LoanApplication;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface DocumentRepository extends JpaRepository<Document, Long> {
    
    List<Document> findByLoanApplication(LoanApplication loanApplication);
    
    List<Document> findByLoanApplicationAndDocumentType(LoanApplication loanApplication, String documentType);
    
    @Query("SELECT d FROM Document d WHERE d.loanApplication.applicationId = :applicationId ORDER BY d.uploadedAt DESC")
    List<Document> findByApplicationIdOrderByUploadedAtDesc(@Param("applicationId") Long applicationId);
    
    @Query("SELECT d FROM Document d WHERE d.loanApplication.applicationId = :applicationId AND d.documentType = :documentType")
    List<Document> findByApplicationIdAndDocumentType(@Param("applicationId") Long applicationId, @Param("documentType") String documentType);
    
    @Query("SELECT COUNT(d) FROM Document d WHERE d.loanApplication.applicationId = :applicationId")
    Long countByApplicationId(@Param("applicationId") Long applicationId);
}
