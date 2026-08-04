package com.placementhub.modules.company.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "hiring_steps")
public class HiringStep {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "step_order", nullable = false)
    private Integer stepOrder;

    @Column(name = "title", nullable = false)
    private String title;

    @Column(name = "description", length = 1000)
    private String description;

    @Column(name = "date_str")
    private String date;

    public HiringStep() {
    }

    public HiringStep(Long id, Integer stepOrder, String title, String description, String date) {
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

    public static HiringStepBuilder builder() {
        return new HiringStepBuilder();
    }

    public static class HiringStepBuilder {
        private Long id;
        private Integer stepOrder;
        private String title;
        private String description;
        private String date;

        HiringStepBuilder() {
        }

        public HiringStepBuilder id(Long id) {
            this.id = id;
            return this;
        }

        public HiringStepBuilder stepOrder(Integer stepOrder) {
            this.stepOrder = stepOrder;
            return this;
        }

        public HiringStepBuilder title(String title) {
            this.title = title;
            return this;
        }

        public HiringStepBuilder description(String description) {
            this.description = description;
            return this;
        }

        public HiringStepBuilder date(String date) {
            this.date = date;
            return this;
        }

        public HiringStep build() {
            return new HiringStep(id, stepOrder, title, description, date);
        }
    }
}
