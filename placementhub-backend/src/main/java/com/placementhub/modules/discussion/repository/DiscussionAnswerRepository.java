package com.placementhub.modules.discussion.repository;

import com.placementhub.modules.discussion.entity.DiscussionAnswer;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface DiscussionAnswerRepository extends JpaRepository<DiscussionAnswer, Long> {

    List<DiscussionAnswer> findByQuestionIdOrderByCreatedAtAsc(Long questionId);
}
