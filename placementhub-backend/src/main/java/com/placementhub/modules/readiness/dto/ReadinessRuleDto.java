package com.placementhub.modules.readiness.dto;

public class ReadinessRuleDto {

    private Long id;
    private String ruleName;
    private double weightage;

    public ReadinessRuleDto() {
    }

    public ReadinessRuleDto(Long id, String ruleName, double weightage) {
        this.id = id;
        this.ruleName = ruleName;
        this.weightage = weightage;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getRuleName() {
        return ruleName;
    }

    public void setRuleName(String ruleName) {
        this.ruleName = ruleName;
    }

    public double getWeightage() {
        return weightage;
    }

    public void setWeightage(double weightage) {
        this.weightage = weightage;
    }

    public static ReadinessRuleDtoBuilder builder() {
        return new ReadinessRuleDtoBuilder();
    }

    public static class ReadinessRuleDtoBuilder {
        private Long id;
        private String ruleName;
        private double weightage;

        ReadinessRuleDtoBuilder() {
        }

        public ReadinessRuleDtoBuilder id(Long id) {
            this.id = id;
            return this;
        }

        public ReadinessRuleDtoBuilder ruleName(String ruleName) {
            this.ruleName = ruleName;
            return this;
        }

        public ReadinessRuleDtoBuilder weightage(double weightage) {
            this.weightage = weightage;
            return this;
        }

        public ReadinessRuleDto build() {
            return new ReadinessRuleDto(id, ruleName, weightage);
        }
    }
}
