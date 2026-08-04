package com.placementhub.modules.analytics.controller;

import com.placementhub.modules.analytics.dto.CompanyPlacementStatsDto;
import com.placementhub.modules.analytics.dto.DashboardStatsDto;
import com.placementhub.modules.analytics.dto.DepartmentStatsDto;
import com.placementhub.modules.analytics.dto.PackageDistributionDto;
import com.placementhub.modules.analytics.service.AnalyticsService;
import com.placementhub.payload.ApiResponse;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/analytics")
@Tag(name = "Analytics & Dashboard", description = "APIs for TPO Placement Statistics, Department Metrics, Package Bands, and CSV Reports")
public class AnalyticsController {

    private final AnalyticsService analyticsService;

    public AnalyticsController(AnalyticsService analyticsService) {
        this.analyticsService = analyticsService;
    }

    @GetMapping("/dashboard")
    @PreAuthorize("hasRole('ADMIN') or hasRole('RECRUITER')")
    @Operation(summary = "Get high-level dashboard placement statistics summary")
    public ResponseEntity<ApiResponse<DashboardStatsDto>> getDashboardStats() {
        DashboardStatsDto stats = analyticsService.getDashboardStats();
        return ResponseEntity.ok(ApiResponse.success("Dashboard statistics retrieved", stats));
    }

    @GetMapping("/department-stats")
    @PreAuthorize("hasRole('ADMIN') or hasRole('RECRUITER')")
    @Operation(summary = "Get placement statistics breakdown by department (CSE, ECE, ISE, etc.)")
    public ResponseEntity<ApiResponse<List<DepartmentStatsDto>>> getDepartmentStats() {
        List<DepartmentStatsDto> stats = analyticsService.getDepartmentStats();
        return ResponseEntity.ok(ApiResponse.success("Department statistics retrieved", stats));
    }

    @GetMapping("/company-stats")
    @PreAuthorize("hasRole('ADMIN') or hasRole('RECRUITER')")
    @Operation(summary = "Get application and selection statistics by company drive")
    public ResponseEntity<ApiResponse<List<CompanyPlacementStatsDto>>> getCompanyPlacementStats() {
        List<CompanyPlacementStatsDto> stats = analyticsService.getCompanyPlacementStats();
        return ResponseEntity.ok(ApiResponse.success("Company placement statistics retrieved", stats));
    }

    @GetMapping("/package-distribution")
    @PreAuthorize("hasRole('ADMIN') or hasRole('RECRUITER')")
    @Operation(summary = "Get CTC package band histogram breakdown (3-6 LPA, 6-10 LPA, 10-15 LPA, 15+ LPA)")
    public ResponseEntity<ApiResponse<List<PackageDistributionDto>>> getPackageDistribution() {
        List<PackageDistributionDto> distribution = analyticsService.getPackageDistribution();
        return ResponseEntity.ok(ApiResponse.success("Package distribution statistics retrieved", distribution));
    }

    @GetMapping("/export/csv")
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Export institutional student placement dataset as downloadable CSV file")
    public ResponseEntity<byte[]> exportPlacementDataCsv() {
        byte[] csvBytes = analyticsService.exportPlacementDataCsv();
        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=\"placement_report.csv\"")
                .contentType(MediaType.parseMediaType("text/csv"))
                .body(csvBytes);
    }
}
