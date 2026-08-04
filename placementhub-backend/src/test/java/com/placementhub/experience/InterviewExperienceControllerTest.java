package com.placementhub.experience;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.placementhub.modules.experience.controller.InterviewExperienceController;
import com.placementhub.modules.experience.dto.InterviewExperienceDto;
import com.placementhub.modules.experience.dto.InterviewExperienceRequest;
import com.placementhub.modules.experience.service.InterviewExperienceService;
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

import static org.mockito.ArgumentMatchers.*;
import static org.mockito.BDDMockito.given;
import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.csrf;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@WebMvcTest(value = InterviewExperienceController.class, excludeAutoConfiguration = {SecurityAutoConfiguration.class})
@ActiveProfiles("test")
class InterviewExperienceControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @MockitoBean
    private InterviewExperienceService experienceService;

    @MockitoBean
    private JwtTokenProvider jwtTokenProvider;

    @MockitoBean
    private UserDetailsService userDetailsService;

    @Test
    @WithMockUser
    void getAllExperiences_ShouldReturnPagedResponse() throws Exception {
        InterviewExperienceDto dto = InterviewExperienceDto.builder()
                .id(1L)
                .studentName("John Doe")
                .companyName("Microsoft")
                .role("Software Engineer")
                .packageOffered(25.0)
                .difficulty("Medium")
                .overallResult("Selected")
                .summary("Great 3-round technical interview experience")
                .approved(true)
                .build();

        PagedResponse<InterviewExperienceDto> pagedResponse = PagedResponse.of(
                Collections.singletonList(dto),
                0, 10, 1L, 1, true
        );

        given(experienceService.getAllExperiences(
                anyInt(), anyInt(), anyString(), anyString(), any(), any(), any(), any()
        )).willReturn(pagedResponse);

        mockMvc.perform(get("/api/interview-experiences")
                        .contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.content[0].studentName").value("John Doe"))
                .andExpect(jsonPath("$.content[0].companyName").value("Microsoft"));
    }

    @Test
    @WithMockUser(roles = "STUDENT")
    void submitExperience_ShouldReturnCreatedExperience() throws Exception {
        InterviewExperienceRequest request = InterviewExperienceRequest.builder()
                .studentName("Jane Doe")
                .companyName("Google")
                .role("L3 Engineer")
                .packageOffered(30.0)
                .difficulty("Hard")
                .overallResult("Selected")
                .summary("Challenging coding & system design rounds")
                .build();

        InterviewExperienceDto createdDto = InterviewExperienceDto.builder()
                .id(2L)
                .studentName("Jane Doe")
                .companyName("Google")
                .role("L3 Engineer")
                .packageOffered(30.0)
                .difficulty("Hard")
                .overallResult("Selected")
                .approved(true)
                .build();

        given(experienceService.submitExperience(any(InterviewExperienceRequest.class)))
                .willReturn(createdDto);

        mockMvc.perform(post("/api/interview-experiences")
                        .with(csrf())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data.companyName").value("Google"))
                .andExpect(jsonPath("$.data.difficulty").value("Hard"));
    }
}
