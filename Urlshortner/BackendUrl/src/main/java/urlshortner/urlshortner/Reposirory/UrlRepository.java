package urlshortner.urlshortner.Reposirory;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import demo.urlshortner.Entity.UrlMapping;

public interface UrlRepository extends JpaRepository<UrlMapping, Long> {
    Optional<UrlMapping> findByShortCode(String shortCode);
}