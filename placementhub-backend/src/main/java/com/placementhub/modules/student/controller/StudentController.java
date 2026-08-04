package com.placementhub.modules.student.controller;

import com.placementhub.constants.AppConstants;
import com.placementhub.enums.PlacementStatus;
import com.placementhub.modules.student.dto.StudentDto;
import com.placementhub.modules.student.dto.StudentUpdateRequest;
import com.placementhub.modules.student.service.StudentService;
import com.placementhub.payload.ApiResponse;
import com.placementhub.payload.PagedResponse;
import com.placementhub.security.UserPrincipal;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping("/api/students")
@Tag(name = "Student Profile Management", description = "APIs for Student Profiles, Resume Upload, Filtering, and Admin Management")
public class StudentController {

    private final StudentService studentService;

    public StudentController(StudentService studentService) {
        this.studentService = studentService;
    }

    @GetMapping
    @Operation(summary = "Get all student profiles with pagination, search query, and criteria filters")
    public ResponseEntity<PagedResponse<StudentDto>> getAllStudents(
            @RequestParam(value = "page", defaultValue = AppConstants.DEFAULT_PAGE_NUMBER, required = false) int page,
            @RequestParam(value = "size", defaultValue = AppConstants.DEFAULT_PAGE_SIZE, required = false) int size,
            @RequestParam(value = "sortBy", defaultValue = AppConstants.DEFAULT_SORT_BY, required = false) String sortBy,
            @RequestParam(value = "sortDir", defaultValue = AppConstants.DEFAULT_SORT_DIRECTION, required = false) String sortDir,
            @RequestParam(value = "search", required = false) String search,
            @RequestParam(value = "department", required = false) String department,
            @RequestParam(value = "status", required = false) PlacementStatus status,
            @RequestParam(value = "minCgpa", required = false) Double minCgpa,
            @RequestParam(value = "maxCgpa", required = false) Double maxCgpa,
            @RequestParam(value = "batch", required = false) Integer batch
    ) {
        PagedResponse<StudentDto> response = studentService.getAllStudents(
                page, size, sortBy, sortDir, search, department, status, minCgpa, maxCgpa, batch
        );
        return ResponseEntity.ok(response);
    }

    @GetMapping("/me")
    @PreAuthorize("hasRole('STUDENT') or hasRole('ADMIN')")
    @Operation(summary = "Get current logged-in student profile")
    public ResponseEntity<ApiResponse<StudentDto>> getMyProfile(@AuthenticationPrincipal UserPrincipal currentUser) {
        StudentDto profile = studentService.getStudentByUserId(currentUser.getId());
        return ResponseEntity.ok(ApiResponse.success("Student profile retrieved", profile));
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get student profile details by ID")
    public ResponseEntity<ApiResponse<StudentDto>> getStudentById(@PathVariable("id") Long id) {
        StudentDto profile = studentService.getStudentById(id);
        return ResponseEntity.ok(ApiResponse.success("Student profile retrieved", profile));
    }

    @PutMapping("/me")
    @PreAuthorize("hasRole('STUDENT') or hasRole('ADMIN')")
    @Operation(summary = "Create or update current student profile")
    public ResponseEntity<ApiResponse<StudentDto>> updateMyProfile(
            @AuthenticationPrincipal UserPrincipal currentUser,
            @Valid @RequestBody StudentUpdateRequest request
    ) {
        StudentDto updated = studentService.updateMyProfile(currentUser.getId(), request);
        return ResponseEntity.ok(ApiResponse.success("Profile updated successfully", updated));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Admin update student profile details")
    public ResponseEntity<ApiResponse<StudentDto>> updateStudentByAdmin(
            @PathVariable("id") Long id,
            @Valid @RequestBody StudentUpdateRequest request
    ) {
        StudentDto updated = studentService.updateStudentByAdmin(id, request);
        return ResponseEntity.ok(ApiResponse.success("Student profile updated by admin", updated));
    }

    @PostMapping(value = "/resume", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    @PreAuthorize("hasRole('STUDENT') or hasRole('ADMIN')")
    @Operation(summary = "Upload student resume (PDF/DOC)")
    public ResponseEntity<ApiResponse<StudentDto>> uploadResume(
            @AuthenticationPrincipal UserPrincipal currentUser,
            @RequestParam("file") MultipartFile file
    ) {
        StudentDto updated = studentService.uploadResume(currentUser.getId(), file);
        return ResponseEntity.ok(ApiResponse.success("Resume uploaded successfully", updated));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Admin delete student profile")
    public ResponseEntity<ApiResponse<String>> deleteStudent(@PathVariable("id") Long id) {
        studentService.deleteStudent(id);
        return ResponseEntity.ok(ApiResponse.success("Student profile deleted successfully"));
    }
}
