package com.loanapp.model;

import com.fasterxml.jackson.annotation.JsonBackReference;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import java.time.LocalDateTime;

@Entity
@Table(name = "APPLICATION_HISTORY")
public class ApplicationHistory {
    
    @Id
    @GeneratedValue(strategy = GenerationType.SEQUENCE, generator = "history_seq")
    @SequenceGenerator(name = "history_seq", sequenceName = "HISTORY_SEQ", allocationSize = 1)
    @Column(name = "HISTORY_ID")
    private Long historyId;
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "APPLICATION_ID", nullable = false)
    @JsonBackReference("loan-history")
    private LoanApplication loanApplication;
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "USER_ID", nullable = false)
    @JsonIgnoreProperties({"hibernateLazyInitializer", "handler", "loanApplications"})
    private User user;
    
    @NotBlank
    @Size(max = 50)
    @Column(name = "ACTION", nullable = false)
    private String action;
    
    @Enumerated(EnumType.STRING)
    @Column(name = "FROM_STATUS")
    private LoanApplication.ApplicationStatus fromStatus;
    
    @Enumerated(EnumType.STRING)
    @Column(name = "TO_STATUS")
    private LoanApplication.ApplicationStatus toStatus;
    
    @Size(max = 1000)
    @Column(name = "COMMENTS")
    private String comments;
    
    @Column(name = "ACTION_TIMESTAMP")
    private LocalDateTime actionTimestamp;
    
    @PrePersist
    protected void onCreate() {
        actionTimestamp = LocalDateTime.now();
    }
    
    // Constructors
    public ApplicationHistory() {}
    
    public ApplicationHistory(LoanApplication loanApplication, User user, String action, 
                            LoanApplication.ApplicationStatus fromStatus, 
                            LoanApplication.ApplicationStatus toStatus, String comments) {
        this.loanApplication = loanApplication;
        this.user = user;
        this.action = action;
        this.fromStatus = fromStatus;
        this.toStatus = toStatus;
        this.comments = comments;
    }
    
    // Getters and Setters
    public Long getHistoryId() {
        return historyId;
    }
    
    public void setHistoryId(Long historyId) {
        this.historyId = historyId;
    }
    
    public LoanApplication getLoanApplication() {
        return loanApplication;
    }
    
    public void setLoanApplication(LoanApplication loanApplication) {
        this.loanApplication = loanApplication;
    }
    
    public User getUser() {
        return user;
    }
    
    public void setUser(User user) {
        this.user = user;
    }
    
    public String getAction() {
        return action;
    }
    
    public void setAction(String action) {
        this.action = action;
    }
    
    public LoanApplication.ApplicationStatus getFromStatus() {
        return fromStatus;
    }
    
    public void setFromStatus(LoanApplication.ApplicationStatus fromStatus) {
        this.fromStatus = fromStatus;
    }
    
    public LoanApplication.ApplicationStatus getToStatus() {
        return toStatus;
    }
    
    public void setToStatus(LoanApplication.ApplicationStatus toStatus) {
        this.toStatus = toStatus;
    }
    
    public String getComments() {
        return comments;
    }
    
    public void setComments(String comments) {
        this.comments = comments;
    }
    
    public LocalDateTime getActionTimestamp() {
        return actionTimestamp;
    }
    
    public void setActionTimestamp(LocalDateTime actionTimestamp) {
        this.actionTimestamp = actionTimestamp;
    }
}
