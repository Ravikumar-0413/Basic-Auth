package com.log.reg.LogReg.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.log.reg.LogReg.model.UserEntity;

public interface UserRepository extends JpaRepository<UserEntity , Long>{
	 Optional<UserEntity> findByEmail(String email);
}
