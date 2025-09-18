package com.loanapp.controller;

import com.loanapp.dto.LoanApplicationDTO;
import com.loanapp.model.ApplicationHistory;
import com.loanapp.model.LoanApplication;
import com.loanapp.model.User;
import com.loanapp.service.LoanService;
import com.loanapp.service.UserService;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/applicant")
@CrossOrigin(origins = "*")
public class LoanApplicationController {
    
    @Autowired
    private LoanService loanService;
    
    @Autowired
    private UserService userService;
    
    @PostMapping("/applications")
    public ResponseEntity<?> createApplication(@Valid @RequestBody LoanApplicationDTO loanApplicationDTO, 
                                             HttpServletRequest request) {
        try {
            Long userId = (Long) request.getAttribute("userId");
            User applicant = userService.getUserById(userId);
            LoanApplication loanApplication = loanApplicationDTO.toEntity();
            loanApplication.setApplicant(applicant);
            LoanApplication createdApplication = loanService.createLoanApplication(loanApplication, userId);
            return ResponseEntity.ok(LoanApplicationDTO.fromEntity(createdApplication));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error: " + e.getMessage());
        }
    }
    
    @PutMapping("/applications/{applicationId}")
    public ResponseEntity<?> updateApplication(@PathVariable Long applicationId,
                                             @Valid @RequestBody LoanApplicationDTO loanApplicationDTO,
                                             HttpServletRequest request) {
        try {
            Long userId = (Long) request.getAttribute("userId");
            LoanApplication existingApplication = loanService.getApplicationById(applicationId);
            
            // Check if user owns this application
            if (!existingApplication.getApplicant().getUserId().equals(userId)) {
                return ResponseEntity.status(HttpStatus.FORBIDDEN).body("Access denied");
            }
            
            // Update the existing application with DTO values
            LoanApplication loanApplication = loanApplicationDTO.toEntity();
            loanApplication.setApplicationId(applicationId);
            loanApplication.setApplicant(existingApplication.getApplicant());
            
            LoanApplication updatedApplication = loanService.updateLoanApplication(applicationId, loanApplication, userId);
            return ResponseEntity.ok(LoanApplicationDTO.fromEntity(updatedApplication));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error: " + e.getMessage());
        }
    }
    
    @PostMapping("/applications/{applicationId}/submit")
    public ResponseEntity<?> submitApplication(@PathVariable Long applicationId,
                                             HttpServletRequest request) {
        try {
            Long userId = (Long) request.getAttribute("userId");
            LoanApplication submittedApplication = loanService.submitApplication(applicationId, userId);
            return ResponseEntity.ok(LoanApplicationDTO.fromEntity(submittedApplication));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error: " + e.getMessage());
        }
    }
    
    @GetMapping("/applications")
    public ResponseEntity<?> getMyApplications(HttpServletRequest request) {
        try {
            Long userId = (Long) request.getAttribute("userId");
            List<LoanApplication> applications = loanService.getApplicationsByApplicant(userId);
            List<LoanApplicationDTO> applicationDTOs = applications.stream()
                .map(LoanApplicationDTO::fromEntity)
                .collect(Collectors.toList());
            return ResponseEntity.ok(applicationDTOs);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error: " + e.getMessage());
        }
    }
    
    @GetMapping("/applications/{applicationId}")
    public ResponseEntity<?> getApplication(@PathVariable Long applicationId,
                                          HttpServletRequest request) {
        try {
            Long userId = (Long) request.getAttribute("userId");
            LoanApplication application = loanService.getApplicationById(applicationId);
            
            // Check if user owns this application
            if (!application.getApplicant().getUserId().equals(userId)) {
                return ResponseEntity.status(HttpStatus.FORBIDDEN).body("Access denied");
            }
            
            return ResponseEntity.ok(LoanApplicationDTO.fromEntity(application));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error: " + e.getMessage());
        }
    }
    
    @GetMapping("/applications/{applicationId}/history")
    public ResponseEntity<?> getApplicationHistory(@PathVariable Long applicationId,
                                                 HttpServletRequest request) {
        try {
            Long userId = (Long) request.getAttribute("userId");
            LoanApplication application = loanService.getApplicationById(applicationId);
            
            // Check if user owns this application
            if (!application.getApplicant().getUserId().equals(userId)) {
                return ResponseEntity.status(HttpStatus.FORBIDDEN).body("Access denied");
            }
            
            List<ApplicationHistory> history = loanService.getApplicationHistory(applicationId);
            return ResponseEntity.ok(history);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error: " + e.getMessage());
        }
    }
}
