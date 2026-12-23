package mk.finki.finkino.controller;

import mk.finki.finkino.model.*;
import mk.finki.finkino.service.LookupService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;
import java.util.List;

@RestController
public class LookupController {
    private final LookupService lookupService;

    public LookupController(LookupService lookupService) {
        this.lookupService = lookupService;
    }

    @GetMapping("/api/genres")
    public List<Genre> genres() { return lookupService.genres(); }

    @GetMapping("/api/halls")
    public List<CinemaHall> halls() { return lookupService.halls(); }

    @GetMapping("/api/projection-types")
    public List<ProjectionType> projectionTypes() { return lookupService.projectionTypes(); }
}