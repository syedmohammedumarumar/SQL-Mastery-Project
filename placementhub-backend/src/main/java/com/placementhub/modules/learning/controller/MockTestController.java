package com.placementhub.modules.learning.controller;

import com.placementhub.modules.learning.dto.MockTestDto;
import com.placementhub.modules.learning.dto.TestResultDto;
import com.placementhub.modules.learning.dto.TestSubmissionRequest;
import com.placementhub.modules.learning.service.MockTestService;
import com.placementhub.payload.ApiResponse;
import com.placementhub.security.UserPrincipal;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/mocktests")
@Tag(name = "Mock Tests & Quiz Engine", description = "APIs for Placement Assessment Mock Tests and Answer Evaluation")
public class MockTestController {

    private final MockTestService mockTestService;

    public MockTestController(MockTestService mockTestService) {
        this.mockTestService = mockTestService;
    }

    @GetMapping
    @Operation(summary = "Get all mock tests filtered by category (Aptitude, Coding, Technical)")
    public ResponseEntity<ApiResponse<List<MockTestDto>>> getAllMockTests(
            @RequestParam(value = "category", required = false) String category
    ) {
        List<MockTestDto> mockTests = mockTestService.getAllMockTests(category);
        return ResponseEntity.ok(ApiResponse.success("Mock tests retrieved", mockTests));
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get mock test details and questions for quiz session")
    public ResponseEntity<ApiResponse<MockTestDto>> getMockTestById(@PathVariable("id") Long id) {
        MockTestDto mockTest = mockTestService.getMockTestById(id);
        return ResponseEntity.ok(ApiResponse.success("Mock test details retrieved", mockTest));
    }

    @PostMapping("/{id}/submit")
    @PreAuthorize("hasRole('STUDENT') or hasRole('ADMIN')")
    @Operation(summary = "Submit mock test answers, calculate score, and record test attempt")
    public ResponseEntity<ApiResponse<TestResultDto>> submitMockTest(
            @PathVariable("id") Long id,
            @Valid @RequestBody TestSubmissionRequest request
    ) {
        Long userId = getCurrentUserId();
        TestResultDto result = mockTestService.submitMockTest(userId, id, request);
        return ResponseEntity.ok(ApiResponse.success("Mock test submitted and evaluated successfully", result));
    }

    private Long getCurrentUserId() {
        Object principal = SecurityContextHolder.getContext().getAuthentication() != null ?
                SecurityContextHolder.getContext().getAuthentication().getPrincipal() : null;
        if (principal instanceof UserPrincipal userPrincipal) {
            return userPrincipal.getId();
        }
        return 1L;
    }
}
