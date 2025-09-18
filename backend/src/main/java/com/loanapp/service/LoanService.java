package com.loanapp.service;

import com.loanapp.model.ApplicationHistory;
import com.loanapp.model.LoanApplication;
import com.loanapp.model.User;
import com.loanapp.repository.ApplicationHistoryRepository;
import com.loanapp.repository.LoanApplicationRepository;
import com.loanapp.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
@Transactional
public class LoanService {
    
    @Autowired
    private LoanApplicationRepository loanApplicationRepository;
    
    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private ApplicationHistoryRepository applicationHistoryRepository;
    
    public LoanApplication createLoanApplication(LoanApplication loanApplication, Long applicantId) {
        User applicant = userRepository.findById(applicantId)
                .orElseThrow(() -> new RuntimeException("Applicant not found"));
        
        loanApplication.setApplicant(applicant);
        loanApplication.setStatus(LoanApplication.ApplicationStatus.SUBMITTED);
        loanApplication.setSubmittedAt(LocalDateTime.now());
        
        // Assign to next available maker
        User assignedMaker = assignToNextMaker();
        loanApplication.setAssignedMaker(assignedMaker);
        
        LoanApplication savedApplication = loanApplicationRepository.save(loanApplication);
        
        // Create history entry
        createHistoryEntry(savedApplication, applicant, "APPLICATION_CREATED", 
                          null, LoanApplication.ApplicationStatus.SUBMITTED, "Application created and submitted");
        
        return savedApplication;
    }
    
    public LoanApplication updateLoanApplication(Long applicationId, LoanApplication updatedApplication, Long userId) {
        LoanApplication existingApplication = loanApplicationRepository.findById(applicationId)
                .orElseThrow(() -> new RuntimeException("Application not found"));
        
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        // Check if user has permission to update
        if (!existingApplication.getApplicant().getUserId().equals(userId) && 
            !user.getRole().equals(User.UserRole.MAKER) && 
            !user.getRole().equals(User.UserRole.CHECKER)) {
            throw new RuntimeException("Unauthorized to update this application");
        }
        
        // Update fields
        updateApplicationFields(existingApplication, updatedApplication);
        
        LoanApplication savedApplication = loanApplicationRepository.save(existingApplication);
        
        // Create history entry
        createHistoryEntry(savedApplication, user, "APPLICATION_UPDATED", 
                          null, null, "Application updated");
        
        return savedApplication;
    }
    
    public LoanApplication submitApplication(Long applicationId, Long applicantId) {
        LoanApplication application = loanApplicationRepository.findById(applicationId)
                .orElseThrow(() -> new RuntimeException("Application not found"));
        
        User applicant = userRepository.findById(applicantId)
                .orElseThrow(() -> new RuntimeException("Applicant not found"));
        
        if (!application.getApplicant().getUserId().equals(applicantId)) {
            throw new RuntimeException("Unauthorized to submit this application");
        }
        
        if (!application.getStatus().equals(LoanApplication.ApplicationStatus.SUBMITTED)) {
            throw new RuntimeException("Application is already in a submitted state");
        }
        
        LoanApplication.ApplicationStatus oldStatus = application.getStatus();
        application.setStatus(LoanApplication.ApplicationStatus.PENDING_WITH_MAKER);
        
        LoanApplication savedApplication = loanApplicationRepository.save(application);
        
        // Create history entry
        createHistoryEntry(savedApplication, applicant, "APPLICATION_SUBMITTED", 
                          oldStatus, LoanApplication.ApplicationStatus.PENDING_WITH_MAKER, 
                          "Application submitted for maker review");
        
        return savedApplication;
    }
    
