package com.digile.bug.BugTracking.controller;

import java.util.List;

import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.digile.bug.BugTracking.config.CustomUserDetails;
import com.digile.bug.BugTracking.dto.BugDTO;
import com.digile.bug.BugTracking.dto.StatusUpdateRequest;
import com.digile.bug.BugTracking.entity.Bug;
import com.digile.bug.BugTracking.service.BugService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/bugs")
@RequiredArgsConstructor
public class BugController {
	@Autowired
    private BugService bugService;

    @GetMapping
    @PreAuthorize("hasAnyRole('MANAGER','ADMIN','TESTER')")
    public ResponseEntity<List<BugDTO>> getAllBugs() {
        return ResponseEntity.ok(bugService.getAllBugs());
    }

    @GetMapping("/my")
//    @PreAuthorize("hasAnyRole('DEVELOPER','TESTER')")
    public ResponseEntity<List<BugDTO>> getMyBugs() {
        // Get the authenticated user
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        CustomUserDetails userDetails = (CustomUserDetails) authentication.getPrincipal();
        Long userId = userDetails.getUserId();

        List<BugDTO> bugs = bugService.getBugsByUserId(userId);
        return ResponseEntity.ok(bugs);
    }



    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('MANAGER','ADMIN','DEVELOPER','TESTER')")
    public ResponseEntity<Bug> getBugById(@PathVariable Long id) {
        return ResponseEntity.ok(bugService.getBugById(id));
    }

    @PostMapping
    @PreAuthorize("hasAnyRole('MANAGER','TESTER')")
    public ResponseEntity<Bug> createBug(@RequestBody Bug bug) {
        return ResponseEntity.ok(bugService.createBug(bug));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('DEVELOPER','TESTER','MANAGER')")
    public ResponseEntity<Bug> updateBug(@PathVariable Long id, @RequestBody Bug bug) {
        bug.setId(id);
        return ResponseEntity.ok(bugService.updateBug(bug));
    }
    
    @PatchMapping("/{id}/status")
    @PreAuthorize("hasAnyRole('DEVELOPER','TESTER','MANAGER')")
    public ResponseEntity<Bug> updateBugStatus(
            @PathVariable Long id,
            @RequestBody StatusUpdateRequest request) {

        Bug updatedBug = bugService.updateBugStatus(id, request.getStatus());
        return ResponseEntity.ok(updatedBug);
    }

    
    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyRole('MANAGER')")
    public ResponseEntity<Void> deleteBug(@PathVariable Long id) {
        bugService.deleteBug(id);
        return ResponseEntity.noContent().build();
    }
}
