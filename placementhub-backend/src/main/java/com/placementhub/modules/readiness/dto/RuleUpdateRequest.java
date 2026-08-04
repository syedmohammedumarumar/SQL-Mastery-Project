package com.placementhub.modules.readiness.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public class RuleUpdateRequest {

    @NotBlank(message = "Rule name is required")
    private String ruleName;

    @NotNull(message = "Weightage is required")
    private Double weightage;

    public RuleUpdateRequest() {
    }

    public RuleUpdateRequest(String ruleName, Double weightage) {
        this.ruleName = ruleName;
        this.weightage = weightage;
    }

    public String getRuleName() {
        return ruleName;
    }

    public void setRuleName(String ruleName) {
        this.ruleName = ruleName;
    }

    public Double getWeightage() {
        return weightage;
    }

    public void setWeightage(Double weightage) {
        this.weightage = weightage;
    }

    public static RuleUpdateRequestBuilder builder() {
        return new RuleUpdateRequestBuilder();
    }

    public static class RuleUpdateRequestBuilder {
        private String ruleName;
        private Double weightage;

        RuleUpdateRequestBuilder() {
        }

        public RuleUpdateRequestBuilder ruleName(String ruleName) {
            this.ruleName = ruleName;
            return this;
        }

        public RuleUpdateRequestBuilder weightage(Double weightage) {
            this.weightage = weightage;
            return this;
        }

        public RuleUpdateRequest build() {
            return new RuleUpdateRequest(ruleName, weightage);
        }
    }
}
