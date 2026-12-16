package mk.finki.finkino.model;

import jakarta.persistence.*;

import java.time.LocalDate;
import java.time.LocalTime;


@Entity
@Table(name="projections")
public class Projection {

    @Id
    @Column(name="projection_id")
    private Long id;

    private LocalDate date;

    @Column(name="start_time")
    private LocalTime startTime;

    @Column(name="base_price")
    private int basePrice;

    @ManyToOne
    @JoinColumn(name="movie_id")
    private Movie movie;

    @Column(name="hall_id")
    private Long hallId;

    @ManyToOne
    @JoinColumn(name = "type_projection_id")
    private ProjectionType projectionType;

    @Column(name = "user_id")
    private Long adminId;

    public Long getId() {
        return id;
    }

    public LocalDate getDate() {
        return date;
    }

    public LocalTime getStartTime() {
        return startTime;
    }

    public int getBasePrice() {
        return basePrice;
    }

    public Movie getMovie() {
        return movie;
    }

    public Long getHallId() {
        return hallId;
    }

    public ProjectionType getProjectionType() {
        return projectionType;
    }

    public Long getAdminId() {
        return adminId;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public void setDate(LocalDate date) {
        this.date = date;
    }

    public void setStartTime(LocalTime startTime) {
        this.startTime = startTime;
    }

    public void setBasePrice(int basePrice) {
        this.basePrice = basePrice;
    }

    public void setMovie(Movie movie) {
        this.movie = movie;
    }

    public void setHallId(Long hallId) {
        this.hallId = hallId;
    }

    public void setProjectionType(ProjectionType projectionType) {
        this.projectionType = projectionType;
    }

    public void setAdminId(Long adminId) {
        this.adminId = adminId;
    }
}
