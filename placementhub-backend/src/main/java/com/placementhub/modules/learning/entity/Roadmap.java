package com.placementhub.modules.learning.entity;

import com.placementhub.audit.BaseEntity;
import jakarta.persistence.*;

import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "roadmaps")
public class Roadmap extends BaseEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "title", nullable = false)
    private String title;

    @Column(name = "category", nullable = false, length = 50)
    private String category; // DSA, System Design, Aptitude, Web Dev

    @Column(name = "description", length = 1000)
    private String description;

    @Column(name = "icon")
    private String icon;

    @OneToMany(mappedBy = "roadmap", cascade = CascadeType.ALL, orphanRemoval = true)
    @OrderBy("stepOrder ASC")
    private List<Topic> topics = new ArrayList<>();

    public Roadmap() {
    }

    public Roadmap(Long id, String title, String category, String description, String icon, List<Topic> topics) {
        this.id = id;
        this.title = title;
        this.category = category;
        this.description = description;
        this.icon = icon;
        if (topics != null) {
            this.topics = topics;
        }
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

    public List<Topic> getTopics() {
        return topics;
    }

    public void setTopics(List<Topic> topics) {
        this.topics = topics;
    }

    public static RoadmapBuilder builder() {
        return new RoadmapBuilder();
    }

    public static class RoadmapBuilder {
        private Long id;
        private String title;
        private String category;
        private String description;
        private String icon;
        private List<Topic> topics = new ArrayList<>();

        RoadmapBuilder() {
        }

        public RoadmapBuilder id(Long id) {
            this.id = id;
            return this;
        }

        public RoadmapBuilder title(String title) {
            this.title = title;
            return this;
        }

        public RoadmapBuilder category(String category) {
            this.category = category;
            return this;
        }

        public RoadmapBuilder description(String description) {
            this.description = description;
            return this;
        }

        public RoadmapBuilder icon(String icon) {
            this.icon = icon;
            return this;
        }

        public RoadmapBuilder topics(List<Topic> topics) {
            this.topics = topics;
            return this;
        }

        public Roadmap build() {
            return new Roadmap(id, title, category, description, icon, topics);
        }
    }
}
