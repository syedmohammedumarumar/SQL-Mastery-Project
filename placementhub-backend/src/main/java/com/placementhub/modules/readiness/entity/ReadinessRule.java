package com.placementhub.modules.readiness.entity;

import com.placementhub.audit.BaseEntity;
import jakarta.persistence.*;

@Entity
@Table(name = "readiness_rules")
public class ReadinessRule extends BaseEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "rule_name", nullable = false, unique = true)
    private String ruleName; // CGPA, MOCK_TEST, CODING, RESUME

    @Column(name = "weightage", nullable = false)
    private double weightage = 25.0; // Weightage percentage

    public ReadinessRule() {
    }

    public ReadinessRule(Long id, String ruleName, double weightage) {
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

    public static ReadinessRuleBuilder builder() {
        return new ReadinessRuleBuilder();
    }

    public static class ReadinessRuleBuilder {
        private Long id;
        private String ruleName;
        private double weightage = 25.0;

        ReadinessRuleBuilder() {
        }

        public ReadinessRuleBuilder id(Long id) {
            this.id = id;
            return this;
        }

        public ReadinessRuleBuilder ruleName(String ruleName) {
            this.ruleName = ruleName;
            return this;
        }

        public ReadinessRuleBuilder weightage(double weightage) {
            this.weightage = weightage;
            return this;
        }

        public ReadinessRule build() {
            return new ReadinessRule(id, ruleName, weightage);
        }
    }
}
