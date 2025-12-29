package com.digile.bug.BugTracking.dto;

public class LoginResponse {

    private String token;
    private Long userId;
    private String name;
    private String role;

    // Default constructor
    

    // Parameterized constructor
    public LoginResponse(String token, Long userId, String name, String role) {
        this.token = token;
        this.userId = userId;
        this.name = name;
        this.role = role;
    }

    public LoginResponse() {
		super();
		// TODO Auto-generated constructor stub
	}

	// Getters and setters
    public String getToken() {
        return token;
    }

    public void setToken(String token) {
        this.token = token;
    }

    public Long getUserId() {
        return userId;
    }

    public void setUserId(Long userId) {
        this.userId = userId;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getRole() {
        return role;
    }

    public void setRole(String role) {
        this.role = role;
    }

    // Manual Builder Pattern
    public static class Builder {
        private String token;
        private Long userId;
        private String name;
        private String role;

        public Builder token(String token) {
            this.token = token;
            return this;
        }

        public Builder userId(Long userId) {
            this.userId = userId;
            return this;
        }

        public Builder name(String name) {
            this.name = name;
            return this;
        }

        public Builder role(String role) {
            this.role = role;
            return this;
        }

        public LoginResponse build() {
            return new LoginResponse(token, userId, name, role);
        }
    }

    // Static builder method
    public static Builder builder() {
        return new Builder();
    }
}
