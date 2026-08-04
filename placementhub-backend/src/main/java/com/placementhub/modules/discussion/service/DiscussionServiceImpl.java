package com.placementhub.modules.discussion.service;

import com.placementhub.constants.AppConstants;
import com.placementhub.exception.ResourceNotFoundException;
import com.placementhub.modules.auth.entity.User;
import com.placementhub.modules.auth.repository.UserRepository;
import com.placementhub.modules.discussion.dto.*;
import com.placementhub.modules.discussion.entity.DiscussionAnswer;
import com.placementhub.modules.discussion.entity.DiscussionQuestion;
import com.placementhub.modules.discussion.entity.QuestionUpvote;
import com.placementhub.modules.discussion.repository.DiscussionAnswerRepository;
import com.placementhub.modules.discussion.repository.DiscussionQuestionRepository;
import com.placementhub.modules.discussion.repository.QuestionUpvoteRepository;
import com.placementhub.payload.PagedResponse;
import jakarta.persistence.criteria.Predicate;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;

import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class DiscussionServiceImpl implements DiscussionService {

    private final DiscussionQuestionRepository questionRepository;
    private final DiscussionAnswerRepository answerRepository;
    private final QuestionUpvoteRepository upvoteRepository;
    private final UserRepository userRepository;

    public DiscussionServiceImpl(
            DiscussionQuestionRepository questionRepository,
            DiscussionAnswerRepository answerRepository,
            QuestionUpvoteRepository upvoteRepository,
            UserRepository userRepository
    ) {
        this.questionRepository = questionRepository;
        this.answerRepository = answerRepository;
        this.upvoteRepository = upvoteRepository;
        this.userRepository = userRepository;
    }

    @Override
    @Transactional(readOnly = true)
    public PagedResponse<QuestionDto> getAllQuestions(
            Long currentUserId, int page, int size, String sortBy, String sortDir, String search, String category
    ) {
        AppConstants.validatePageNumberAndSize(page, size);

        Sort sort = sortDir.equalsIgnoreCase(Sort.Direction.ASC.name()) ?
                Sort.by(sortBy).ascending() : Sort.by(sortBy).descending();

        Pageable pageable = PageRequest.of(page, size, sort);

        Specification<DiscussionQuestion> spec = (root, query, cb) -> {
            List<Predicate> predicates = new ArrayList<>();

            if (StringUtils.hasText(search)) {
                String pattern = "%" + search.toLowerCase() + "%";
                Predicate titlePred = cb.like(cb.lower(root.get("title")), pattern);
                Predicate contentPred = cb.like(cb.lower(root.get("content")), pattern);
                predicates.add(cb.or(titlePred, contentPred));
            }

            if (StringUtils.hasText(category)) {
                predicates.add(cb.equal(cb.lower(root.get("category")), category.toLowerCase()));
            }

            return cb.and(predicates.toArray(new Predicate[0]));
        };

        Page<DiscussionQuestion> questionsPage = questionRepository.findAll(spec, pageable);

        List<QuestionDto> content = questionsPage.getContent().stream()
                .map(q -> mapToQuestionDto(q, currentUserId))
                .collect(Collectors.toList());

        return PagedResponse.of(
                content,
                questionsPage.getNumber(),
                questionsPage.getSize(),
                questionsPage.getTotalElements(),
                questionsPage.getTotalPages(),
                questionsPage.isLast()
        );
    }

    @Override
    @Transactional(readOnly = true)
    public QuestionDto getQuestionById(Long currentUserId, Long id) {
        DiscussionQuestion question = questionRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("DiscussionQuestion", "id", id));
        return mapToQuestionDto(question, currentUserId);
    }

    @Override
    @Transactional
    public QuestionDto createQuestion(Long authorUserId, QuestionRequest request) {
        User author = userRepository.findById(authorUserId)
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", authorUserId));

        DiscussionQuestion question = DiscussionQuestion.builder()
                .title(request.getTitle())
                .content(request.getContent())
                .category(request.getCategory())
                .upvotesCount(0)
                .author(author)
                .build();

        DiscussionQuestion saved = questionRepository.save(question);
        return mapToQuestionDto(saved, authorUserId);
    }

    @Override
    @Transactional
    public AnswerDto addAnswer(Long authorUserId, Long questionId, AnswerRequest request) {
        User author = userRepository.findById(authorUserId)
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", authorUserId));

        DiscussionQuestion question = questionRepository.findById(questionId)
                .orElseThrow(() -> new ResourceNotFoundException("DiscussionQuestion", "id", questionId));

        DiscussionAnswer answer = DiscussionAnswer.builder()
                .content(request.getContent())
                .upvotesCount(0)
                .author(author)
                .question(question)
                .build();

        DiscussionAnswer saved = answerRepository.save(answer);
        return mapToAnswerDto(saved);
    }

    @Override
    @Transactional
    public QuestionDto toggleUpvote(Long currentUserId, Long questionId) {
        User user = userRepository.findById(currentUserId)
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", currentUserId));

        DiscussionQuestion question = questionRepository.findById(questionId)
                .orElseThrow(() -> new ResourceNotFoundException("DiscussionQuestion", "id", questionId));

        upvoteRepository.findByUserIdAndQuestionId(currentUserId, questionId)
                .ifPresentOrElse(
                        upvote -> {
                            upvoteRepository.delete(upvote);
                            question.setUpvotesCount(Math.max(0, question.getUpvotesCount() - 1));
                        },
                        () -> {
                            QuestionUpvote newUpvote = QuestionUpvote.builder()
                                    .user(user)
                                    .question(question)
                                    .build();
                            upvoteRepository.save(newUpvote);
                            question.setUpvotesCount(question.getUpvotesCount() + 1);
                        }
                );

        DiscussionQuestion updated = questionRepository.save(question);
        return mapToQuestionDto(updated, currentUserId);
    }

    private QuestionDto mapToQuestionDto(DiscussionQuestion q, Long currentUserId) {
        boolean upvoted = currentUserId != null && upvoteRepository.existsByUserIdAndQuestionId(currentUserId, q.getId());

        List<AnswerDto> answerDtos = q.getAnswers().stream()
                .map(this::mapToAnswerDto)
                .collect(Collectors.toList());

        return QuestionDto.builder()
                .id(q.getId())
                .title(q.getTitle())
                .content(q.getContent())
                .category(q.getCategory())
                .upvotesCount(q.getUpvotesCount())
                .authorId(q.getAuthor() != null ? q.getAuthor().getId() : null)
                .authorName(q.getAuthor() != null ? q.getAuthor().getName() : "Anonymous")
                .upvotedByCurrentUser(upvoted)
                .answers(answerDtos)
                .createdAt(q.getCreatedAt())
                .build();
    }

    private AnswerDto mapToAnswerDto(DiscussionAnswer a) {
        return AnswerDto.builder()
                .id(a.getId())
                .content(a.getContent())
                .upvotesCount(a.getUpvotesCount())
                .authorId(a.getAuthor() != null ? a.getAuthor().getId() : null)
                .authorName(a.getAuthor() != null ? a.getAuthor().getName() : "Anonymous")
                .createdAt(a.getCreatedAt())
                .build();
    }
}
