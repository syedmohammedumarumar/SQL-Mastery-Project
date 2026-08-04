package com.placementhub.modules.readiness.controller;

import com.placementhub.modules.readiness.dto.ReadinessRuleDto;
import com.placementhub.modules.readiness.dto.ReadinessScoreDto;
import com.placementhub.modules.readiness.dto.RuleUpdateRequest;
import com.placementhub.modules.readiness.service.ReadinessService;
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
@RequestMapping("/api/readiness")
@Tag(name = "Placement Readiness AI Engine", description = "APIs for Student Placement Readiness Radar, Weightage Rule Config, and Percentile Rank")
public class ReadinessController {

    private final ReadinessService readinessService;

    public ReadinessController(ReadinessService readinessService) {
        this.readinessService = readinessService;
    }

    @GetMapping("/my-score")
    @PreAuthorize("hasRole('STUDENT') or hasRole('ADMIN')")
    @Operation(summary = "Calculate and retrieve logged-in student placement readiness score breakdown")
    public ResponseEntity<ApiResponse<ReadinessScoreDto>> getMyReadinessScore() {
        Long userId = getCurrentUserId();
        ReadinessScoreDto score = readinessService.calculateAndGetStudentScore(userId);
        return ResponseEntity.ok(ApiResponse.success("Student placement readiness score calculated", score));
    }

    @GetMapping("/rules")
    @Operation(summary = "Get readiness weightage criteria rules")
    public ResponseEntity<ApiResponse<List<ReadinessRuleDto>>> getReadinessRules() {
        List<ReadinessRuleDto> rules = readinessService.getReadinessRules();
        return ResponseEntity.ok(ApiResponse.success("Readiness rules retrieved", rules));
    }

    @PutMapping("/rules")
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Update readiness calculation rule weightage (Admin only)")
    public ResponseEntity<ApiResponse<ReadinessRuleDto>> updateReadinessRule(@Valid @RequestBody RuleUpdateRequest request) {
        ReadinessRuleDto updated = readinessService.updateReadinessRule(request);
        return ResponseEntity.ok(ApiResponse.success("Readiness rule weightage updated", updated));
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
