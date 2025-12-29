package com.digile.bug.BugTracking.repository;

import com.digile.bug.BugTracking.entity.Bug;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface BugRepository extends JpaRepository<Bug, Long> {

    // fetch bugs assigned to a specific user
    List<Bug> findByAssignedUser_Id(Long userId);

    // fetch bugs for a specific project
    List<Bug> findByProject_Id(Long projectId);
}
