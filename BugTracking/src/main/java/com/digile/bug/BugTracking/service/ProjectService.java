package com.digile.bug.BugTracking.service;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.digile.bug.BugTracking.dto.ProjectDTO;
import com.digile.bug.BugTracking.entity.Project;
import com.digile.bug.BugTracking.repository.ProjectRepository;
import com.digile.bug.BugTracking.utils.MapperUtils;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class ProjectService {

	@Autowired
    private ProjectRepository projectRepository;

    public List<ProjectDTO> getAllProjects() {
        return projectRepository.findAll()
                .stream()
                .map(MapperUtils::toProjectDTO)
                .collect(Collectors.toList());
    }

    public Project getProjectById(Long id) {
        return projectRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Project not found"));
    }
    
    public List<ProjectDTO> getProjectsByUserId(Long userId) {
        return projectRepository.findByAssignedUserId_Id(userId)
                .stream()
                .map(MapperUtils::toProjectDTO)
                .collect(Collectors.toList());
    }


    public Project createProject(Project project) {
        return projectRepository.save(project);
    }

//    public Project updateProject(Project project) {
//        return projectRepository.save(project);
//    }
    
    public Project updateProject(Project project) {
        if (project.getId() == null) {
            throw new IllegalArgumentException("Project ID cannot be null for update");
        }

        Project existing = projectRepository.findById(project.getId())
                .orElseThrow(() -> new RuntimeException("Project not found"));

        if (project.getName() != null) {
            existing.setName(project.getName());
        }
        if (project.getDescription() != null) {
            existing.setDescription(project.getDescription());
        }
        if (project.getAssignedUserId() != null) {
            existing.setAssignedUserId(project.getAssignedUserId());
        }

        return projectRepository.save(existing);
    }

    public void deleteProject(Long id) {
        projectRepository.deleteById(id);
    }
}
