package com.placementhub.modules.reports.controller;

import com.placementhub.modules.reports.dto.CompanyReportSummaryDto;
import com.placementhub.modules.reports.service.ReportService;
import com.placementhub.payload.ApiResponse;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/reports")
@Tag(name = "Placement Reports & Summary Generator", description = "APIs for Company Drive Audit Reports and Student PDF Summary Cards")
public class ReportController {

    private final ReportService reportService;

    public ReportController(ReportService reportService) {
        this.reportService = reportService;
    }

    @GetMapping("/company/{companyId}/summary")
    @PreAuthorize("hasRole('ADMIN') or hasRole('RECRUITER')")
    @Operation(summary = "Get comprehensive applicant and selection breakdown report for a placement drive")
    public ResponseEntity<ApiResponse<CompanyReportSummaryDto>> getCompanyReportSummary(@PathVariable("companyId") Long companyId) {
        CompanyReportSummaryDto summary = reportService.getCompanyReportSummary(companyId);
        return ResponseEntity.ok(ApiResponse.success("Company report summary retrieved", summary));
    }

    @GetMapping("/student/{studentId}/pdf")
    @PreAuthorize("hasRole('STUDENT') or hasRole('ADMIN')")
    @Operation(summary = "Generate downloadable PDF summary card for a student")
    public ResponseEntity<byte[]> generateStudentSummaryPdf(@PathVariable("studentId") Long studentId) {
        byte[] pdfBytes = reportService.generateStudentSummaryPdf(studentId);
        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=\"student_summary_" + studentId + ".pdf\"")
                .contentType(MediaType.APPLICATION_PDF)
                .body(pdfBytes);
    }
}
