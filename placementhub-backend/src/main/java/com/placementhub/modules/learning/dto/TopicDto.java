package com.placementhub.modules.learning.dto;

public class TopicDto {

    private Long id;
    private String title;
    private String description;
    private String videoUrl;
    private String pdfUrl;
    private String practiceUrl;
    private Integer stepOrder;
    private boolean completed;

    public TopicDto() {
    }

    public TopicDto(Long id, String title, String description, String videoUrl, String pdfUrl, String practiceUrl, Integer stepOrder, boolean completed) {
        this.id = id;
        this.title = title;
        this.description = description;
        this.videoUrl = videoUrl;
        this.pdfUrl = pdfUrl;
        this.practiceUrl = practiceUrl;
        this.stepOrder = stepOrder;
        this.completed = completed;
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

    public boolean isCompleted() {
        return completed;
    }

    public void setCompleted(boolean completed) {
        this.completed = completed;
    }

    public static TopicDtoBuilder builder() {
        return new TopicDtoBuilder();
    }

    public static class TopicDtoBuilder {
        private Long id;
        private String title;
        private String description;
        private String videoUrl;
        private String pdfUrl;
        private String practiceUrl;
        private Integer stepOrder;
        private boolean completed;

        TopicDtoBuilder() {
        }

        public TopicDtoBuilder id(Long id) {
            this.id = id;
            return this;
        }

        public TopicDtoBuilder title(String title) {
            this.title = title;
            return this;
        }

        public TopicDtoBuilder description(String description) {
            this.description = description;
            return this;
        }

        public TopicDtoBuilder videoUrl(String videoUrl) {
            this.videoUrl = videoUrl;
            return this;
        }

        public TopicDtoBuilder pdfUrl(String pdfUrl) {
            this.pdfUrl = pdfUrl;
            return this;
        }

        public TopicDtoBuilder practiceUrl(String practiceUrl) {
            this.practiceUrl = practiceUrl;
            return this;
        }

        public TopicDtoBuilder stepOrder(Integer stepOrder) {
            this.stepOrder = stepOrder;
            return this;
        }

        public TopicDtoBuilder completed(boolean completed) {
            this.completed = completed;
            return this;
        }

        public TopicDto build() {
            return new TopicDto(id, title, description, videoUrl, pdfUrl, practiceUrl, stepOrder, completed);
        }
    }
}
