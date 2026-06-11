package com.edumorph.config;

import com.edumorph.model.Course;
import com.edumorph.model.Role;
import com.edumorph.model.User;
import com.edumorph.repository.CourseRepository;
import com.edumorph.repository.RoleRepository;
import com.edumorph.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Component
@RequiredArgsConstructor
public class DataLoader implements CommandLineRunner {

        private final RoleRepository roleRepository;
        private final UserRepository userRepository;
        private final CourseRepository courseRepository;
        private final PasswordEncoder passwordEncoder;

        @Override
        @Transactional
        public void run(String... args) {
                seedRolesAndUsers();
                seedCourses();
        }

        private void seedRolesAndUsers() {
                if (roleRepository.count() > 0)
                        return;
                Role student = roleRepository.save(Role.builder().name("STUDENT").build());
                Role admin = roleRepository.save(Role.builder().name("ADMIN").build());
                Role instructor = roleRepository.save(Role.builder().name("INSTRUCTOR").build());
                String hash = passwordEncoder.encode("password");
                if (!userRepository.existsByEmail("student@edumorph.ai"))
                        userRepository.save(User.builder().email("student@edumorph.ai").passwordHash(hash)
                                        .fullName("Demo Student")
                                        .role(student).isActive(true).build());
                if (!userRepository.existsByEmail("admin@edumorph.ai"))
                        userRepository.save(User.builder().email("admin@edumorph.ai").passwordHash(hash)
                                        .fullName("System Admin")
                                        .role(admin).isActive(true).build());
                if (!userRepository.existsByEmail("instructor@edumorph.ai"))
                        userRepository.save(User.builder().email("instructor@edumorph.ai").passwordHash(hash)
                                        .fullName("Demo Instructor")
                                        .role(instructor).isActive(true).build());
        }

