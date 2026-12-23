package mk.finki.finkino.model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "cinemahalls")
public class CinemaHall {
    @Id
    @Column(name = "hall_id")
    private Long id;
    private Integer capacity;

    public Long getId() { return id; }
    public Integer getCapacity() { return capacity; }
}