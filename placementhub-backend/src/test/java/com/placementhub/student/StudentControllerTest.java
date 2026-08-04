package com.placementhub.student;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.placementhub.enums.PlacementStatus;
import com.placementhub.modules.student.controller.StudentController;
import com.placementhub.modules.student.dto.StudentDto;
import com.placementhub.modules.student.dto.StudentUpdateRequest;
import com.placementhub.modules.student.service.StudentService;
import com.placementhub.payload.PagedResponse;
import com.placementhub.security.JwtTokenProvider;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.autoconfigure.security.servlet.SecurityAutoConfiguration;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.http.MediaType;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.test.context.support.WithMockUser;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;

import java.util.Collections;
import java.util.Set;

import static org.mockito.ArgumentMatchers.*;
import static org.mockito.BDDMockito.given;
import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.csrf;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@WebMvcTest(value = StudentController.class, excludeAutoConfiguration = {SecurityAutoConfiguration.class})
@ActiveProfiles("test")
class StudentControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @MockitoBean
    private StudentService studentService;

    @MockitoBean
    private JwtTokenProvider jwtTokenProvider;

    @MockitoBean
    private UserDetailsService userDetailsService;

    @Test
    @WithMockUser
    void getAllStudents_ShouldReturnPagedResponse() throws Exception {
        StudentDto student = StudentDto.builder()
                .id(1L)
                .name("Alice Smith")
                .email("alice@example.com")
                .usn("1CS21CS001")
                .department("Computer Science")
                .batch(2025)
                .cgpa(9.2)
                .placementStatus(PlacementStatus.UNPLACED)
                .build();

        PagedResponse<StudentDto> pagedResponse = PagedResponse.of(
                Collections.singletonList(student),
                0, 10, 1L, 1, true
        );

        given(studentService.getAllStudents(
                anyInt(), anyInt(), anyString(), anyString(), any(), any(), any(), any(), any(), any()
        )).willReturn(pagedResponse);

        mockMvc.perform(get("/api/students")
                        .contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.content[0].usn").value("1CS21CS001"))
                .andExpect(jsonPath("$.content[0].name").value("Alice Smith"))
                .andExpect(jsonPath("$.totalElements").value(1));
    }

    @Test
    @WithMockUser(roles = "ADMIN")
    void updateStudentByAdmin_ShouldReturnUpdatedProfile() throws Exception {
        StudentUpdateRequest request = StudentUpdateRequest.builder()
                .usn("1CS21CS001")
                .department("Computer Science")
                .batch(2025)
                .cgpa(9.5)
                .backlogs(0)
                .phone("9876543210")
                .skills(Set.of("Java", "Spring Boot"))
                .placementStatus(PlacementStatus.PLACED)
                .companyPlaced("Google")
                .build();

        StudentDto updatedDto = StudentDto.builder()
                .id(1L)
                .usn("1CS21CS001")
                .department("Computer Science")
                .cgpa(9.5)
                .placementStatus(PlacementStatus.PLACED)
                .companyPlaced("Google")
                .build();

        given(studentService.updateStudentByAdmin(eq(1L), any(StudentUpdateRequest.class)))
                .willReturn(updatedDto);

        mockMvc.perform(put("/api/students/1")
                        .with(csrf())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data.cgpa").value(9.5))
                .andExpect(jsonPath("$.data.companyPlaced").value("Google"));
    }
}
