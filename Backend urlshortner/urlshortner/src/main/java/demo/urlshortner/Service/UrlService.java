package demo.urlshortner.Service;



import java.util.UUID;

import org.springframework.stereotype.Service;

import demo.urlshortner.Entity.UrlMapping;
import demo.urlshortner.Repository.UrlRepository;


@Service
public class UrlService {

    private final UrlRepository repository;

    public UrlService(UrlRepository repository) {
        this.repository = repository;
    }

    public String shortenUrl(String originalUrl) {
        String shortCode = generateCode();

        UrlMapping mapping = new UrlMapping();
        mapping.setOriginalUrl(originalUrl);
        mapping.setShortCode(shortCode);

        repository.save(mapping);

        return shortCode;
    }

    public String getOriginalUrl(String code) {
        return repository.findByShortCode(code)
                .map(UrlMapping::getOriginalUrl)
                .orElseThrow();
    }

    private String generateCode() {
        return UUID.randomUUID().toString().substring(0, 6);
    }
}