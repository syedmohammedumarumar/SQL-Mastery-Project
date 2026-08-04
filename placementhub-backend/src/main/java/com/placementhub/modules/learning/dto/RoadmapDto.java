package com.placementhub.modules.learning.dto;

import java.util.List;

public class RoadmapDto {

    private Long id;
    private String title;
    private String category;
    private String description;
    private String icon;
    private List<TopicDto> topics;
    private double progressPercentage;

    public RoadmapDto() {
    }

    public RoadmapDto(Long id, String title, String category, String description, String icon, List<TopicDto> topics, double progressPercentage) {
        this.id = id;
        this.title = title;
        this.category = category;
        this.description = description;
        this.icon = icon;
        this.topics = topics;
        this.progressPercentage = progressPercentage;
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

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getIcon() {
        return icon;
    }

    public void setIcon(String icon) {
        this.icon = icon;
    }

    public List<TopicDto> getTopics() {
        return topics;
    }

    public void setTopics(List<TopicDto> topics) {
        this.topics = topics;
    }

    public double getProgressPercentage() {
        return progressPercentage;
    }

    public void setProgressPercentage(double progressPercentage) {
        this.progressPercentage = progressPercentage;
    }

    public static RoadmapDtoBuilder builder() {
        return new RoadmapDtoBuilder();
    }

    public static class RoadmapDtoBuilder {
        private Long id;
        private String title;
        private String category;
        private String description;
        private String icon;
        private List<TopicDto> topics;
        private double progressPercentage;

        RoadmapDtoBuilder() {
        }

        public RoadmapDtoBuilder id(Long id) {
            this.id = id;
            return this;
        }

        public RoadmapDtoBuilder title(String title) {
            this.title = title;
            return this;
        }

        public RoadmapDtoBuilder category(String category) {
            this.category = category;
            return this;
        }

        public RoadmapDtoBuilder description(String description) {
            this.description = description;
            return this;
        }

        public RoadmapDtoBuilder icon(String icon) {
            this.icon = icon;
            return this;
        }

        public RoadmapDtoBuilder topics(List<TopicDto> topics) {
            this.topics = topics;
            return this;
        }

        public RoadmapDtoBuilder progressPercentage(double progressPercentage) {
            this.progressPercentage = progressPercentage;
            return this;
        }

        public RoadmapDto build() {
            return new RoadmapDto(id, title, category, description, icon, topics, progressPercentage);
        }
    }
}
