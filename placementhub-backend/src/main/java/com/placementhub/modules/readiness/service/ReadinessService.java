package com.placementhub.modules.readiness.service;

import com.placementhub.modules.readiness.dto.ReadinessRuleDto;
import com.placementhub.modules.readiness.dto.ReadinessScoreDto;
import com.placementhub.modules.readiness.dto.RuleUpdateRequest;

import java.util.List;

public interface ReadinessService {

    ReadinessScoreDto calculateAndGetStudentScore(Long studentUserId);

    List<ReadinessRuleDto> getReadinessRules();

    ReadinessRuleDto updateReadinessRule(RuleUpdateRequest request);
}
