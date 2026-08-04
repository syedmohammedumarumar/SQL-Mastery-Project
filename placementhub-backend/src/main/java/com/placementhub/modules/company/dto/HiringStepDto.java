package com.placementhub.modules.company.dto;

public class HiringStepDto {

    private Long id;
    private Integer stepOrder;
    private String title;
    private String description;
    private String date;

    public HiringStepDto() {
    }

    public HiringStepDto(Long id, Integer stepOrder, String title, String description, String date) {
        this.id = id;
        this.stepOrder = stepOrder;
        this.title = title;
        this.description = description;
        this.date = date;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Integer getStepOrder() {
        return stepOrder;
    }

    public void setStepOrder(Integer stepOrder) {
        this.stepOrder = stepOrder;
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

    public String getDate() {
        return date;
    }

    public void setDate(String date) {
        this.date = date;
    }

    public static HiringStepDtoBuilder builder() {
        return new HiringStepDtoBuilder();
    }

    public static class HiringStepDtoBuilder {
        private Long id;
        private Integer stepOrder;
        private String title;
        private String description;
        private String date;

        HiringStepDtoBuilder() {
        }

        public HiringStepDtoBuilder id(Long id) {
            this.id = id;
            return this;
        }

        public HiringStepDtoBuilder stepOrder(Integer stepOrder) {
            this.stepOrder = stepOrder;
            return this;
        }

        public HiringStepDtoBuilder title(String title) {
            this.title = title;
            return this;
        }

        public HiringStepDtoBuilder description(String description) {
            this.description = description;
            return this;
        }

        public HiringStepDtoBuilder date(String date) {
            this.date = date;
            return this;
        }

        public HiringStepDto build() {
            return new HiringStepDto(id, stepOrder, title, description, date);
        }
    }
}
