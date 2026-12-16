package mk.finki.finkino.model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name="projectiontypes")
public class ProjectionType {

    @Id
    @Column(name="type_projection_id")
    private Long id;

    private String name;

    @Column(name="extra_charge")
    private Integer extraCharge;

    public Long getId() {
        return id;
    }

    public String getName() {
        return name;
    }

    public Integer getExtraCharge() {
        return extraCharge;
    }
}
