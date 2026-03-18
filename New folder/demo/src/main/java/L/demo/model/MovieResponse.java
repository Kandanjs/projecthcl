package L.demo.model;

import lombok.Data;
import java.util.List;

@Data
public class MovieResponse {
    private List<Movie> Search;
}