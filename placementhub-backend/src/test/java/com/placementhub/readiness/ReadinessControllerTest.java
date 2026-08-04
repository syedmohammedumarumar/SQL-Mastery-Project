package com.placementhub.readiness;

import com.placementhub.modules.readiness.controller.ReadinessController;
import com.placementhub.modules.readiness.dto.ReadinessScoreDto;
import com.placementhub.modules.readiness.service.ReadinessService;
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

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.BDDMockito.given;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@WebMvcTest(value = ReadinessController.class, excludeAutoConfiguration = {SecurityAutoConfiguration.class})
@ActiveProfiles("test")
class ReadinessControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockitoBean
    private ReadinessService readinessService;

    @MockitoBean
    private JwtTokenProvider jwtTokenProvider;

    @MockitoBean
    private UserDetailsService userDetailsService;

    @Test
    @WithMockUser
    void getMyReadinessScore_ShouldReturnScore() throws Exception {
        ReadinessScoreDto score = ReadinessScoreDto.builder()
                .studentId(10L)
                .studentName("John Doe")
                .overallScore(85.5)
                .cgpaScore(90.0)
                .mockTestScore(80.0)
                .codingScore(85.0)
                .resumeScore(100.0)
                .percentileRank(92.0)
                .build();

        given(readinessService.calculateAndGetStudentScore(any())).willReturn(score);

        mockMvc.perform(get("/api/readiness/my-score")
                        .contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data.overallScore").value(85.5))
                .andExpect(jsonPath("$.data.percentileRank").value(92.0));
    }
}
