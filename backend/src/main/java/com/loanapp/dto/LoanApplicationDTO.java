package com.loanapp.dto;

import com.loanapp.model.LoanApplication;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

import java.math.BigDecimal;
import java.time.LocalDate;

public class LoanApplicationDTO {
    private Long applicationId;
    
    @NotBlank
    @Size(max = 100)
    private String fullName;
    
    private LocalDate dateOfBirth;
    
    @Size(max = 10)
    private String gender;
    
    @Size(max = 20)
    private String maritalStatus;
    
    @Size(max = 50)
    private String nationality;
    
    @NotBlank
    @Size(max = 100)
    private String emailAddress;
    
    @NotBlank
    @Size(max = 20)
    private String mobileNumber;
    
    @NotBlank
    @Size(max = 500)
    private String currentAddress;
    
    @NotBlank
    @Size(max = 500)
    private String permanentAddress;
    
    @NotBlank
    @Size(max = 50)
    private String employmentStatus;
    
    @Size(max = 100)
    private String companyName;
    
    @Size(max = 100)
    private String occupation;
    
    @DecimalMin("0.0")
    private BigDecimal monthlyIncome;
    
    @DecimalMin("0.0")
    private BigDecimal otherIncome;
    
    private LocalDate dateOfJoining;
    
    @Size(max = 500)
    private String workAddress;
    
    @NotBlank
    @Size(max = 50)
    private String loanType;
    
    @NotNull
    @DecimalMin("0.0")
    private BigDecimal desiredLoanAmount;
    
    @NotNull
    private Integer loanTenureMonths;
    
    @Size(max = 500)
    private String loanPurpose;
    
    @Size(max = 1000)
    private String bankAccountDetails;
    
    @DecimalMin("0.0")
    private BigDecimal existingEMIs;
    
    private String status;
    
    // Getters and Setters
    public Long getApplicationId() { return applicationId; }
    public void setApplicationId(Long applicationId) { this.applicationId = applicationId; }
    
    public String getFullName() { return fullName; }
    public void setFullName(String fullName) { this.fullName = fullName; }
    
    public LocalDate getDateOfBirth() { return dateOfBirth; }
    public void setDateOfBirth(LocalDate dateOfBirth) { this.dateOfBirth = dateOfBirth; }
    
    public String getGender() { return gender; }
    public void setGender(String gender) { this.gender = gender; }
    
    public String getMaritalStatus() { return maritalStatus; }
    public void setMaritalStatus(String maritalStatus) { this.maritalStatus = maritalStatus; }
    
    public String getNationality() { return nationality; }
    public void setNationality(String nationality) { this.nationality = nationality; }
    
    public String getEmailAddress() { return emailAddress; }
    public void setEmailAddress(String emailAddress) { this.emailAddress = emailAddress; }
    
    public String getMobileNumber() { return mobileNumber; }
    public void setMobileNumber(String mobileNumber) { this.mobileNumber = mobileNumber; }
    
    public String getCurrentAddress() { return currentAddress; }
    public void setCurrentAddress(String currentAddress) { this.currentAddress = currentAddress; }
    
    public String getPermanentAddress() { return permanentAddress; }
    public void setPermanentAddress(String permanentAddress) { this.permanentAddress = permanentAddress; }
    
    public String getEmploymentStatus() { return employmentStatus; }
    public void setEmploymentStatus(String employmentStatus) { this.employmentStatus = employmentStatus; }
    
    public String getCompanyName() { return companyName; }
    public void setCompanyName(String companyName) { this.companyName = companyName; }
    
    public String getOccupation() { return occupation; }
    public void setOccupation(String occupation) { this.occupation = occupation; }
    
    public BigDecimal getMonthlyIncome() { return monthlyIncome; }
    public void setMonthlyIncome(BigDecimal monthlyIncome) { this.monthlyIncome = monthlyIncome; }
    
    public BigDecimal getOtherIncome() { return otherIncome; }
    public void setOtherIncome(BigDecimal otherIncome) { this.otherIncome = otherIncome; }
    
    public LocalDate getDateOfJoining() { return dateOfJoining; }
    public void setDateOfJoining(LocalDate dateOfJoining) { this.dateOfJoining = dateOfJoining; }
    
    public String getWorkAddress() { return workAddress; }
    public void setWorkAddress(String workAddress) { this.workAddress = workAddress; }
    
    public String getLoanType() { return loanType; }
    public void setLoanType(String loanType) { this.loanType = loanType; }
    
