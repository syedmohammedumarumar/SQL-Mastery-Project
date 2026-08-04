package com.placementhub.modules.company.repository;

import com.placementhub.modules.company.entity.StudentApplication;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface StudentApplicationRepository extends JpaRepository<StudentApplication, Long> {

    List<StudentApplication> findByCompanyId(Long companyId);

    List<StudentApplication> findByStudentId(Long studentId);

    Optional<StudentApplication> findByStudentIdAndCompanyId(Long studentId, Long companyId);

    Boolean existsByStudentIdAndCompanyId(Long studentId, Long companyId);

    Long countByCompanyId(Long companyId);

    Long countByCompanyIdAndStatus(Long companyId, String status);
}
