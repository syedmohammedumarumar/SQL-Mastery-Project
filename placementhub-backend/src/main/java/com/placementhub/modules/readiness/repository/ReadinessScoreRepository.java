package com.placementhub.modules.readiness.repository;

import com.placementhub.modules.readiness.entity.ReadinessScore;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface ReadinessScoreRepository extends JpaRepository<ReadinessScore, Long> {

    Optional<ReadinessScore> findByStudentProfileId(Long studentProfileId);
}
