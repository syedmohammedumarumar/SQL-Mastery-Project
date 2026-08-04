package com.placementhub.modules.learning.repository;

import com.placementhub.modules.learning.entity.Topic;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface TopicRepository extends JpaRepository<Topic, Long> {

    List<Topic> findByRoadmapIdOrderByStepOrderAsc(Long roadmapId);
}
