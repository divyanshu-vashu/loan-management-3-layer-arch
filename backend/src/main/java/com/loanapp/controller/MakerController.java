package com.loanapp.controller;

import com.loanapp.model.ApplicationHistory;
import com.loanapp.model.LoanApplication;
import com.loanapp.service.LoanService;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/maker")
@CrossOrigin(origins = "*")
public class MakerController {
    
    @Autowired
    private LoanService loanService;
    
    @GetMapping("/applications")
    public ResponseEntity<?> getPendingApplications(HttpServletRequest request) {
        try {
            Long userId = (Long) request.getAttribute("userId");
            List<LoanApplication> applications = loanService.getPendingApplicationsForMaker(userId);
            return ResponseEntity.ok(applications);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error: " + e.getMessage());
        }
    }
    
    @GetMapping("/applications/{applicationId}")
    public ResponseEntity<?> getApplication(@PathVariable Long applicationId) {
        try {
            LoanApplication application = loanService.getApplicationById(applicationId);
            return ResponseEntity.ok(application);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error: " + e.getMessage());
        }
    }
    
    @PostMapping("/applications/{applicationId}/verify")
    public ResponseEntity<?> verifyAndForward(@PathVariable Long applicationId,
                                            @RequestBody Map<String, String> request,
                                            HttpServletRequest httpRequest) {
        try {
            Long userId = (Long) httpRequest.getAttribute("userId");
            String notes = request.get("notes");
            
            LoanApplication application = loanService.makerAction(applicationId, userId, "VERIFY_AND_FORWARD", notes);
            return ResponseEntity.ok(application);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error: " + e.getMessage());
        }
    }
    
    @PostMapping("/applications/{applicationId}/reject")
    public ResponseEntity<?> rejectApplication(@PathVariable Long applicationId,
                                             @RequestBody Map<String, String> request,
                                             HttpServletRequest httpRequest) {
        try {
            Long userId = (Long) httpRequest.getAttribute("userId");
            String reason = request.get("reason");
            
            if (reason == null || reason.trim().isEmpty()) {
                return ResponseEntity.badRequest().body("Rejection reason is required");
            }
            
            LoanApplication application = loanService.makerAction(applicationId, userId, "REJECT", reason);
            return ResponseEntity.ok(application);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error: " + e.getMessage());
        }
    }
    
    @PostMapping("/applications/{applicationId}/return")
    public ResponseEntity<?> returnToApplicant(@PathVariable Long applicationId,
                                             @RequestBody Map<String, String> request,
                                             HttpServletRequest httpRequest) {
        try {
            Long userId = (Long) httpRequest.getAttribute("userId");
            String notes = request.get("notes");
            
            LoanApplication application = loanService.makerAction(applicationId, userId, "RETURN_TO_APPLICANT", notes);
            return ResponseEntity.ok(application);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error: " + e.getMessage());
        }
    }
    
    @GetMapping("/applications/{applicationId}/history")
    public ResponseEntity<?> getApplicationHistory(@PathVariable Long applicationId) {
        try {
            List<ApplicationHistory> history = loanService.getApplicationHistory(applicationId);
            return ResponseEntity.ok(history);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error: " + e.getMessage());
        }
    }
}
