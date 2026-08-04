package com.placementhub.modules.discussion.repository;

import com.placementhub.modules.discussion.entity.QuestionUpvote;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface QuestionUpvoteRepository extends JpaRepository<QuestionUpvote, Long> {

    Optional<QuestionUpvote> findByUserIdAndQuestionId(Long userId, Long questionId);

    boolean existsByUserIdAndQuestionId(Long userId, Long questionId);
}
