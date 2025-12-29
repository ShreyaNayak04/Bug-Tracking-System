package com.digile.bug.BugTracking.repository;

import com.digile.bug.BugTracking.entity.Project;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ProjectRepository extends JpaRepository<Project, Long> {
    List<Project> findByAssignedUserId_Id(Long userId); // filter by assigned user
}
