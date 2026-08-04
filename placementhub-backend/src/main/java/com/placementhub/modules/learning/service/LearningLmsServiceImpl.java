package com.placementhub.modules.learning.service;

import com.placementhub.exception.ResourceNotFoundException;
import com.placementhub.modules.auth.entity.User;
import com.placementhub.modules.auth.repository.UserRepository;
import com.placementhub.modules.learning.dto.RoadmapDto;
import com.placementhub.modules.learning.dto.TopicDto;
import com.placementhub.modules.learning.entity.Roadmap;
import com.placementhub.modules.learning.entity.StudentProgress;
import com.placementhub.modules.learning.entity.Topic;
import com.placementhub.modules.learning.repository.RoadmapRepository;
import com.placementhub.modules.learning.repository.StudentProgressRepository;
import com.placementhub.modules.learning.repository.TopicRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;

import java.time.LocalDateTime;
import java.util.HashSet;
import java.util.List;

import java.util.Set;
import java.util.stream.Collectors;

@Service
public class LearningLmsServiceImpl implements LearningLmsService {

    private final RoadmapRepository roadmapRepository;
    private final TopicRepository topicRepository;
    private final StudentProgressRepository progressRepository;
    private final UserRepository userRepository;

    public LearningLmsServiceImpl(
            RoadmapRepository roadmapRepository,
            TopicRepository topicRepository,
            StudentProgressRepository progressRepository,
            UserRepository userRepository
    ) {
        this.roadmapRepository = roadmapRepository;
        this.topicRepository = topicRepository;
        this.progressRepository = progressRepository;
        this.userRepository = userRepository;
    }

    @Override
    @Transactional(readOnly = true)
    public List<RoadmapDto> getAllRoadmaps(Long studentUserId, String category) {
        List<Roadmap> roadmaps;
        if (StringUtils.hasText(category)) {
            roadmaps = roadmapRepository.findByCategoryIgnoreCase(category);
        } else {
            roadmaps = roadmapRepository.findAll();
        }

        Set<Long> completedTopicIds = getCompletedTopicIds(studentUserId);

        return roadmaps.stream()
                .map(r -> mapToDto(r, completedTopicIds))
                .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public RoadmapDto getRoadmapById(Long studentUserId, Long roadmapId) {
        Roadmap roadmap = roadmapRepository.findById(roadmapId)
                .orElseThrow(() -> new ResourceNotFoundException("Roadmap", "id", roadmapId));

        Set<Long> completedTopicIds = getCompletedTopicIds(studentUserId);
        return mapToDto(roadmap, completedTopicIds);
    }

    @Override
    @Transactional
    public void toggleTopicCompletion(Long studentUserId, Long topicId) {
        User student = userRepository.findById(studentUserId)
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", studentUserId));

        Topic topic = topicRepository.findById(topicId)
                .orElseThrow(() -> new ResourceNotFoundException("Topic", "id", topicId));

        progressRepository.findByStudentIdAndTopicId(studentUserId, topicId)
                .ifPresentOrElse(
                        progress -> {
                            progress.setCompleted(!progress.isCompleted());
                            progress.setCompletedAt(progress.isCompleted() ? LocalDateTime.now() : null);
                            progressRepository.save(progress);
                        },
                        () -> {
                            StudentProgress newProgress = StudentProgress.builder()
                                    .student(student)
                                    .topic(topic)
                                    .completed(true)
                                    .completedAt(LocalDateTime.now())
                                    .build();
                            progressRepository.save(newProgress);
                        }
                );
    }

    private Set<Long> getCompletedTopicIds(Long studentUserId) {
        if (studentUserId == null) return new HashSet<>();
        return progressRepository.findByStudentIdAndCompletedTrue(studentUserId).stream()
                .map(p -> p.getTopic().getId())
                .collect(Collectors.toSet());
    }

    private RoadmapDto mapToDto(Roadmap roadmap, Set<Long> completedTopicIds) {
        List<TopicDto> topicDtos = roadmap.getTopics().stream()
                .map(t -> TopicDto.builder()
                        .id(t.getId())
                        .title(t.getTitle())
                        .description(t.getDescription())
                        .videoUrl(t.getVideoUrl())
                        .pdfUrl(t.getPdfUrl())
                        .practiceUrl(t.getPracticeUrl())
                        .stepOrder(t.getStepOrder())
                        .completed(completedTopicIds.contains(t.getId()))
                        .build())
                .collect(Collectors.toList());

        long completedCount = topicDtos.stream().filter(TopicDto::isCompleted).count();
        double pct = !topicDtos.isEmpty() ? ((double) completedCount / topicDtos.size()) * 100.0 : 0.0;

        return RoadmapDto.builder()
                .id(roadmap.getId())
                .title(roadmap.getTitle())
                .category(roadmap.getCategory())
                .description(roadmap.getDescription())
                .icon(roadmap.getIcon())
                .topics(topicDtos)
                .progressPercentage(Math.round(pct * 100.0) / 100.0)
                .build();
    }
}
