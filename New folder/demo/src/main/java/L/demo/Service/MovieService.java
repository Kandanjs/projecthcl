package L.demo.Service;


import L.demo.model.Movie;
import L.demo.model.MovieResponse;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.List;

@Service
public class MovieService {

    @Value("${omdb.api.key}")
    private String apiKey;

    public List<Movie> searchMovies(String name) {

        String url = "http://www.omdbapi.com/?s=" + name + "&apikey=" + apiKey;

        RestTemplate restTemplate = new RestTemplate();

        MovieResponse response = restTemplate.getForObject(url, MovieResponse.class);

        return response.getSearch();
    }
}