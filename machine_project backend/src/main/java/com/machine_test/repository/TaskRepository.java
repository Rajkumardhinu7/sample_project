package com.machine_test.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.machine_test.entity.TaskEntity;

import java.util.List;

public interface TaskRepository extends JpaRepository<TaskEntity, Long> {
    List<TaskEntity> findByUserId(Long userId);
}
