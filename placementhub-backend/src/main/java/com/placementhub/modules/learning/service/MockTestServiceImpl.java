package com.placementhub.modules.learning.service;

import com.placementhub.exception.ResourceNotFoundException;
import com.placementhub.modules.auth.entity.User;
import com.placementhub.modules.auth.repository.UserRepository;
import com.placementhub.modules.learning.dto.MockQuestionDto;
import com.placementhub.modules.learning.dto.MockTestDto;
import com.placementhub.modules.learning.dto.TestResultDto;
import com.placementhub.modules.learning.dto.TestSubmissionRequest;
import com.placementhub.modules.learning.entity.MockQuestion;
import com.placementhub.modules.learning.entity.MockTest;
import com.placementhub.modules.learning.entity.TestAttempt;
import com.placementhub.modules.learning.repository.MockTestRepository;
import com.placementhub.modules.learning.repository.TestAttemptRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
public class MockTestServiceImpl implements MockTestService {

    private final MockTestRepository mockTestRepository;
    private final TestAttemptRepository attemptRepository;
    private final UserRepository userRepository;

    public MockTestServiceImpl(
            MockTestRepository mockTestRepository,
            TestAttemptRepository attemptRepository,
            UserRepository userRepository
    ) {
        this.mockTestRepository = mockTestRepository;
        this.attemptRepository = attemptRepository;
        this.userRepository = userRepository;
    }

    @Override
    @Transactional(readOnly = true)
    public List<MockTestDto> getAllMockTests(String category) {
        List<MockTest> tests;
        if (StringUtils.hasText(category)) {
            tests = mockTestRepository.findByCategoryIgnoreCase(category);
        } else {
            tests = mockTestRepository.findAll();
        }
        return tests.stream().map(this::mapToDto).collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public MockTestDto getMockTestById(Long id) {
        MockTest mockTest = mockTestRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("MockTest", "id", id));
        return mapToDto(mockTest);
    }

    @Override
    @Transactional
    public TestResultDto submitMockTest(Long studentUserId, Long testId, TestSubmissionRequest request) {
        User student = userRepository.findById(studentUserId)
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", studentUserId));

        MockTest mockTest = mockTestRepository.findById(testId)
                .orElseThrow(() -> new ResourceNotFoundException("MockTest", "id", testId));

        Map<Long, String> userAnswers = request.getAnswers();
        int calculatedScore = 0;

        for (MockQuestion question : mockTest.getQuestions()) {
            String selectedOption = userAnswers.get(question.getId());
            if (selectedOption != null && selectedOption.equalsIgnoreCase(question.getCorrectOption())) {
                calculatedScore += (question.getMarks() != null ? question.getMarks() : 1);
            }
        }

        boolean passed = calculatedScore >= mockTest.getPassingScore();

        TestAttempt attempt = TestAttempt.builder()
                .student(student)
                .mockTest(mockTest)
                .score(calculatedScore)
                .totalMarks(mockTest.getTotalMarks())
                .passed(passed)
                .attemptDate(LocalDateTime.now())
                .build();

        TestAttempt saved = attemptRepository.save(attempt);
        double pct = mockTest.getTotalMarks() > 0 ? ((double) calculatedScore / mockTest.getTotalMarks()) * 100.0 : 0.0;

        return TestResultDto.builder()
                .attemptId(saved.getId())
                .mockTestId(mockTest.getId())
                .testTitle(mockTest.getTitle())
                .score(calculatedScore)
                .totalMarks(mockTest.getTotalMarks())
                .passed(passed)
                .percentage(Math.round(pct * 100.0) / 100.0)
                .attemptDate(saved.getAttemptDate())
                .build();
    }

    private MockTestDto mapToDto(MockTest test) {
        List<MockQuestionDto> qDtos = test.getQuestions().stream()
                .map(q -> MockQuestionDto.builder()
                        .id(q.getId())
                        .questionText(q.getQuestionText())
                        .optionA(q.getOptionA())
                        .optionB(q.getOptionB())
                        .optionC(q.getOptionC())
                        .optionD(q.getOptionD())
                        .explanation(q.getExplanation())
                        .marks(q.getMarks())
                        .build())
                .collect(Collectors.toList());

        return MockTestDto.builder()
                .id(test.getId())
                .title(test.getTitle())
                .category(test.getCategory())
                .durationMinutes(test.getDurationMinutes())
                .totalMarks(test.getTotalMarks())
                .passingScore(test.getPassingScore())
                .description(test.getDescription())
                .questions(qDtos)
                .build();
    }
}
