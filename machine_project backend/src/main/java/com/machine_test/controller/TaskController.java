package com.machine_test.controller;


import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.scheduling.config.Task;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import com.machine_test.entity.TaskEntity;
import com.machine_test.entity.UserEntity;
import com.machine_test.repository.TaskRepository;
import com.machine_test.repository.UserRepository;

import java.util.List;

@RestController
@RequestMapping("/api/tasks")
public class TaskController {

	 @Autowired
	    private TaskRepository taskRepo;

	    @Autowired
	    private UserRepository userRepo;

	    @GetMapping
	    public List<TaskEntity> getTasks(Authentication authentication) {
	        UserEntity user = userRepo.findByEmail(authentication.getName()).orElseThrow();
	        return taskRepo.findByUserId(user.getId());
	    }

	    @PostMapping
	    public TaskEntity createTask(
	            @RequestBody TaskEntity task,
	            Authentication authentication
	    ) {
	        UserEntity user = userRepo.findByEmail(authentication.getName()).orElseThrow();
	        task.setUser(user);  // ✅ now works
	        task.setStatus("Pending");
	        return taskRepo.save(task);
	    }


	    @PutMapping("/{id}")
	    public TaskEntity updateTask(
	            @PathVariable Long id,
	            @RequestBody TaskEntity updatedTask,
	            Authentication authentication
	    ) {
	        UserEntity user = userRepo
	                .findByEmail(authentication.getName())
	                .orElseThrow();

	        TaskEntity task = taskRepo.findById(id).orElseThrow();

	        if (!task.getUser().getId().equals(user.getId())) {
	            throw new RuntimeException("Unauthorized");
	        }

	        task.setTitle(updatedTask.getTitle());
	        task.setDescription(updatedTask.getDescription());
	        task.setStatus(updatedTask.getStatus());
	        task.setDueDate(updatedTask.getDueDate());

	        return taskRepo.save(task);
	    }


	    @DeleteMapping("/{id}")
	    public void deleteTask(@PathVariable Long id) {
	        taskRepo.deleteById(id);
	    }
}
