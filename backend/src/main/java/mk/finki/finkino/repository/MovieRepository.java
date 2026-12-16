package mk.finki.finkino.repository;

import mk.finki.finkino.model.Movie;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
@Repository
public interface MovieRepository extends JpaRepository<Movie,Long> {

    @Query(value = "SELECT COALESCE(MAX(movie_id), 0) + 1 FROM movies", nativeQuery = true)
    Long nextId();

}
