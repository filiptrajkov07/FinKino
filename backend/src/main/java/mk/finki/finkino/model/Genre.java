package mk.finki.finkino.model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "genres")
public class Genre {
    @Id
    @Column(name = "genre_id")
    private Long id;
    private String name;

    public Long getId() { return id; }
    public String getName() { return name; }
}