package com.digile.bug.BugTracking.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.SequenceGenerator;
import jakarta.persistence.Table;

@Entity
@Table(name = "projects")

@SequenceGenerator(name = "project_seq", sequenceName = "project_seq", allocationSize = 1)
public class Project {

    @Id
    @Column(name = "id")
    @GeneratedValue(strategy = GenerationType.SEQUENCE, generator = "project_seq")
    private Long id;

    @Column(name = "name")
    private String name;

    @Column(name = "description")
    private String description;

    @ManyToOne
    @JoinColumn(name = "user_id")
    private User assignedUserId;

    
    public Project() {}

    public Project(Long id, String name, String description, User  assignedUserId) {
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

    public User  getAssignedUserId() { return assignedUserId; }
    public void setAssignedUserId(User  assignedUserId) { this.assignedUserId = assignedUserId; }
}
