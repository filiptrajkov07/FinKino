package mk.finki.finkino.service;


import org.springframework.transaction.annotation.Transactional;
import mk.finki.finkino.dto.CreateMovieRequest;
import mk.finki.finkino.model.Movie;
import mk.finki.finkino.repository.MovieRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class MovieService {

    private final MovieRepository movieRepository;

    public MovieService(MovieRepository movieRepository) {
        this.movieRepository = movieRepository;
    }
    public List<Movie> findAll(){
        return movieRepository.findAll();
    }
    @Transactional
    public Movie createMovie(CreateMovieRequest req){
        Movie m=new Movie();
        m.setId(movieRepository.nextId());
        m.setAgeRating(req.ageRating());
        m.setTitle(req.title());
        m.setDuration(req.duration());
        m.setDescription(req.description());
        m.setAdminId(req.adminId());
        return movieRepository.save(m);
    }
}
