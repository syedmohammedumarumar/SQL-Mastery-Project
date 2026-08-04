package com.placementhub.modules.readiness.repository;

import com.placementhub.modules.readiness.entity.ReadinessRule;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface ReadinessRuleRepository extends JpaRepository<ReadinessRule, Long> {

    Optional<ReadinessRule> findByRuleName(String ruleName);
}
