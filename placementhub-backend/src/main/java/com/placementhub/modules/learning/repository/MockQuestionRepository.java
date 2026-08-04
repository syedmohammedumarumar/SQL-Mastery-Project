package com.placementhub.modules.learning.repository;

import com.placementhub.modules.learning.entity.MockQuestion;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface MockQuestionRepository extends JpaRepository<MockQuestion, Long> {

    List<MockQuestion> findByMockTestId(Long mockTestId);
}
