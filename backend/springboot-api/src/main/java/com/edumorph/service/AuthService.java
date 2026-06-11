package com.edumorph.service;

import com.edumorph.config.JwtConfig;
import com.edumorph.dto.LoginRequest;
import com.edumorph.dto.LoginResponse;
import com.edumorph.dto.RegisterRequest;
import com.edumorph.dto.UserEventDTO;
import com.edumorph.model.Role;
import com.edumorph.model.User;
import com.edumorph.repository.RoleRepository;
import com.edumorph.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserRepository userRepository;
    private final RoleRepository roleRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtConfig jwtConfig;
    private final com.edumorph.service.EventService eventService;

    public LoginResponse login(LoginRequest request) {
        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new RuntimeException("Invalid email or password"));
        if (!passwordEncoder.matches(request.getPassword(), user.getPasswordHash()))
            throw new RuntimeException("Invalid email or password");
        if (Boolean.FALSE.equals(user.getIsActive()))
            throw new RuntimeException("Account is disabled");
        try {
            eventService.logEvent(user.getId(), UserEventDTO.builder()
                    .eventType("LOGIN").entityType("USER").entityId(user.getId().toString()).build());
        } catch (Exception ignored) { }
        String token = jwtConfig.generateToken(user.getEmail(), user.getRole().getName(), user.getId());
        return LoginResponse.builder()
                .token(token)
                .email(user.getEmail())
                .fullName(user.getFullName())
                .role(user.getRole().getName())
                .userId(user.getId())
                .build();
    }

    @Transactional
    public LoginResponse register(RegisterRequest request) {
        if (userRepository.existsByEmail(request.getEmail()))
            throw new RuntimeException("Email already registered");
        Role role = roleRepository.findByName(request.getRole().toUpperCase())
                .orElseThrow(() -> new RuntimeException("Invalid role"));
        User user = User.builder()
                .email(request.getEmail())
                .passwordHash(passwordEncoder.encode(request.getPassword()))
                .fullName(request.getFullName())
                .role(role)
                .isActive(true)
                .build();
        user = userRepository.save(user);
        String token = jwtConfig.generateToken(user.getEmail(), user.getRole().getName(), user.getId());
        return LoginResponse.builder()
                .token(token)
                .email(user.getEmail())
                .fullName(user.getFullName())
                .role(user.getRole().getName())
                .userId(user.getId())
                .build();
    }
}
