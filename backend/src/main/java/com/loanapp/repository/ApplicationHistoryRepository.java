package com.loanapp.repository;

import com.loanapp.model.ApplicationHistory;
import com.loanapp.model.LoanApplication;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ApplicationHistoryRepository extends JpaRepository<ApplicationHistory, Long> {
    
    List<ApplicationHistory> findByLoanApplication(LoanApplication loanApplication);
    
    @Query("SELECT ah FROM ApplicationHistory ah WHERE ah.loanApplication.applicationId = :applicationId ORDER BY ah.actionTimestamp DESC")
    List<ApplicationHistory> findByApplicationIdOrderByTimestampDesc(@Param("applicationId") Long applicationId);
    
    @Query("SELECT ah FROM ApplicationHistory ah WHERE ah.user.userId = :userId ORDER BY ah.actionTimestamp DESC")
    List<ApplicationHistory> findByUserIdOrderByTimestampDesc(@Param("userId") Long userId);
}
