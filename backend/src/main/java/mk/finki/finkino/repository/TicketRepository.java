package mk.finki.finkino.repository;

import mk.finki.finkino.model.Ticket;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;

public interface TicketRepository extends JpaRepository<Ticket, Long> {

    boolean existsByProjectionIdAndHallIdAndRowAndNumberAndStatusNot(Long projectionId, Long hallId, Integer row, Integer number,
                                                                     String status);

    @Query(value = "SELECT COALESCE(MAX(ticket_id), 0) + 1 FROM tickets", nativeQuery = true)
    Long nextId();
    List<Ticket> findByVisitorIdOrderByIdDesc(Long visitorId);
}

