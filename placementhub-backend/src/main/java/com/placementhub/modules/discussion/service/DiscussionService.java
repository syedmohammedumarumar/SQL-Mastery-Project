package com.placementhub.modules.discussion.service;

import com.placementhub.modules.discussion.dto.*;
import com.placementhub.payload.PagedResponse;

public interface DiscussionService {

    PagedResponse<QuestionDto> getAllQuestions(Long currentUserId, int page, int size, String sortBy, String sortDir, String search, String category);

    QuestionDto getQuestionById(Long currentUserId, Long id);

    QuestionDto createQuestion(Long authorUserId, QuestionRequest request);

    AnswerDto addAnswer(Long authorUserId, Long questionId, AnswerRequest request);

    QuestionDto toggleUpvote(Long currentUserId, Long questionId);
}
