package com.digile.bug.BugTracking.utils;

import com.digile.bug.BugTracking.dto.BugDTO;
import com.digile.bug.BugTracking.dto.ProjectDTO;
import com.digile.bug.BugTracking.dto.UserDTO;
import com.digile.bug.BugTracking.entity.Bug;
import com.digile.bug.BugTracking.entity.Project;
import com.digile.bug.BugTracking.entity.User;

public class MapperUtils {

    // User entity to DTO
    public static UserDTO toUserDTO(User user) {
        return UserDTO.builder()
                .id(user.getId())
                .name(user.getName())
                .email(user.getEmail())
                .role(user.getRole().name())
                .build();
    }

    // Project entity to DTO
    public static ProjectDTO toProjectDTO(Project project) {
        return ProjectDTO.builder()
                .id(project.getId())
                .name(project.getName())
                .description(project.getDescription())
                .assignedUserId(project.getAssignedUserId() != null ? project.getAssignedUserId().getId() : null)
                .build();
    }

    // Bug entity to DTO
 // Bug entity to DTO
    public static BugDTO toBugDTO(Bug bug) {
        return BugDTO.builder()
                .id(bug.getId())
                .title(bug.getTitle())
                .description(bug.getDescription())
                .status(bug.getStatus())
                .priority(bug.getPriority())
                .assignedUserId(bug.getAssignedUser() != null ? bug.getAssignedUser().getId() : null)
                .projectId(bug.getProject() != null ? bug.getProject().getId() : null)
                .createdAt(bug.getCreatedAt())   // add this
                .updatedAt(bug.getUpdatedAt())   // add this
                .build();
    }

}
