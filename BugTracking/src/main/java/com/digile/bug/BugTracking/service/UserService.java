package com.digile.bug.BugTracking.service;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.digile.bug.BugTracking.dto.UserDTO;
import com.digile.bug.BugTracking.entity.User;
import com.digile.bug.BugTracking.repository.UserRepository;
import com.digile.bug.BugTracking.utils.MapperUtils;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class UserService {

	@Autowired
    private  UserRepository userRepository;

    // Get all users
    public List<UserDTO> getAllUsers() {
        return userRepository.findAll()
                .stream()
                .map(MapperUtils::toUserDTO)
                .collect(Collectors.toList());
    }

    // Get user by id
    public UserDTO getUserById(Long id) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found"));
        return MapperUtils.toUserDTO(user);
    }

    // Create user
    public User createUser(User user) {
        return userRepository.save(user);
    }

    // Update user
//    public User updateUser(User user) {
//        return userRepository.save(user);
//    }
    
    public User updateUser(User user) {
        if (user.getId() == null) {
            throw new IllegalArgumentException("User ID cannot be null for update");
        }

        User existingUser = userRepository.findById(user.getId())
                .orElseThrow(() -> new RuntimeException("User not found"));

        // Only update non-null fields. Do not set password to null/empty.
        if (user.getName() != null) {
            existingUser.setName(user.getName());
        }
        if (user.getEmail() != null) {
            existingUser.setEmail(user.getEmail());
        }
        if (user.getPassword() != null && !user.getPassword().trim().isEmpty()) {
            existingUser.setPassword(user.getPassword());
        }
        if (user.getRole() != null) {
            existingUser.setRole(user.getRole());
        }
		return userRepository.save(existingUser);

    }

    // Delete user
    public void deleteUser(Long id) {
        userRepository.deleteById(id);
    }
}
