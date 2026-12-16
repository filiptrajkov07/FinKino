package mk.finki.finkino.service;

import mk.finki.finkino.dto.SeatDto;
import mk.finki.finkino.model.*;
import mk.finki.finkino.repository.ProjectionRepository;
import mk.finki.finkino.repository.SeatRepository;
import org.springframework.stereotype.Service;
import java.util.*;

@Service
public class SeatService {

    private final SeatRepository seatRepository;
    private final ProjectionRepository projectionRepository;

    public SeatService(SeatRepository seatRepository, ProjectionRepository projectionRepository) {
        this.seatRepository = seatRepository;
        this.projectionRepository = projectionRepository;
    }

    public List<SeatDto> getSeatsForProjection(Long projectionId) {
        Projection p = projectionRepository.findById(projectionId)
                .orElseThrow(() -> new RuntimeException("Projection not found"));

        List<Seat> allSeats = seatRepository.findByIdHallId(p.getHallId());
        Set<SeatId> taken = new HashSet<>();
        for (Seat s : seatRepository.findTakenSeats(projectionId)) {
            taken.add(s.getId());
        }

        List<SeatDto> result = new ArrayList<>();
        for (Seat s : allSeats) {
            int price = p.getBasePrice()
                    + p.getProjectionType().getExtraCharge()
                    + s.getSeatType().getExtraCharge();
            result.add(new SeatDto(
                    s.getId().getRow(),
                    s.getId().getNumber(),
                    s.getSeatType().getName(),
                    price,
                    taken.contains(s.getId())));   // ← this is why SeatId needs equals/hashCode!
        }
        return result;
    }
}