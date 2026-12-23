package mk.finki.finkino.controller;

import mk.finki.finkino.dto.SeatDto;                 // NEW
import mk.finki.finkino.model.Projection;
import mk.finki.finkino.service.ProjectionService;
import mk.finki.finkino.service.SeatService;         // NEW
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
public class ProjectionController {

    private final ProjectionService projectionService;
    private final SeatService seatService;           // NEW

    public ProjectionController(ProjectionService projectionService,
                                SeatService seatService) {          // NEW parameter
        this.projectionService = projectionService;
        this.seatService = seatService;                             // NEW
    }
    @GetMapping("/api/projections")
    public List<Projection> getAll() {
        return projectionService.findAll();
    }
    @GetMapping("/api/movies/{movieId}/projections")
    public List<Projection> getByMovie(@PathVariable Long movieId) {
        return projectionService.findByMovie(movieId);
    }

    @GetMapping("/api/projections/{projectionId}/seats")            // NEW method
    public List<SeatDto> getSeats(@PathVariable Long projectionId) {
        return seatService.getSeatsForProjection(projectionId);
    }
}