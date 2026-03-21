package demo.urlshortner.Controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import demo.urlshortner.Service.UrlService;

@RestController
@RequestMapping("/")
@CrossOrigin(origins = "*")
public class UrlController {

    private final UrlService service;

    public UrlController(UrlService service) {
        this.service = service;
    }

    @PostMapping("/shorten")
    public String shorten(@RequestBody String url) {
        String code = service.shortenUrl(url);
        return "http://localhost:8080/" + code;
    }

    @GetMapping("/{code}")
    public ResponseEntity<Void> redirect(@PathVariable String code) {
        String originalUrl = service.getOriginalUrl(code);

        return ResponseEntity
                .status(302)
                .header("Location", originalUrl)
                .build();
    }
}