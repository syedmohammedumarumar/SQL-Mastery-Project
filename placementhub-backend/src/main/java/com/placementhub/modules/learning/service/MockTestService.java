package com.placementhub.modules.learning.service;

import com.placementhub.modules.learning.dto.MockTestDto;
import com.placementhub.modules.learning.dto.TestResultDto;
import com.placementhub.modules.learning.dto.TestSubmissionRequest;

import java.util.List;

public interface MockTestService {

    List<MockTestDto> getAllMockTests(String category);

    MockTestDto getMockTestById(Long id);

    TestResultDto submitMockTest(Long studentUserId, Long testId, TestSubmissionRequest request);
}
