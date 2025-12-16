package com.machine_test.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.machine_test.entity.UserEntity;

import java.util.Optional;

public interface UserRepository extends JpaRepository<UserEntity, Long> {
    Optional<UserEntity> findByEmail(String email);
}