    public BigDecimal getDesiredLoanAmount() { return desiredLoanAmount; }
    public void setDesiredLoanAmount(BigDecimal desiredLoanAmount) { this.desiredLoanAmount = desiredLoanAmount; }
    
    public Integer getLoanTenureMonths() { return loanTenureMonths; }
    public void setLoanTenureMonths(Integer loanTenureMonths) { this.loanTenureMonths = loanTenureMonths; }
    
    public String getLoanPurpose() { return loanPurpose; }
    public void setLoanPurpose(String loanPurpose) { this.loanPurpose = loanPurpose; }
    
    public String getBankAccountDetails() { return bankAccountDetails; }
    public void setBankAccountDetails(String bankAccountDetails) { this.bankAccountDetails = bankAccountDetails; }
    
    public BigDecimal getExistingEMIs() { return existingEMIs; }
    public void setExistingEMIs(BigDecimal existingEMIs) { this.existingEMIs = existingEMIs; }
    
    public String getStatus() { return status; }
    
    public void setStatus(String status) { this.status = status; }
    
    public static LoanApplicationDTO fromEntity(LoanApplication loanApplication) {
        LoanApplicationDTO dto = new LoanApplicationDTO();
        dto.setApplicationId(loanApplication.getApplicationId());
        dto.setStatus(loanApplication.getStatus() != null ? loanApplication.getStatus().name() : null);
        dto.setFullName(loanApplication.getFullName());
        dto.setDateOfBirth(loanApplication.getDateOfBirth());
        dto.setGender(loanApplication.getGender());
        dto.setMaritalStatus(loanApplication.getMaritalStatus());
        dto.setNationality(loanApplication.getNationality());
        dto.setEmailAddress(loanApplication.getEmailAddress());
        dto.setMobileNumber(loanApplication.getMobileNumber());
        dto.setCurrentAddress(loanApplication.getCurrentAddress());
        dto.setPermanentAddress(loanApplication.getPermanentAddress());
        dto.setEmploymentStatus(loanApplication.getEmploymentStatus());
        dto.setCompanyName(loanApplication.getCompanyName());
        dto.setOccupation(loanApplication.getOccupation());
        dto.setMonthlyIncome(loanApplication.getMonthlyIncome());
        dto.setOtherIncome(loanApplication.getOtherIncome());
        dto.setDateOfJoining(loanApplication.getDateOfJoining());
        dto.setWorkAddress(loanApplication.getWorkAddress());
        dto.setLoanType(loanApplication.getLoanType());
        dto.setDesiredLoanAmount(loanApplication.getDesiredLoanAmount());
        dto.setLoanTenureMonths(loanApplication.getLoanTenureMonths());
        dto.setLoanPurpose(loanApplication.getLoanPurpose());
        dto.setBankAccountDetails(loanApplication.getBankAccountDetails());
        dto.setExistingEMIs(loanApplication.getExistingEMIs());
        return dto;
    }
    
    public LoanApplication toEntity() {
        LoanApplication loanApplication = new LoanApplication();
        loanApplication.setApplicationId(this.applicationId);
        loanApplication.setFullName(this.fullName);
        loanApplication.setDateOfBirth(this.dateOfBirth);
        loanApplication.setGender(this.gender);
        loanApplication.setMaritalStatus(this.maritalStatus);
        loanApplication.setNationality(this.nationality);
        loanApplication.setEmailAddress(this.emailAddress);
        loanApplication.setMobileNumber(this.mobileNumber);
        loanApplication.setCurrentAddress(this.currentAddress);
        loanApplication.setPermanentAddress(this.permanentAddress);
        loanApplication.setEmploymentStatus(this.employmentStatus);
        loanApplication.setCompanyName(this.companyName);
        loanApplication.setOccupation(this.occupation);
        loanApplication.setMonthlyIncome(this.monthlyIncome);
        loanApplication.setOtherIncome(this.otherIncome);
        loanApplication.setDateOfJoining(this.dateOfJoining);
        loanApplication.setWorkAddress(this.workAddress);
        loanApplication.setLoanType(this.loanType);
        loanApplication.setDesiredLoanAmount(this.desiredLoanAmount);
        loanApplication.setLoanTenureMonths(this.loanTenureMonths);
        loanApplication.setLoanPurpose(this.loanPurpose);
        loanApplication.setBankAccountDetails(this.bankAccountDetails);
        loanApplication.setExistingEMIs(this.existingEMIs);
        return loanApplication;
    }
}
