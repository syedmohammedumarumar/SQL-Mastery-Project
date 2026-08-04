package com.placementhub.discussion;

import com.placementhub.modules.discussion.controller.DiscussionController;
import com.placementhub.modules.discussion.dto.QuestionDto;
import com.placementhub.modules.discussion.service.DiscussionService;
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

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyInt;
import static org.mockito.BDDMockito.given;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@WebMvcTest(value = DiscussionController.class, excludeAutoConfiguration = {SecurityAutoConfiguration.class})
@ActiveProfiles("test")
class DiscussionControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockitoBean
    private DiscussionService discussionService;

    @MockitoBean
    private JwtTokenProvider jwtTokenProvider;

    @MockitoBean
    private UserDetailsService userDetailsService;

    @Test
    @WithMockUser
    void getAllQuestions_ShouldReturnPagedResponse() throws Exception {
        QuestionDto question = QuestionDto.builder()
                .id(1L)
                .title("How to prepare for Amazon SDE 1 Online Assessment?")
                .content("What are the key LeetCode patterns to focus on?")
                .category("Interview Prep")
                .upvotesCount(15)
                .authorName("Alice")
                .build();

        PagedResponse<QuestionDto> pagedResponse = PagedResponse.of(
                Collections.singletonList(question), 0, 10, 1, 1, true
        );

        given(discussionService.getAllQuestions(any(), anyInt(), anyInt(), any(), any(), any(), any()))
                .willReturn(pagedResponse);

        mockMvc.perform(get("/api/discussions")
                        .contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data.content[0].title").value("How to prepare for Amazon SDE 1 Online Assessment?"))
                .andExpect(jsonPath("$.data.content[0].upvotesCount").value(15));
    }
}
