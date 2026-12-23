package mk.finki.finkino.service;

import org.springframework.transaction.annotation.Transactional;
import mk.finki.finkino.dto.CreateProjectionRequest;
import mk.finki.finkino.model.Movie;
import mk.finki.finkino.model.Projection;
import mk.finki.finkino.model.ProjectionType;
import mk.finki.finkino.repository.MovieRepository;
import mk.finki.finkino.repository.ProjectionRepository;
import mk.finki.finkino.repository.ProjectionTypeRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
public class ProjectionService {
    private final ProjectionRepository projectionRepository;
    private final MovieRepository movieRepository;
    private final ProjectionTypeRepository projectionTypeRepository;

    public ProjectionService(
            ProjectionRepository projectionRepository,
            MovieRepository movieRepository,
            ProjectionTypeRepository projectionTypeRepository) {
        this.projectionRepository = projectionRepository;
        this.movieRepository = movieRepository;
        this.projectionTypeRepository = projectionTypeRepository;
    }

    public List<Projection> findByMovie(Long movieId){
        return projectionRepository.findByMovieId(movieId);
    }
    public List<Projection> findAll() {
        return projectionRepository.findAllByOrderByDateAscStartTimeAsc();
    }
    @Transactional
    public Projection create(CreateProjectionRequest req){
        Movie movie=movieRepository.findById(req.movieId())
                .orElseThrow(()-> new ResponseStatusException(HttpStatus.NOT_FOUND,"Movie is not found"));
        ProjectionType pt=projectionTypeRepository.findById(req.projectionTypeId())
                .orElseThrow(()-> new ResponseStatusException(HttpStatus.NOT_FOUND,"Projection type is not found"));
        if (projectionRepository.existsByHallIdAndDateAndStartTime(req.hallId(),req.date(),req.startTime())){
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Hall is already booked at that time");
        }
        Projection p=new Projection();
        p.setId(projectionRepository.nextId());
        p.setStartTime(req.startTime());
        p.setProjectionType(pt);
        p.setMovie(movie);
        p.setHallId(req.hallId());
        p.setBasePrice(req.basePrice());
        p.setAdminId(req.adminId());
        p.setDate(req.date());
        return projectionRepository.save(p);

    }
}
