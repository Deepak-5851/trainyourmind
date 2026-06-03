package com.trainyourmind;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.autoconfigure.domain.EntityScan;
import org.springframework.data.jpa.repository.config.EnableJpaRepositories;

@SpringBootApplication
@EnableJpaRepositories(basePackages = "com.trainyourmind.repository")
@EntityScan(basePackages = "com.trainyourmind.model")
public class TrainyourmindApplication {

	public static void main(String[] args) {
		SpringApplication.run(TrainyourmindApplication.class, args);
	}
}