    public LoanApplication makerAction(Long applicationId, Long makerId, String action, String notes) {
        LoanApplication application = loanApplicationRepository.findById(applicationId)
                .orElseThrow(() -> new RuntimeException("Application not found"));
        
        User maker = userRepository.findById(makerId)
                .orElseThrow(() -> new RuntimeException("Maker not found"));
        
        if (!maker.getRole().equals(User.UserRole.MAKER)) {
            throw new RuntimeException("User is not authorized as a maker");
        }
        
        LoanApplication.ApplicationStatus status = application.getStatus();
        if (!(status == LoanApplication.ApplicationStatus.PENDING_WITH_MAKER || 
              status == LoanApplication.ApplicationStatus.SUBMITTED || 
              status == LoanApplication.ApplicationStatus.DRAFT)) {
            throw new RuntimeException("Application is not pending with maker");
        }
        
        LoanApplication.ApplicationStatus oldStatus = application.getStatus();
        LoanApplication.ApplicationStatus newStatus;
        
        switch (action.toUpperCase()) {
            case "VERIFY_AND_FORWARD":
                User assignedChecker = assignToNextChecker();
                application.setAssignedChecker(assignedChecker);
                newStatus = LoanApplication.ApplicationStatus.PENDING_WITH_CHECKER;
                application.setMakerProcessedAt(LocalDateTime.now());
                break;
            case "REJECT":
                newStatus = LoanApplication.ApplicationStatus.REJECTED;
                application.setRejectionReason(notes);
                break;
            case "RETURN_TO_APPLICANT":
                newStatus = LoanApplication.ApplicationStatus.RETURNED_TO_APPLICANT;
                break;
            default:
                throw new RuntimeException("Invalid maker action: " + action);
        }
        
        application.setStatus(newStatus);
        application.setMakerNotes(notes);
        
        LoanApplication savedApplication = loanApplicationRepository.save(application);
        
        // Create history entry
        createHistoryEntry(savedApplication, maker, action, oldStatus, newStatus, notes);
        
        return savedApplication;
    }
    
    public LoanApplication checkerAction(Long applicationId, Long checkerId, String action, String notes) {
        LoanApplication application = loanApplicationRepository.findById(applicationId)
                .orElseThrow(() -> new RuntimeException("Application not found"));
        
        User checker = userRepository.findById(checkerId)
                .orElseThrow(() -> new RuntimeException("Checker not found"));
        
        if (!checker.getRole().equals(User.UserRole.CHECKER)) {
            throw new RuntimeException("User is not authorized as a checker");
        }
        
        if (!application.getStatus().equals(LoanApplication.ApplicationStatus.PENDING_WITH_CHECKER)) {
            throw new RuntimeException("Application is not pending with checker");
        }
        
        LoanApplication.ApplicationStatus oldStatus = application.getStatus();
        LoanApplication.ApplicationStatus newStatus;
        
        switch (action.toUpperCase()) {
            case "APPROVE":
                newStatus = LoanApplication.ApplicationStatus.APPROVED;
                break;
            case "REJECT":
                newStatus = LoanApplication.ApplicationStatus.REJECTED;
                application.setRejectionReason(notes);
                break;
            case "RETURN_TO_MAKER":
                newStatus = LoanApplication.ApplicationStatus.PENDING_WITH_MAKER;
                break;
            default:
                throw new RuntimeException("Invalid checker action: " + action);
        }
        
        application.setStatus(newStatus);
        application.setCheckerNotes(notes);
        application.setCheckerProcessedAt(LocalDateTime.now());
        
        LoanApplication savedApplication = loanApplicationRepository.save(application);
        
        // Create history entry
        createHistoryEntry(savedApplication, checker, action, oldStatus, newStatus, notes);
        
        return savedApplication;
    }
    
    public List<LoanApplication> getApplicationsByApplicant(Long applicantId) {
        return loanApplicationRepository.findByApplicantIdOrderByCreatedAtDesc(applicantId);
    }
    
    public List<LoanApplication> getPendingApplicationsForMaker(Long makerId) {
        return loanApplicationRepository.findPendingApplicationsForMaker(makerId);
    }
    
    public List<LoanApplication> getPendingApplicationsForChecker(Long checkerId) {
        return loanApplicationRepository.findPendingApplicationsForChecker(checkerId);
    }
    
