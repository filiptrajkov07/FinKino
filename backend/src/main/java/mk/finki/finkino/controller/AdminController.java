package mk.finki.finkino.controller;

import jakarta.validation.Valid;
import mk.finki.finkino.dto.CreateMovieRequest;
import mk.finki.finkino.dto.CreateProjectionRequest;
import mk.finki.finkino.model.Movie;
import mk.finki.finkino.model.Projection;
import mk.finki.finkino.service.MovieService;
import mk.finki.finkino.service.ProjectionService;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("api/admin")
public class AdminController {

    private final MovieService movieService;
    private final ProjectionService projectionService;

    public AdminController(MovieService movieService,
                           ProjectionService projectionService) {
        this.movieService = movieService;
        this.projectionService = projectionService;
    }

    @PostMapping("/movies")
    public Movie createMovie(@Valid @RequestBody CreateMovieRequest req){
        return movieService.createMovie(req);
    }

    @PostMapping("/projections")
    public Projection createProjection(@Valid @RequestBody CreateProjectionRequest req){
        return projectionService.create(req);
    }
}