        private void seedCourses() {
                List<Course> mockCourses = List.of(
                                // CSE
                                Course.builder().courseId("java-pro").courseTitle("Java Programming Masterclass")
                                                .subject("CSE").level("Professional").contentDuration("40h")
                                                .numSubscribers(12500).build(),
                                Course.builder().courseId("python-bootcamp").courseTitle("Python for Data Science")
                                                .subject("CSE").level("Beginner to Pro").contentDuration("35h")
                                                .numSubscribers(15200).build(),
                                Course.builder().courseId("web-dev-full").courseTitle("Full Stack Web Development")
                                                .subject("CSE").level("Intermediate").contentDuration("50h")
                                                .numSubscribers(18300).build(),
                                Course.builder().courseId("dsa-algo").courseTitle("Data Structures & Algorithms")
                                                .subject("CSE").level("Advanced").contentDuration("60h")
                                                .numSubscribers(9800).build(),
                                Course.builder().courseId("os-internals").courseTitle("Operating Systems Internals")
                                                .subject("CSE").level("Intermediate").contentDuration("25h")
                                                .numSubscribers(7200).build(),
                                Course.builder().courseId("dbms-sql").courseTitle("Database Management Systems & SQL")
                                                .subject("CSE").level("Beginner").contentDuration("30h")
                                                .numSubscribers(11400).build(),
                                Course.builder().courseId("cn-security").courseTitle("Computer Networks & Security")
                                                .subject("CSE").level("Advanced").contentDuration("40h")
                                                .numSubscribers(8900).build(),

                                // ECE
                                Course.builder().courseId("vlsi-design").courseTitle("VLSI Design & Circuit Simulation")
                                                .subject("ECE").level("Advanced").contentDuration("45h")
                                                .numSubscribers(5400).build(),
                                Course.builder().courseId("embedded-sys")
                                                .courseTitle("Embedded Systems with ARM Cortex").subject("ECE")
                                                .level("Intermediate").contentDuration("30h").numSubscribers(6200)
                                                .build(),
                                Course.builder().courseId("analog-electronics")
                                                .courseTitle("Analog Electronics Fundamentals").subject("ECE")
                                                .level("Beginner").contentDuration("20h").numSubscribers(4800).build(),
                                Course.builder().courseId("dsp-processing").courseTitle("Digital Signal Processing")
                                                .subject("ECE").level("Advanced").contentDuration("35h")
                                                .numSubscribers(5100).build(),
                                Course.builder().courseId("wireless-comm").courseTitle("Wireless Communications & 5G")
                                                .subject("ECE").level("Professional").contentDuration("25h")
                                                .numSubscribers(7300).build(),
                                Course.builder().courseId("micro-controllers")
                                                .courseTitle("Microcontrollers & Applications").subject("ECE")
                                                .level("Intermediate").contentDuration("28h").numSubscribers(5900)
                                                .build(),
                                Course.builder().courseId("antenna-theory")
                                                .courseTitle("Antenna Theory & Wave Propagation").subject("ECE")
                                                .level("Advanced").contentDuration("32h").numSubscribers(4200).build(),

                                // EEE
                                Course.builder().courseId("power-systems")
                                                .courseTitle("Electrical Power Systems Analysis").subject("EEE")
                                                .level("Professional").contentDuration("40h").numSubscribers(6800)
                                                .build(),
                                Course.builder().courseId("control-systems").courseTitle("Control Systems Engineering")
                                                .subject("EEE").level("Advanced").contentDuration("35h")
                                                .numSubscribers(5600).build(),
                                Course.builder().courseId("circuit-theory").courseTitle("Network Analysis & Synthesis")
                                                .subject("EEE").level("Beginner").contentDuration("25h")
                                                .numSubscribers(4900).build(),
                                Course.builder().courseId("electric-drives").courseTitle("Electric Drives & Traction")
                                                .subject("EEE").level("Intermediate").contentDuration("30h")
                                                .numSubscribers(3800).build(),
                                Course.builder().courseId("renewable-energy").courseTitle("Renewable Energy Systems")
                                                .subject("EEE").level("Professional").contentDuration("20h")
                                                .numSubscribers(8200).build(),
                                Course.builder().courseId("power-electronics")
                                                .courseTitle("Power Electronics Converters").subject("EEE")
                                                .level("Advanced").contentDuration("38h").numSubscribers(5300).build(),
                                Course.builder().courseId("smart-grids").courseTitle("Smart Grids & Microgrids")
                                                .subject("EEE").level("Intermediate").contentDuration("22h")
                                                .numSubscribers(6100).build(),

                                // Civil
                                Course.builder().courseId("struct-eng").courseTitle("Structural Engineering & Analysis")
                                                .subject("Civil").level("Professional").contentDuration("50h")
                                                .numSubscribers(7400).build(),
                                Course.builder().courseId("autocad-civil").courseTitle("AutoCAD for Civil Engineers")
                                                .subject("Civil").level("Intermediate").contentDuration("20h")
                                                .numSubscribers(9200).build(),
                                Course.builder().courseId("fluid-mech").courseTitle("Fluid Mechanics & Hydraulics")
                                                .subject("Civil").level("Beginner").contentDuration("30h")
                                                .numSubscribers(5800).build(),
                                Course.builder().courseId("construction-mgmt")
                                                .courseTitle("Construction Project Management").subject("Civil")
                                                .level("Professional").contentDuration("40h").numSubscribers(6700)
                                                .build(),
                                Course.builder().courseId("geotech-eng").courseTitle("Geotechnical Engineering")
                                                .subject("Civil").level("Advanced").contentDuration("35h")
                                                .numSubscribers(4600).build(),
                                Course.builder().courseId("transpo-eng").courseTitle("Transportation Engineering")
                                                .subject("Civil").level("Intermediate").contentDuration("28h")
                                                .numSubscribers(5200).build(),
                                Course.builder().courseId("env-eng").courseTitle("Environmental Engineering")
                                                .subject("Civil").level("Beginner").contentDuration("25h")
                                                .numSubscribers(6300).build(),

                                // Mechanical
                                Course.builder().courseId("thermodynamics").courseTitle("Engineering Thermodynamics")
                                                .subject("Mechanical").level("Beginner").contentDuration("35h")
                                                .numSubscribers(7100).build(),
                                Course.builder().courseId("robotics-auto").courseTitle("Robotics & Automation")
                                                .subject("Mechanical").level("Advanced").contentDuration("40h")
                                                .numSubscribers(10500).build(),
                                Course.builder().courseId("catia-design").courseTitle("CATIA V5 Mechanical Design")
                                                .subject("Mechanical").level("Intermediate").contentDuration("25h")
                                                .numSubscribers(8300).build(),
                                Course.builder().courseId("fea-ansys").courseTitle("Finite Element Analysis (ANSYS)")
                                                .subject("Mechanical").level("Advanced").contentDuration("45h")
                                                .numSubscribers(6900).build(),
                                Course.builder().courseId("fluid-dynamics").courseTitle("Computational Fluid Dynamics")
                                                .subject("Mechanical").level("Professional").contentDuration("50h")
                                                .numSubscribers(7800).build(),
                                Course.builder().courseId("auto-eng").courseTitle("Automobile Engineering Fundamentals")
                                                .subject("Mechanical").level("Intermediate").contentDuration("30h")
                                                .numSubscribers(9600).build(),
                                Course.builder().courseId("material-science")
                                                .courseTitle("Material Science & Metallurgy").subject("Mechanical")
                                                .level("Beginner").contentDuration("28h").numSubscribers(6400).build(),

                                // AIML
                                Course.builder().courseId("deep-learning").courseTitle("Deep Learning with TensorFlow")
                                                .subject("AIML").level("Advanced").contentDuration("45h")
                                                .numSubscribers(14200).build(),
                                Course.builder().courseId("nlp-mastery")
                                                .courseTitle("Natural Language Processing (NLP)").subject("AIML")
                                                .level("Professional").contentDuration("30h").numSubscribers(11800)
                                                .build(),
                                Course.builder().courseId("cv-basics").courseTitle("Computer Vision Fundamentals")
                                                .subject("AIML").level("Intermediate").contentDuration("25h")
                                                .numSubscribers(10300).build(),
                                Course.builder().courseId("gen-ai").courseTitle("Generative AI & LLMs").subject("AIML")
                                                .level("Professional").contentDuration("20h").numSubscribers(16700)
                                                .build(),
                                Course.builder().courseId("rl-agents").courseTitle("Reinforcement Learning Agents")
                                                .subject("AIML").level("Advanced").contentDuration("40h")
                                                .numSubscribers(8900).build(),
                                Course.builder().courseId("data-mining").courseTitle("Data Mining & Warehousing")
                                                .subject("AIML").level("Intermediate").contentDuration("35h")
                                                .numSubscribers(9700).build(),
                                Course.builder().courseId("ai-ethics").courseTitle("Ethics in AI & Data Privacy")
                                                .subject("AIML").level("Beginner").contentDuration("10h")
                                                .numSubscribers(12100).build(),

                                // Management
                                Course.builder().courseId("digital-marketing")
                                                .courseTitle("Digital Marketing Strategy via AI").subject("Management")
                                                .level("Professional").contentDuration("20h").numSubscribers(13400)
                                                .build(),
                                Course.builder().courseId("bda-sales").courseTitle("Business Development & Sales")
                                                .subject("Management").level("Beginner").contentDuration("15h")
                                                .numSubscribers(10800).build(),
                                Course.builder().courseId("seo-mastery").courseTitle("SEO & Content Marketing")
                                                .subject("Management").level("Intermediate").contentDuration("12h")
                                                .numSubscribers(11900).build(),
                                Course.builder().courseId("brand-mgmt").courseTitle("Brand Management & Communication")
                                                .subject("Management").level("Intermediate").contentDuration("18h")
                                                .numSubscribers(9200).build(),
                                Course.builder().courseId("consumer-behavior")
                                                .courseTitle("Consumer Behavior Analytics").subject("Management")
                                                .level("Advanced").contentDuration("22h").numSubscribers(8700).build(),
                                Course.builder().courseId("entrepreneurship").courseTitle("Entrepreneurship 101")
                                                .subject("Management").level("Beginner").contentDuration("25h")
                                                .numSubscribers(15600).build(),
                                Course.builder().courseId("strategic-mgmt")
                                                .courseTitle("Strategic Management & Leadership").subject("Management")
                                                .level("Professional").contentDuration("30h").numSubscribers(12300)
                                                .build());

                for (Course mc : mockCourses) {
                        if (!courseRepository.existsByCourseId(mc.getCourseId())) {
                                courseRepository.save(mc);
                        }
                }
        }
}
