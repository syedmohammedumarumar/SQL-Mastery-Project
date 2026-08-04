package com.placementhub.modules.learning.entity;

import com.placementhub.audit.BaseEntity;
import jakarta.persistence.*;

@Entity
@Table(name = "topics")
public class Topic extends BaseEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "title", nullable = false)
    private String title;

    @Column(name = "description", length = 1000)
    private String description;

    @Column(name = "video_url")
    private String videoUrl;

    @Column(name = "pdf_url")
    private String pdfUrl;

    @Column(name = "practice_url")
    private String practiceUrl;

    @Column(name = "step_order", nullable = false)
    private Integer stepOrder = 1;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "roadmap_id")
    private Roadmap roadmap;

    public Topic() {
    }

    public Topic(Long id, String title, String description, String videoUrl, String pdfUrl, String practiceUrl, Integer stepOrder, Roadmap roadmap) {
        this.id = id;
        this.title = title;
        this.description = description;
        this.videoUrl = videoUrl;
        this.pdfUrl = pdfUrl;
        this.practiceUrl = practiceUrl;
        this.stepOrder = stepOrder != null ? stepOrder : 1;
        this.roadmap = roadmap;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getVideoUrl() {
        return videoUrl;
    }

    public void setVideoUrl(String videoUrl) {
        this.videoUrl = videoUrl;
    }

    public String getPdfUrl() {
        return pdfUrl;
    }

    public void setPdfUrl(String pdfUrl) {
        this.pdfUrl = pdfUrl;
    }

    public String getPracticeUrl() {
        return practiceUrl;
    }

    public void setPracticeUrl(String practiceUrl) {
        this.practiceUrl = practiceUrl;
    }

    public Integer getStepOrder() {
        return stepOrder;
    }

    public void setStepOrder(Integer stepOrder) {
        this.stepOrder = stepOrder;
    }

    public Roadmap getRoadmap() {
        return roadmap;
    }

    public void setRoadmap(Roadmap roadmap) {
        this.roadmap = roadmap;
    }

    public static TopicBuilder builder() {
        return new TopicBuilder();
    }

    public static class TopicBuilder {
        private Long id;
        private String title;
        private String description;
        private String videoUrl;
        private String pdfUrl;
        private String practiceUrl;
        private Integer stepOrder = 1;
        private Roadmap roadmap;

        TopicBuilder() {
        }

        public TopicBuilder id(Long id) {
            this.id = id;
            return this;
        }

        public TopicBuilder title(String title) {
            this.title = title;
            return this;
        }

        public TopicBuilder description(String description) {
            this.description = description;
            return this;
        }

        public TopicBuilder videoUrl(String videoUrl) {
            this.videoUrl = videoUrl;
            return this;
        }

        public TopicBuilder pdfUrl(String pdfUrl) {
            this.pdfUrl = pdfUrl;
            return this;
        }

        public TopicBuilder practiceUrl(String practiceUrl) {
            this.practiceUrl = practiceUrl;
            return this;
        }

        public TopicBuilder stepOrder(Integer stepOrder) {
            this.stepOrder = stepOrder;
            return this;
        }

        public TopicBuilder roadmap(Roadmap roadmap) {
            this.roadmap = roadmap;
            return this;
        }

        public Topic build() {
            return new Topic(id, title, description, videoUrl, pdfUrl, practiceUrl, stepOrder, roadmap);
        }
    }
}
