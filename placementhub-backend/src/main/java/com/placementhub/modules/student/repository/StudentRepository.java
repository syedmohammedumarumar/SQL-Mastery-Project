package com.placementhub.modules.student.repository;

import com.placementhub.enums.PlacementStatus;
import com.placementhub.modules.student.entity.StudentProfile;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface StudentRepository extends JpaRepository<StudentProfile, Long>, JpaSpecificationExecutor<StudentProfile> {

    Optional<StudentProfile> findByUserId(Long userId);

    Optional<StudentProfile> findByUsn(String usn);

    Boolean existsByUsn(String usn);

    Boolean existsByUsnAndIdNot(String usn, Long id);

    List<StudentProfile> findByDepartment(String department);

    List<StudentProfile> findByPlacementStatus(PlacementStatus status);

    long countByPlacementStatus(PlacementStatus status);
}
