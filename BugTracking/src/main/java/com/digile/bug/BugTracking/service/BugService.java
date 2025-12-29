package com.digile.bug.BugTracking.service;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.digile.bug.BugTracking.dto.BugDTO;
import com.digile.bug.BugTracking.entity.Bug;
import com.digile.bug.BugTracking.entity.Project;
import com.digile.bug.BugTracking.entity.User;
import com.digile.bug.BugTracking.repository.BugRepository;
import com.digile.bug.BugTracking.repository.ProjectRepository;
import com.digile.bug.BugTracking.repository.UserRepository;
import com.digile.bug.BugTracking.utils.MapperUtils;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor

public class BugService {

	@Autowired
    private BugRepository bugRepository;
	
	@Autowired
    private UserRepository userRepository;
	@Autowired
    private ProjectRepository projectRepository;
	

    public List<BugDTO> getAllBugs() {
        return bugRepository.findAll()
                .stream()
                .map(MapperUtils::toBugDTO)
                .collect(Collectors.toList());
    }

    public List<BugDTO> getBugsByUserId(Long userId) {
        return bugRepository.findByAssignedUser_Id(userId)   // ✅ new
                .stream()
                .map(MapperUtils::toBugDTO)
                .collect(Collectors.toList());
    }



    public Bug getBugById(Long id) {
        return bugRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Bug not found"));
    }

//    public Bug createBug(Bug bug) {
//        return bugRepository.save(bug);
//    }
//
//    public Bug updateBug(Bug bug) {
//        return bugRepository.save(bug);
//    }
//    
//    public Bug updateBugStatus(Long id, Bug.Status status) {
//        Bug existingBug = bugRepository.findById(id)
//                .orElseThrow(() -> new RuntimeException("Bug not found"));
//
//        existingBug.setStatus(status);
//        return bugRepository.save(existingBug);
//    }

    
    public Bug createBug(Bug bug) {
        bug.setId(null);

        if (bug.getAssignedUser() != null) {
            Long uid = bug.getAssignedUser().getId();
            if (uid == null) {
                throw new IllegalArgumentException("assignedUser must include an id");
            }
            User u = userRepository.findById(uid)
                    .orElseThrow(() -> new RuntimeException("Assigned user not found"));
            bug.setAssignedUser(u);
        } else {
            throw new IllegalArgumentException("assignedUser is required");
        }

        if (bug.getProject() != null) {
            Long pid = bug.getProject().getId();
            if (pid == null) {
                throw new IllegalArgumentException("project must include an id");
            }
            Project p = projectRepository.findById(pid)
                    .orElseThrow(() -> new RuntimeException("Project not found"));
            bug.setProject(p);
        } else {
            throw new IllegalArgumentException("project is required");
        }

        if (bug.getPriority() == null) {
            throw new IllegalArgumentException("priority is required");
        }
        if (bug.getStatus() == null) {
            throw new IllegalArgumentException("status is required");
        }

        return bugRepository.save(bug);
    }

    
    public Bug updateBug(Bug bug) {
        if (bug.getId() == null) {
            throw new IllegalArgumentException("Bug ID cannot be null for update");
        }

        Bug existing = bugRepository.findById(bug.getId())
                .orElseThrow(() -> new RuntimeException("Bug not found"));

        if (bug.getTitle() != null) {
            existing.setTitle(bug.getTitle());
        }
        if (bug.getDescription() != null) {
            existing.setDescription(bug.getDescription());
        }
        if (bug.getPriority() != null) {
            existing.setPriority(bug.getPriority());
        }
        if (bug.getStatus() != null) {
            existing.setStatus(bug.getStatus());
        }

        // Only change assigned user if request provided a non-null assignedUser with id
        if (bug.getAssignedUser() != null) {
            Long uid = bug.getAssignedUser().getId();
            if (uid == null) {
                throw new IllegalArgumentException("assignedUser must include an id when provided");
            }
            User u = userRepository.findById(uid)
                    .orElseThrow(() -> new RuntimeException("Assigned user not found"));
            existing.setAssignedUser(u);
        }

        // Only change project if request provided a non-null project with id
        if (bug.getProject() != null) {
            Long pid = bug.getProject().getId();
            if (pid == null) {
                throw new IllegalArgumentException("project must include an id when provided");
            }
            Project p = projectRepository.findById(pid)
                    .orElseThrow(() -> new RuntimeException("Project not found"));
            existing.setProject(p);
        }


        return bugRepository.save(existing);
    }

    public Bug updateBugStatus(Long id, Bug.Status status) {
        Bug existingBug = bugRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Bug not found"));

        existingBug.setStatus(status);
        return bugRepository.save(existingBug);
    }

    
    public void deleteBug(Long id) {
        bugRepository.deleteById(id);
    }
}
