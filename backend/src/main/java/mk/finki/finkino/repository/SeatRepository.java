package mk.finki.finkino.repository;

import mk.finki.finkino.model.Seat;
import mk.finki.finkino.model.SeatId;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.util.List;

public interface SeatRepository extends JpaRepository<Seat, SeatId> {

    List<Seat> findByIdHallId(Long hallId);

    @Query(value = """
            SELECT s.*
            FROM seats s
            JOIN tickets t ON t.hall_id = s.hall_id
                          AND t."row"   = s."row"
                          AND t.number  = s.number
            WHERE t.projection_id = :projectionId
              AND t.status <> 'cancelled'
            """, nativeQuery = true)
    List<Seat> findTakenSeats(@Param("projectionId") Long projectionId);
}