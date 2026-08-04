package com.placementhub.modules.company.controller;

import com.placementhub.constants.AppConstants;
import com.placementhub.enums.CompanyType;
import com.placementhub.modules.company.dto.ApplicationDto;
import com.placementhub.modules.company.dto.CompanyDto;
import com.placementhub.modules.company.dto.CompanyRequest;
import com.placementhub.modules.company.service.CompanyService;
import com.placementhub.payload.ApiResponse;
import com.placementhub.payload.PagedResponse;
import com.placementhub.security.UserPrincipal;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/companies")
@Tag(name = "Company & Placement Drive Management", description = "APIs for Placement Drives, Eligibility Verification, and Drive Applications")
public class CompanyController {

    private final CompanyService companyService;

    public CompanyController(CompanyService companyService) {
        this.companyService = companyService;
    }

    @GetMapping
    @Operation(summary = "Get all company placement drives with pagination, search query, and criteria filters")
    public ResponseEntity<PagedResponse<CompanyDto>> getAllCompanies(
            @RequestParam(value = "page", defaultValue = AppConstants.DEFAULT_PAGE_NUMBER, required = false) int page,
            @RequestParam(value = "size", defaultValue = AppConstants.DEFAULT_PAGE_SIZE, required = false) int size,
            @RequestParam(value = "sortBy", defaultValue = AppConstants.DEFAULT_SORT_BY, required = false) String sortBy,
            @RequestParam(value = "sortDir", defaultValue = AppConstants.DEFAULT_SORT_DIRECTION, required = false) String sortDir,
            @RequestParam(value = "search", required = false) String search,
            @RequestParam(value = "companyType", required = false) CompanyType companyType,
            @RequestParam(value = "status", required = false) String status,
            @RequestParam(value = "minPackage", required = false) Double minPackage,
            @RequestParam(value = "department", required = false) String department
    ) {
        PagedResponse<CompanyDto> response = companyService.getAllCompanies(
                page, size, sortBy, sortDir, search, companyType, status, minPackage, department
        );
        return ResponseEntity.ok(response);
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get placement drive details by ID")
    public ResponseEntity<ApiResponse<CompanyDto>> getCompanyById(@PathVariable("id") Long id) {
        CompanyDto company = companyService.getCompanyById(id);
        return ResponseEntity.ok(ApiResponse.success("Company details retrieved", company));
    }

    @PostMapping
    @PreAuthorize("hasRole('ADMIN') or hasRole('RECRUITER')")
    @Operation(summary = "Create a new company placement drive (Admin/Recruiter only)")
    public ResponseEntity<ApiResponse<CompanyDto>> createCompany(@Valid @RequestBody CompanyRequest request) {
        CompanyDto created = companyService.createCompany(request);
        return new ResponseEntity<>(ApiResponse.success("Placement drive created successfully", created), HttpStatus.CREATED);
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN') or hasRole('RECRUITER')")
    @Operation(summary = "Update placement drive details (Admin/Recruiter only)")
    public ResponseEntity<ApiResponse<CompanyDto>> updateCompany(
            @PathVariable("id") Long id,
            @Valid @RequestBody CompanyRequest request
    ) {
        CompanyDto updated = companyService.updateCompany(id, request);
        return ResponseEntity.ok(ApiResponse.success("Placement drive updated successfully", updated));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Delete placement drive (Admin only)")
    public ResponseEntity<ApiResponse<String>> deleteCompany(@PathVariable("id") Long id) {
        companyService.deleteCompany(id);
        return ResponseEntity.ok(ApiResponse.success("Placement drive deleted successfully"));
    }

    @PostMapping("/{id}/apply")
    @PreAuthorize("hasRole('STUDENT') or hasRole('ADMIN')")
    @Operation(summary = "Student apply to placement drive (validates eligibility criteria)")
    public ResponseEntity<ApiResponse<ApplicationDto>> applyToCompany(
            @AuthenticationPrincipal UserPrincipal currentUser,
            @PathVariable("id") Long id
    ) {
        ApplicationDto application = companyService.applyToCompany(currentUser.getId(), id);
        return ResponseEntity.ok(ApiResponse.success("Applied to drive successfully", application));
    }

    @GetMapping("/{id}/applications")
    @PreAuthorize("hasRole('ADMIN') or hasRole('RECRUITER')")
    @Operation(summary = "Get all student applications for a placement drive")
    public ResponseEntity<ApiResponse<List<ApplicationDto>>> getCompanyApplications(@PathVariable("id") Long id) {
        List<ApplicationDto> applications = companyService.getCompanyApplications(id);
        return ResponseEntity.ok(ApiResponse.success("Company applications retrieved", applications));
    }

    @GetMapping("/my-applications")
    @PreAuthorize("hasRole('STUDENT') or hasRole('ADMIN')")
    @Operation(summary = "Get current logged-in student's drive applications")
    public ResponseEntity<ApiResponse<List<ApplicationDto>>> getMyApplications(@AuthenticationPrincipal UserPrincipal currentUser) {
        List<ApplicationDto> applications = companyService.getMyApplications(currentUser.getId());
        return ResponseEntity.ok(ApiResponse.success("My drive applications retrieved", applications));
    }
}
