package com.digile.bug.BugTracking.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import com.digile.bug.BugTracking.repository.UserRepository;
import com.digile.bug.BugTracking.entity.User;

import com.digile.bug.BugTracking.config.CustomUserDetails;
import com.digile.bug.BugTracking.dto.ProjectDTO;
import com.digile.bug.BugTracking.entity.Project;
import com.digile.bug.BugTracking.service.ProjectService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/projects")
@RequiredArgsConstructor
public class ProjectController {

	@Autowired
    private ProjectService projectService;

    @GetMapping
    @PreAuthorize("hasAnyRole('MANAGER','ADMIN')")
    public ResponseEntity<List<ProjectDTO>> getAllProjects() {
        return ResponseEntity.ok(projectService.getAllProjects());
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('MANAGER','ADMIN','DEVELOPER')")
    public ResponseEntity<Project> getProjectById(@PathVariable Long id) {
        return ResponseEntity.ok(projectService.getProjectById(id));
    }
    
//    @GetMapping("/user/{userId}")
//    @PreAuthorize("#userId == authentication.principal.userId || hasAnyRole('MANAGER','ADMIN')")
//    public ResponseEntity<List<ProjectDTO>> getProjectsByUser(@PathVariable Long userId) {
//        return ResponseEntity.ok(projectService.getProjectsByUserId(userId));
//    }
    
    @GetMapping("/my")
    @PreAuthorize("hasAnyRole('DEVELOPER','TESTER')")
    public ResponseEntity<List<ProjectDTO>> getMyProjects() {
        // Get the logged-in user
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        CustomUserDetails userDetails = (CustomUserDetails) authentication.getPrincipal();
        Long userId = userDetails.getUserId(); // fetch ID from CustomUserDetails

        // Fetch projects for this user
        List<ProjectDTO> projects = projectService.getProjectsByUserId(userId);
        return ResponseEntity.ok(projects);
    }


//    @PostMapping
//    @PreAuthorize("hasAnyRole('MANAGER')")
//    public ResponseEntity<Project> createProject(@RequestBody Project project) {
//        return ResponseEntity.ok(projectService.createProject(project));
//    }
//
//    @PutMapping("/{id}")
//    @PreAuthorize("hasAnyRole('MANAGER')")
//    public ResponseEntity<Project> updateProject(@PathVariable Long id, @RequestBody Project project) {
//        project.setId(id);
//        return ResponseEntity.ok(projectService.updateProject(project));
//    }
    
    
    @Autowired
    private UserRepository userRepository;

    @PostMapping
    @PreAuthorize("hasAnyRole('MANAGER')")
    public ResponseEntity<Project> createProject(@RequestBody ProjectDTO projectDTO) {
        // Fetch User from repository
        User assignedUser = null;
        if (projectDTO.getAssignedUserId() != null) {
            assignedUser = userRepository.findById(projectDTO.getAssignedUserId())
                    .orElseThrow(() -> new RuntimeException("User not found"));
        }

        // Convert DTO to entity
        Project project = new Project();
        project.setId(projectDTO.getId());
        project.setName(projectDTO.getName());
        project.setDescription(projectDTO.getDescription());
        project.setAssignedUserId(assignedUser);

        Project savedProject = projectService.createProject(project);
        return ResponseEntity.ok(savedProject);
    }


//    @PutMapping("/{id}")
//    @PreAuthorize("hasAnyRole('MANAGER')")
//    public ResponseEntity<Project> updateProject(
//            @PathVariable Long id,
//            @RequestBody ProjectDTO projectDTO) {
//
//        Project project = projectService.getProjectById(id);
//        project.setName(projectDTO.getName());
//        project.setDescription(projectDTO.getDescription());
//
//        if (projectDTO.getAssignedUserId() != null) {
//            project.setAssignedUserId(
//                userRepository.findById(projectDTO.getAssignedUserId())
//                    .orElseThrow(() -> new RuntimeException("User not found"))
//            );
//        } else {
//            project.setAssignedUserId(null);
//        }
//
//        return ResponseEntity.ok(projectService.updateProject(project));
//    }
    
    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('MANAGER')")
    public ResponseEntity<Project> updateProject(
            @PathVariable Long id,
            @RequestBody ProjectDTO projectDTO) {

        // Load existing project
        Project project = projectService.getProjectById(id);

        // Only set fields provided in the DTO (avoid overwriting with null)
        if (projectDTO.getName() != null) {
            project.setName(projectDTO.getName());
        }
        if (projectDTO.getDescription() != null) {
            project.setDescription(projectDTO.getDescription());
        }

        if (projectDTO.getAssignedUserId() != null) {
            project.setAssignedUserId(
                userRepository.findById(projectDTO.getAssignedUserId())
                    .orElseThrow(() -> new RuntimeException("User not found"))
            );
        }
        // If DTO does not include assignedUserId, we leave existing assigned user unchanged.

        Project updated = projectService.updateProject(project);
        return ResponseEntity.ok(updated);
    }

    
    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyRole('MANAGER')")
    public ResponseEntity<Void> deleteProject(@PathVariable Long id) {
        projectService.deleteProject(id);
        return ResponseEntity.noContent().build();
    }
}
