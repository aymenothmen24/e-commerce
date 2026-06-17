package com.ecommerce.config;

import com.ecommerce.entity.*;
import com.ecommerce.enums.RoleName;
import com.ecommerce.repository.*;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.util.Set;

@Component
@RequiredArgsConstructor
@Slf4j
public class DataInitializer implements CommandLineRunner {

    private final UserRepository userRepository;
    private final RoleRepository roleRepository;
    private final CategoryRepository categoryRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) {
        // Créer les rôles
        Role adminRole = createRoleIfNotExists(RoleName.ROLE_ADMIN);

        // Créer admin par défaut
        if (!userRepository.existsByEmail("admin@gmail.com")) {
            User admin = new User();
            admin.setFirstName("Admin");
            admin.setLastName("Admin");
            admin.setEmail("admin@gmail.com");
            admin.setPassword(passwordEncoder.encode("Admin@123"));
            admin.setRoles(Set.of(adminRole));
            userRepository.save(admin);
        }

        // Créer catégories de base
        if (categoryRepository.count() == 0) {
            createCategory("Électronique",     "electronique",     null);
            createCategory("Vêtements",        "vetements",        null);
            createCategory("Maison & Cuisine", "maison-cuisine",   null);
            createCategory("Sports",           "sports",           null);
            createCategory("Beauté",           "beaute",           null);
            createCategory("Livres",           "livres",           null);
            log.info("✅ Catégories de base créées");
        }

        log.info("🚀 Application E-Commerce démarrée avec succès !");
        log.info("📖 API disponible sur : http://localhost:8080/api");
    }

    private Role createRoleIfNotExists(RoleName name) {
        return roleRepository.findByName(name)
            .orElseGet(() -> {
                Role role = new Role();
                role.setName(name);
                return roleRepository.save(role);
            });
    }

    private void createCategory(String name, String slug, Category parent) {
        Category cat = new Category();
        cat.setName(name);
        cat.setSlug(slug);
        cat.setParent(parent);
        cat.setActive(true);
        categoryRepository.save(cat);
    }
}
