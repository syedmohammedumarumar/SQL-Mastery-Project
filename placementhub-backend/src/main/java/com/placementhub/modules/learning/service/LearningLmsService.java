package com.placementhub.modules.learning.service;

import com.placementhub.modules.learning.dto.RoadmapDto;

import java.util.List;

public interface LearningLmsService {

    List<RoadmapDto> getAllRoadmaps(Long studentUserId, String category);

    RoadmapDto getRoadmapById(Long studentUserId, Long roadmapId);

    void toggleTopicCompletion(Long studentUserId, Long topicId);
}
