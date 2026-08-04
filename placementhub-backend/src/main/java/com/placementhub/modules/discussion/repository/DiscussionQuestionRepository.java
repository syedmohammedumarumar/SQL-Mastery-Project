package com.placementhub.modules.discussion.repository;

import com.placementhub.modules.discussion.entity.DiscussionQuestion;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface DiscussionQuestionRepository extends JpaRepository<DiscussionQuestion, Long>, JpaSpecificationExecutor<DiscussionQuestion> {

    Page<DiscussionQuestion> findByCategoryIgnoreCase(String category, Pageable pageable);

    List<DiscussionQuestion> findByAuthorIdOrderByCreatedAtDesc(Long authorId);
}
