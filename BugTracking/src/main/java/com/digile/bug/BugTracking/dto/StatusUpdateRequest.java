package com.digile.bug.BugTracking.dto;

import com.digile.bug.BugTracking.entity.Bug;

public class StatusUpdateRequest {
    private Bug.Status status;

    public Bug.Status getStatus() { return status; }
    public void setStatus(Bug.Status status) { this.status = status; }
}
