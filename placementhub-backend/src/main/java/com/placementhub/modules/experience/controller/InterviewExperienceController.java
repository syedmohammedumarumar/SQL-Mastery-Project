package com.placementhub.modules.experience.controller;

import com.placementhub.constants.AppConstants;
import com.placementhub.modules.experience.dto.InterviewExperienceDto;
import com.placementhub.modules.experience.dto.InterviewExperienceRequest;
import com.placementhub.modules.experience.service.InterviewExperienceService;
import com.placementhub.payload.ApiResponse;
import com.placementhub.payload.PagedResponse;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/interview-experiences")
@Tag(name = "Interview Experience Repository", description = "APIs for Peer-to-Peer Interview Experiences, Filtering, and Submissions")
public class InterviewExperienceController {

    private final InterviewExperienceService experienceService;

    public InterviewExperienceController(InterviewExperienceService experienceService) {
        this.experienceService = experienceService;
    }

    @GetMapping
    @Operation(summary = "Get all interview experiences with pagination, search, and filtering")
    public ResponseEntity<PagedResponse<InterviewExperienceDto>> getAllExperiences(
            @RequestParam(value = "page", defaultValue = AppConstants.DEFAULT_PAGE_NUMBER, required = false) int page,
            @RequestParam(value = "size", defaultValue = AppConstants.DEFAULT_PAGE_SIZE, required = false) int size,
            @RequestParam(value = "sortBy", defaultValue = AppConstants.DEFAULT_SORT_BY, required = false) String sortBy,
            @RequestParam(value = "sortDir", defaultValue = AppConstants.DEFAULT_SORT_DIRECTION, required = false) String sortDir,
            @RequestParam(value = "search", required = false) String search,
            @RequestParam(value = "companyName", required = false) String companyName,
            @RequestParam(value = "overallResult", required = false) String overallResult,
            @RequestParam(value = "difficulty", required = false) String difficulty
    ) {
        PagedResponse<InterviewExperienceDto> response = experienceService.getAllExperiences(
                page, size, sortBy, sortDir, search, companyName, overallResult, difficulty
        );
        return ResponseEntity.ok(response);
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get interview experience details by ID")
    public ResponseEntity<ApiResponse<InterviewExperienceDto>> getExperienceById(@PathVariable("id") Long id) {
        InterviewExperienceDto experience = experienceService.getExperienceById(id);
        return ResponseEntity.ok(ApiResponse.success("Interview experience retrieved", experience));
    }

    @PostMapping
    @PreAuthorize("hasRole('STUDENT') or hasRole('ADMIN')")
    @Operation(summary = "Submit a new peer interview experience")
    public ResponseEntity<ApiResponse<InterviewExperienceDto>> submitExperience(@Valid @RequestBody InterviewExperienceRequest request) {
        InterviewExperienceDto created = experienceService.submitExperience(request);
        return new ResponseEntity<>(ApiResponse.success("Interview experience submitted successfully", created), HttpStatus.CREATED);
    }

    @PutMapping("/{id}/approve")
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Approve and publish an interview experience (Admin only)")
    public ResponseEntity<ApiResponse<InterviewExperienceDto>> approveExperience(@PathVariable("id") Long id) {
        InterviewExperienceDto approved = experienceService.approveExperience(id);
        return ResponseEntity.ok(ApiResponse.success("Interview experience approved", approved));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Delete an interview experience (Admin only)")
    public ResponseEntity<ApiResponse<String>> deleteExperience(@PathVariable("id") Long id) {
        experienceService.deleteExperience(id);
        return ResponseEntity.ok(ApiResponse.success("Interview experience deleted successfully"));
    }
}
