-- EduMorph AI - Seed data: roles + login users (for install/demo)
-- Password for all seed users: password

SET NAMES utf8mb4;

INSERT INTO roles (id, name) VALUES (1, 'STUDENT'), (2, 'ADMIN'), (3, 'INSTRUCTOR') ON DUPLICATE KEY UPDATE name=VALUES(name);

-- Default password for all seed users: password
INSERT INTO users (id, email, password_hash, full_name, role_id, is_active) VALUES
(1, 'student@edumorph.ai', '$2a$10$nOUIs5kJ7naTuTFkBy1veuK0kSxUFXfuaOKdOKf9xYT0KKIGSJwFa', 'Demo Student', 1, TRUE),
(2, 'admin@edumorph.ai', '$2a$10$nOUIs5kJ7naTuTFkBy1veuK0kSxUFXfuaOKdOKf9xYT0KKIGSJwFa', 'System Admin', 2, TRUE),
(3, 'instructor@edumorph.ai', '$2a$10$nOUIs5kJ7naTuTFkBy1veuK0kSxUFXfuaOKdOKf9xYT0KKIGSJwFa', 'Demo Instructor', 3, TRUE)
ON DUPLICATE KEY UPDATE email=VALUES(email), password_hash=VALUES(password_hash), full_name=VALUES(full_name), role_id=VALUES(role_id);

-- Learning profiles for student
INSERT INTO learning_profiles (user_id, learning_style, goal, onboarding_done) VALUES
(1, 'visual', 'placements', TRUE)
ON DUPLICATE KEY UPDATE user_id=VALUES(user_id);

-- Placeholder model version (AI will update)
INSERT INTO model_versions (version_tag, accuracy, status) VALUES ('v0.1.0', 0.96, 'RUNNING') ON DUPLICATE KEY UPDATE version_tag=version_tag;
