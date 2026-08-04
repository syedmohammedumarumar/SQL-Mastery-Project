package com.placementhub.modules.learning.controller;

import com.placementhub.modules.learning.dto.RoadmapDto;
import com.placementhub.modules.learning.service.LearningLmsService;
import com.placementhub.payload.ApiResponse;
import com.placementhub.security.UserPrincipal;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
@Tag(name = "Learning LMS & Roadmaps", description = "APIs for Learning Tracks, Topics, and Progress Tracking")
public class LearningLmsController {

    private final LearningLmsService lmsService;

    public LearningLmsController(LearningLmsService lmsService) {
        this.lmsService = lmsService;
    }

    @GetMapping("/roadmaps")
    @Operation(summary = "Get all learning roadmaps with completion progress")
    public ResponseEntity<ApiResponse<List<RoadmapDto>>> getAllRoadmaps(
            @RequestParam(value = "category", required = false) String category
    ) {
        Long userId = getCurrentUserId();
        List<RoadmapDto> roadmaps = lmsService.getAllRoadmaps(userId, category);
        return ResponseEntity.ok(ApiResponse.success("Learning roadmaps retrieved", roadmaps));
    }

    @GetMapping("/roadmaps/{id}")
    @Operation(summary = "Get learning roadmap details by ID")
    public ResponseEntity<ApiResponse<RoadmapDto>> getRoadmapById(@PathVariable("id") Long id) {
        Long userId = getCurrentUserId();
        RoadmapDto roadmap = lmsService.getRoadmapById(userId, id);
        return ResponseEntity.ok(ApiResponse.success("Roadmap details retrieved", roadmap));
    }

    @PostMapping("/topics/{id}/complete")
    @PreAuthorize("hasRole('STUDENT') or hasRole('ADMIN')")
    @Operation(summary = "Toggle topic completion status for logged-in student")
    public ResponseEntity<ApiResponse<String>> toggleTopicCompletion(@PathVariable("id") Long id) {
        Long userId = getCurrentUserId();
        lmsService.toggleTopicCompletion(userId, id);
        return ResponseEntity.ok(ApiResponse.success("Topic completion status updated successfully"));
    }

    private Long getCurrentUserId() {
        Object principal = SecurityContextHolder.getContext().getAuthentication() != null ?
                SecurityContextHolder.getContext().getAuthentication().getPrincipal() : null;
        if (principal instanceof UserPrincipal userPrincipal) {
            return userPrincipal.getId();
        }
        return null;
    }
}
