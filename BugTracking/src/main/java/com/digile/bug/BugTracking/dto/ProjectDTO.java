package com.digile.bug.BugTracking.dto;

public class ProjectDTO {
    private Long id;
    private String name;
    private String description;
    private Long assignedUserId;

    public ProjectDTO() {}

    public ProjectDTO(Long id, String name, String description, Long assignedUserId) {
        this.id = id;
        this.name = name;
        this.description = description;
        this.assignedUserId = assignedUserId;
    }

    // Getters and setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public Long getAssignedUserId() { return assignedUserId; }
    public void setAssignedUserId(Long assignedUserId) { this.assignedUserId = assignedUserId; }

    // Manual builder
    public static class Builder {
        private Long id;
        private String name;
        private String description;
        private Long assignedUserId;

        public Builder id(Long id) { this.id = id; return this; }
        public Builder name(String name) { this.name = name; return this; }
        public Builder description(String description) { this.description = description; return this; }
        public Builder assignedUserId(Long assignedUserId) { this.assignedUserId = assignedUserId; return this; }

        public ProjectDTO build() {
            return new ProjectDTO(id, name, description, assignedUserId);
        }
    }

    public static Builder builder() { return new Builder(); }
}
