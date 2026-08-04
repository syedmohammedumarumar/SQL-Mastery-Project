package com.placementhub.modules.student.service;

import com.placementhub.enums.PlacementStatus;
import com.placementhub.modules.student.dto.StudentDto;
import com.placementhub.modules.student.dto.StudentUpdateRequest;
import com.placementhub.payload.PagedResponse;
import org.springframework.web.multipart.MultipartFile;

public interface StudentService {

    PagedResponse<StudentDto> getAllStudents(
            int page,
            int size,
            String sortBy,
            String sortDir,
            String search,
            String department,
            PlacementStatus status,
            Double minCgpa,
            Double maxCgpa,
            Integer batch
    );

    StudentDto getStudentById(Long id);

    StudentDto getStudentByUserId(Long userId);

    StudentDto updateMyProfile(Long userId, StudentUpdateRequest request);

    StudentDto updateStudentByAdmin(Long studentId, StudentUpdateRequest request);

    StudentDto uploadResume(Long userId, MultipartFile file);

    void deleteStudent(Long studentId);
}
