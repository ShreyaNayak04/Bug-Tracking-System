package com.digile.bug.BugTracking.dto;

import java.time.LocalDateTime;

import com.digile.bug.BugTracking.entity.Bug;
import com.digile.bug.BugTracking.entity.Bug.Priority;
import com.digile.bug.BugTracking.entity.Bug.Status;

public class BugDTO {

    private Long id;
    private String title;
    private String description;
    private Bug.Status status;
    private Bug.Priority priority;
    private Long assignedUser;
    private Long projectId;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    // Default Constructor
    public BugDTO() {}

    // Parameterized Constructor
    public BugDTO(Long id, String title, String description, Status status, Priority priority,
                  Long assignedUserId, Long projectId, LocalDateTime createdAt, LocalDateTime updatedAt) {
        this.id = id;
        this.title = title;
        this.description = description;
        this.status = status;
        this.priority = priority;
        this.assignedUser = assignedUserId;
        this.projectId = projectId;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
    }

    // Getters & Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public Status getStatus() { return status; }
    public void setStatus(Status status) { this.status = status; }

    public Priority getPriority() { return priority; }
    public void setPriority(Priority priority) { this.priority = priority; }

    public Long getAssignedUserId() { return assignedUser; }
    public void setAssignedUserId(Long assignedUser) { this.assignedUser = assignedUser; }

    public Long getProjectId() { return projectId; }
    public void setProjectId(Long projectId) { this.projectId = projectId; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }

    public LocalDateTime getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; }

    // Manual Builder
    public static class Builder {
        private Long id;
        private String title;
        private String description;
        private Status status;
        private Priority priority;
        private Long assignedUserId;
        private Long projectId;
        private LocalDateTime createdAt;
        private LocalDateTime updatedAt;

        public Builder id(Long id) { this.id = id; return this; }
        public Builder title(String title) { this.title = title; return this; }
        public Builder description(String description) { this.description = description; return this; }
        public Builder status(Status status) { this.status = status; return this; }
        public Builder priority(Priority priority) { this.priority = priority; return this; }
        public Builder assignedUserId(Long assignedUserId) { this.assignedUserId = assignedUserId; return this; }
        public Builder projectId(Long projectId) { this.projectId = projectId; return this; }
        public Builder createdAt(LocalDateTime createdAt) { this.createdAt = createdAt; return this; }
        public Builder updatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; return this; }

        public BugDTO build() {
            return new BugDTO(id, title, description, status, priority, assignedUserId, projectId, createdAt, updatedAt);
        }
    }

    public static Builder builder() {
        return new Builder();
    }
}