    public LoanApplication getApplicationById(Long applicationId) {
        return loanApplicationRepository.findById(applicationId)
                .orElseThrow(() -> new RuntimeException("Application not found"));
    }
    
    public List<ApplicationHistory> getApplicationHistory(Long applicationId) {
        return applicationHistoryRepository.findByApplicationIdOrderByTimestampDesc(applicationId);
    }
    
    private User assignToNextMaker() {
        List<User> makers = userRepository.findActiveUsersByRole(User.UserRole.MAKER);
        if (makers.isEmpty()) {
            throw new RuntimeException("No active makers available");
        }
        // Simple round-robin assignment - can be enhanced with workload balancing
        return makers.get(0);
    }
    
    private User assignToNextChecker() {
        List<User> checkers = userRepository.findActiveUsersByRole(User.UserRole.CHECKER);
        if (checkers.isEmpty()) {
            throw new RuntimeException("No active checkers available");
        }
        // Simple round-robin assignment - can be enhanced with workload balancing
        return checkers.get(0);
    }
    
    private void createHistoryEntry(LoanApplication application, User user, String action, 
                                   LoanApplication.ApplicationStatus fromStatus, 
                                   LoanApplication.ApplicationStatus toStatus, String comments) {
        ApplicationHistory history = new ApplicationHistory(application, user, action, fromStatus, toStatus, comments);
        applicationHistoryRepository.save(history);
    }
    
    private void updateApplicationFields(LoanApplication existing, LoanApplication updated) {
        // Personal Information
        if (updated.getFullName() != null) existing.setFullName(updated.getFullName());
        if (updated.getDateOfBirth() != null) existing.setDateOfBirth(updated.getDateOfBirth());
        if (updated.getGender() != null) existing.setGender(updated.getGender());
        if (updated.getMaritalStatus() != null) existing.setMaritalStatus(updated.getMaritalStatus());
        if (updated.getNationality() != null) existing.setNationality(updated.getNationality());
        if (updated.getCurrentAddress() != null) existing.setCurrentAddress(updated.getCurrentAddress());
        if (updated.getPermanentAddress() != null) existing.setPermanentAddress(updated.getPermanentAddress());
        
        // Contact Information
        if (updated.getMobileNumber() != null) existing.setMobileNumber(updated.getMobileNumber());
        if (updated.getEmailAddress() != null) existing.setEmailAddress(updated.getEmailAddress());
        
        // Employment Details
        if (updated.getEmploymentStatus() != null) existing.setEmploymentStatus(updated.getEmploymentStatus());
        if (updated.getCompanyName() != null) existing.setCompanyName(updated.getCompanyName());
        if (updated.getOccupation() != null) existing.setOccupation(updated.getOccupation());
        if (updated.getDateOfJoining() != null) existing.setDateOfJoining(updated.getDateOfJoining());
        if (updated.getWorkAddress() != null) existing.setWorkAddress(updated.getWorkAddress());
        
        // Financial Details
        if (updated.getMonthlyIncome() != null) existing.setMonthlyIncome(updated.getMonthlyIncome());
        if (updated.getOtherIncome() != null) existing.setOtherIncome(updated.getOtherIncome());
        if (updated.getExistingEMIs() != null) existing.setExistingEMIs(updated.getExistingEMIs());
        if (updated.getBankAccountDetails() != null) existing.setBankAccountDetails(updated.getBankAccountDetails());
        
        // Loan Details
        if (updated.getLoanType() != null) existing.setLoanType(updated.getLoanType());
        if (updated.getDesiredLoanAmount() != null) existing.setDesiredLoanAmount(updated.getDesiredLoanAmount());
        if (updated.getLoanTenureMonths() != null) existing.setLoanTenureMonths(updated.getLoanTenureMonths());
        if (updated.getLoanPurpose() != null) existing.setLoanPurpose(updated.getLoanPurpose());
    }
}
