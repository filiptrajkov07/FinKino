package mk.finki.finkino.repository;

import mk.finki.finkino.model.Projection;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.Repository;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;

public interface ProjectionRepository extends JpaRepository<Projection,Long> {

    List<Projection> findByMovieId(Long movieId);
    List<Projection> findAllByOrderByDateAscStartTimeAsc();
    @Query(value="SELECT COALESCE(MAX(projection_id),0) + 1 FROM projections",
    nativeQuery = true)
    Long nextId();

    boolean existsByHallIdAndDateAndStartTime(Long hallId, LocalDate date, LocalTime startTime);
}
