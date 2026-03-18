package L.demo.Controller;

import L.demo.model.Movie;
import L.demo.Service.MovieService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/movies")
@CrossOrigin(origins = "http://localhost:5173")
@RequiredArgsConstructor
public class MovieController {

    private final MovieService movieService;

    @GetMapping
    public List<Movie> searchMovies(@RequestParam String name) {
        return movieService.searchMovies(name);
    }
}
