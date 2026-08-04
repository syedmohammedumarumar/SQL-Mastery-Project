package com.placementhub.modules.readiness.service;

import com.placementhub.exception.ResourceNotFoundException;
import com.placementhub.modules.learning.entity.TestAttempt;
import com.placementhub.modules.learning.repository.StudentProgressRepository;
import com.placementhub.modules.learning.repository.TestAttemptRepository;
import com.placementhub.modules.readiness.dto.ReadinessRuleDto;
import com.placementhub.modules.readiness.dto.ReadinessScoreDto;
import com.placementhub.modules.readiness.dto.RuleUpdateRequest;
import com.placementhub.modules.readiness.entity.ReadinessRule;
import com.placementhub.modules.readiness.entity.ReadinessScore;
import com.placementhub.modules.readiness.repository.ReadinessRuleRepository;
import com.placementhub.modules.readiness.repository.ReadinessScoreRepository;
import com.placementhub.modules.student.entity.StudentProfile;
import com.placementhub.modules.student.repository.StudentRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class ReadinessServiceImpl implements ReadinessService {

    private final ReadinessScoreRepository scoreRepository;
    private final ReadinessRuleRepository ruleRepository;
    private final StudentRepository studentRepository;
    private final TestAttemptRepository testAttemptRepository;
    private final StudentProgressRepository progressRepository;

    public ReadinessServiceImpl(
            ReadinessScoreRepository scoreRepository,
            ReadinessRuleRepository ruleRepository,
            StudentRepository studentRepository,
            TestAttemptRepository testAttemptRepository,
            StudentProgressRepository progressRepository
    ) {
        this.scoreRepository = scoreRepository;
        this.ruleRepository = ruleRepository;
        this.studentRepository = studentRepository;
        this.testAttemptRepository = testAttemptRepository;
        this.progressRepository = progressRepository;
    }

    @Override
    @Transactional
    public ReadinessScoreDto calculateAndGetStudentScore(Long studentUserId) {
        StudentProfile student = studentRepository.findByUserId(studentUserId)
                .orElseThrow(() -> new ResourceNotFoundException("StudentProfile", "userId", studentUserId));

        // 1. CGPA Score calculation (Max 10.0 CGPA -> 100%)
        double cgpaScore = student.getCgpa() != null ? Math.min(100.0, (student.getCgpa() / 10.0) * 100.0) : 0.0;

        // 2. Mock Test Score calculation
        List<TestAttempt> attempts = testAttemptRepository.findByStudentIdOrderByAttemptDateDesc(studentUserId);
        double mockTestScore = attempts.stream()
                .mapToDouble(a -> a.getTotalMarks() > 0 ? ((double) a.getScore() / a.getTotalMarks()) * 100.0 : 0.0)
                .average()
                .orElse(0.0);

        // 3. Coding Progress Score calculation
        long completedTopics = progressRepository.countByStudentIdAndCompletedTrue(studentUserId);
        double codingScore = Math.min(100.0, completedTopics * 10.0); // 10 topics = 100%

        // 4. Resume Score calculation
        double resumeScore = (student.getResumeUrl() != null && !student.getResumeUrl().isBlank()) ? 100.0 : 0.0;

        // Weighted Average calculation (Default 25% each)
        double cgpaWeight = getWeightage("CGPA", 25.0);
        double mockWeight = getWeightage("MOCK_TEST", 25.0);
        double codingWeight = getWeightage("CODING", 25.0);
        double resumeWeight = getWeightage("RESUME", 25.0);

        double totalWeight = cgpaWeight + mockWeight + codingWeight + resumeWeight;
        double overallScore = ((cgpaScore * cgpaWeight) + (mockTestScore * mockWeight) + (codingScore * codingWeight) + (resumeScore * resumeWeight)) / totalWeight;

        overallScore = Math.round(overallScore * 100.0) / 100.0;

        ReadinessScore score = scoreRepository.findByStudentProfileId(student.getId())
                .orElseGet(() -> ReadinessScore.builder().studentProfile(student).build());

        score.setCgpaScore(Math.round(cgpaScore * 100.0) / 100.0);
        score.setMockTestScore(Math.round(mockTestScore * 100.0) / 100.0);
        score.setCodingScore(Math.round(codingScore * 100.0) / 100.0);
        score.setResumeScore(Math.round(resumeScore * 100.0) / 100.0);
        score.setOverallScore(overallScore);
        score.setPercentileRank(Math.min(99.0, Math.max(10.0, overallScore * 0.95)));
        score.setCalculatedAt(LocalDateTime.now());

        ReadinessScore saved = scoreRepository.save(score);

        return ReadinessScoreDto.builder()
                .studentId(student.getId())
                .studentName(student.getUser() != null ? student.getUser().getName() : "")
                .usn(student.getUsn())
                .overallScore(saved.getOverallScore())
                .cgpaScore(saved.getCgpaScore())
                .mockTestScore(saved.getMockTestScore())
                .codingScore(saved.getCodingScore())
                .resumeScore(saved.getResumeScore())
                .percentileRank(saved.getPercentileRank())
                .calculatedAt(saved.getCalculatedAt())
                .build();
    }

    @Override
    @Transactional(readOnly = true)
    public List<ReadinessRuleDto> getReadinessRules() {
        return ruleRepository.findAll().stream()
                .map(r -> ReadinessRuleDto.builder().id(r.getId()).ruleName(r.getRuleName()).weightage(r.getWeightage()).build())
                .collect(Collectors.toList());
    }

    @Override
    @Transactional
    public ReadinessRuleDto updateReadinessRule(RuleUpdateRequest request) {
        ReadinessRule rule = ruleRepository.findByRuleName(request.getRuleName())
                .orElseGet(() -> ReadinessRule.builder().ruleName(request.getRuleName()).build());

        rule.setWeightage(request.getWeightage());
        ReadinessRule saved = ruleRepository.save(rule);

        return ReadinessRuleDto.builder()
                .id(saved.getId())
                .ruleName(saved.getRuleName())
                .weightage(saved.getWeightage())
                .build();
    }

    private double getWeightage(String ruleName, double defaultValue) {
        return ruleRepository.findByRuleName(ruleName)
                .map(ReadinessRule::getWeightage)
                .orElse(defaultValue);
    }
}
