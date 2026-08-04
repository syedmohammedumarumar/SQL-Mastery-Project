package com.placementhub.modules.discussion.controller;

import com.placementhub.constants.AppConstants;
import com.placementhub.modules.discussion.dto.*;
import com.placementhub.modules.discussion.service.DiscussionService;
import com.placementhub.payload.ApiResponse;
import com.placementhub.payload.PagedResponse;
import com.placementhub.security.UserPrincipal;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/discussions")
@Tag(name = "Community Discussion Forum", description = "APIs for Q&A Forum, Peer Discussions, Answers, and Upvoting")
public class DiscussionController {

    private final DiscussionService discussionService;

    public DiscussionController(DiscussionService discussionService) {
        this.discussionService = discussionService;
    }

    @GetMapping
    @Operation(summary = "Get paginated list of discussion forum questions")
    public ResponseEntity<ApiResponse<PagedResponse<QuestionDto>>> getAllQuestions(
            @RequestParam(value = "page", defaultValue = AppConstants.DEFAULT_PAGE_NUMBER, required = false) int page,
            @RequestParam(value = "size", defaultValue = AppConstants.DEFAULT_PAGE_SIZE, required = false) int size,
            @RequestParam(value = "sortBy", defaultValue = AppConstants.DEFAULT_SORT_BY, required = false) String sortBy,
            @RequestParam(value = "sortDir", defaultValue = AppConstants.DEFAULT_SORT_DIRECTION, required = false) String sortDir,
            @RequestParam(value = "search", required = false) String search,
            @RequestParam(value = "category", required = false) String category
    ) {
        Long userId = getCurrentUserId();
        PagedResponse<QuestionDto> response = discussionService.getAllQuestions(userId, page, size, sortBy, sortDir, search, category);
        return ResponseEntity.ok(ApiResponse.success("Discussion questions retrieved", response));
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get question details and list of posted answers")
    public ResponseEntity<ApiResponse<QuestionDto>> getQuestionById(@PathVariable("id") Long id) {
        Long userId = getCurrentUserId();
        QuestionDto question = discussionService.getQuestionById(userId, id);
        return ResponseEntity.ok(ApiResponse.success("Question details retrieved", question));
    }

    @PostMapping
    @PreAuthorize("isAuthenticated()")
    @Operation(summary = "Ask a new discussion question")
    public ResponseEntity<ApiResponse<QuestionDto>> createQuestion(@Valid @RequestBody QuestionRequest request) {
        Long userId = getCurrentUserId();
        QuestionDto created = discussionService.createQuestion(userId, request);
        return ResponseEntity.status(HttpStatus.CREATED).body(ApiResponse.success("Question posted successfully", created));
    }

    @PostMapping("/{id}/answers")
    @PreAuthorize("isAuthenticated()")
    @Operation(summary = "Post an answer to a discussion question")
    public ResponseEntity<ApiResponse<AnswerDto>> addAnswer(
            @PathVariable("id") Long id,
            @Valid @RequestBody AnswerRequest request
    ) {
        Long userId = getCurrentUserId();
        AnswerDto answer = discussionService.addAnswer(userId, id, request);
        return ResponseEntity.status(HttpStatus.CREATED).body(ApiResponse.success("Answer posted successfully", answer));
    }

    @PostMapping("/{id}/upvote")
    @PreAuthorize("isAuthenticated()")
    @Operation(summary = "Toggle upvote on a discussion question")
    public ResponseEntity<ApiResponse<QuestionDto>> toggleUpvote(@PathVariable("id") Long id) {
        Long userId = getCurrentUserId();
        QuestionDto updated = discussionService.toggleUpvote(userId, id);
        return ResponseEntity.ok(ApiResponse.success("Upvote status toggled successfully", updated));
    }

    private Long getCurrentUserId() {
        Object principal = SecurityContextHolder.getContext().getAuthentication() != null ?
                SecurityContextHolder.getContext().getAuthentication().getPrincipal() : null;
        if (principal instanceof UserPrincipal userPrincipal) {
            return userPrincipal.getId();
        }
        return 1L;
    }
}
