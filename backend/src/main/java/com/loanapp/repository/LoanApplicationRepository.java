package com.loanapp.repository;

import com.loanapp.model.LoanApplication;
import com.loanapp.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface LoanApplicationRepository extends JpaRepository<LoanApplication, Long> {
    
    List<LoanApplication> findByApplicant(User applicant);
    
    List<LoanApplication> findByStatus(LoanApplication.ApplicationStatus status);
    
    List<LoanApplication> findByAssignedMaker(User maker);
    
    List<LoanApplication> findByAssignedChecker(User checker);
    
    @Query("SELECT la FROM LoanApplication la WHERE la.status = :status ORDER BY la.submittedAt ASC")
    List<LoanApplication> findByStatusOrderBySubmittedAt(@Param("status") LoanApplication.ApplicationStatus status);
    
    @Query("SELECT la FROM LoanApplication la WHERE la.applicant.userId = :applicantId ORDER BY la.createdAt DESC")
    List<LoanApplication> findByApplicantIdOrderByCreatedAtDesc(@Param("applicantId") Long applicantId);
    
    @Query("SELECT la FROM LoanApplication la WHERE la.assignedMaker.userId = :makerId AND la.status = 'PENDING_WITH_MAKER' ORDER BY la.submittedAt ASC")
    List<LoanApplication> findPendingApplicationsForMaker(@Param("makerId") Long makerId);
    
    @Query("SELECT la FROM LoanApplication la WHERE la.assignedChecker.userId = :checkerId AND la.status = 'PENDING_WITH_CHECKER' ORDER BY la.makerProcessedAt ASC")
    List<LoanApplication> findPendingApplicationsForChecker(@Param("checkerId") Long checkerId);
    
    @Query("SELECT COUNT(la) FROM LoanApplication la WHERE la.status = :status")
    Long countByStatus(@Param("status") LoanApplication.ApplicationStatus status);
}
