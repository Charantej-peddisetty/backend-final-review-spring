package com.sloms;

import com.sloms.model.User;
import com.sloms.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class DataInitializer {

    @Bean
    CommandLineRunner initDatabase(UserRepository userRepository) {
        return args -> {
            if (userRepository.findByEmail("tej3066@gmail.com").isEmpty()) {
                userRepository.save(new User("admin-1", "Charan Tej", "tej3066@gmail.com", "Charantej07@#", "admin"));
                System.out.println("Default admin created.");
            }
        };
    }
}
