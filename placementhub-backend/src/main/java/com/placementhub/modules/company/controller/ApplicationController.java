package com.placementhub.modules.company.controller;

import com.placementhub.modules.company.dto.ApplicationDto;
import com.placementhub.modules.company.dto.ApplicationStatusUpdateRequest;
import com.placementhub.modules.company.dto.BulkStatusUpdateRequest;
import com.placementhub.modules.company.service.ApplicationManagementService;
import com.placementhub.payload.ApiResponse;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/applications")
@Tag(name = "Job Application & Candidate Tracking", description = "APIs for Student Application Status Updates and Bulk Shortlisting")
public class ApplicationController {

    private final ApplicationManagementService applicationService;

    public ApplicationController(ApplicationManagementService applicationService) {
        this.applicationService = applicationService;
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get job application details by ID")
    public ResponseEntity<ApiResponse<ApplicationDto>> getApplicationById(@PathVariable("id") Long id) {
        ApplicationDto application = applicationService.getApplicationById(id);
        return ResponseEntity.ok(ApiResponse.success("Application details retrieved", application));
    }

    @GetMapping("/student/{studentId}")
    @Operation(summary = "Get all drive applications submitted by a student")
    public ResponseEntity<ApiResponse<List<ApplicationDto>>> getApplicationsByStudentId(@PathVariable("studentId") Long studentId) {
        List<ApplicationDto> applications = applicationService.getApplicationsByStudentId(studentId);
        return ResponseEntity.ok(ApiResponse.success("Student applications retrieved", applications));
    }

    @GetMapping("/company/{companyId}")
    @PreAuthorize("hasRole('ADMIN') or hasRole('RECRUITER')")
    @Operation(summary = "Get all candidate applications for a company placement drive")
    public ResponseEntity<ApiResponse<List<ApplicationDto>>> getApplicationsByCompanyId(@PathVariable("companyId") Long companyId) {
        List<ApplicationDto> applications = applicationService.getApplicationsByCompanyId(companyId);
        return ResponseEntity.ok(ApiResponse.success("Company applications retrieved", applications));
    }

    @PutMapping("/{id}/status")
    @PreAuthorize("hasRole('ADMIN') or hasRole('RECRUITER')")
    @Operation(summary = "Update candidate application status (APPLIED, SHORTLISTED, SELECTED, REJECTED)")
    public ResponseEntity<ApiResponse<ApplicationDto>> updateApplicationStatus(
            @PathVariable("id") Long id,
            @Valid @RequestBody ApplicationStatusUpdateRequest request
    ) {
        ApplicationDto updated = applicationService.updateApplicationStatus(id, request.getStatus());
        return ResponseEntity.ok(ApiResponse.success("Application status updated successfully", updated));
    }

    @PutMapping("/bulk-status")
    @PreAuthorize("hasRole('ADMIN') or hasRole('RECRUITER')")
    @Operation(summary = "Bulk update multiple candidate application statuses for interview/selection rounds")
    public ResponseEntity<ApiResponse<List<ApplicationDto>>> bulkUpdateApplicationStatus(
            @Valid @RequestBody BulkStatusUpdateRequest request
    ) {
        List<ApplicationDto> updatedList = applicationService.bulkUpdateApplicationStatus(request.getApplicationIds(), request.getStatus());
        return ResponseEntity.ok(ApiResponse.success("Bulk application status updated successfully", updatedList));
    }
}
