package mk.finki.finkino.service;

import mk.finki.finkino.model.*;
import mk.finki.finkino.repository.*;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class LookupService {
    private final GenreRepository genreRepository;
    private final CinemaHallRepository cinemaHallRepository;
    private final ProjectionTypeRepository projectionTypeRepository;

    public LookupService(GenreRepository genreRepository,
                         CinemaHallRepository cinemaHallRepository,
                         ProjectionTypeRepository projectionTypeRepository) {
        this.genreRepository = genreRepository;
        this.cinemaHallRepository = cinemaHallRepository;
        this.projectionTypeRepository = projectionTypeRepository;
    }

    public List<Genre> genres() { return genreRepository.findAll(); }
    public List<CinemaHall> halls() { return cinemaHallRepository.findAll(); }
    public List<ProjectionType> projectionTypes() { return projectionTypeRepository.findAll(); }
}