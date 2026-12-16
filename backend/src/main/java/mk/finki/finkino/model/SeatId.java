package mk.finki.finkino.model;

import jakarta.persistence.Column;
import jakarta.persistence.Embeddable;


import java.io.Serializable;
import java.util.Objects;

//hall_id*(CinemaHalls), row, number,
@Embeddable
public class SeatId implements Serializable {

    @Column(name = "hall_id")
    private Long hallId;

    @Column(name="\"row\"")
    private Integer row;

    private Integer number;


    public SeatId() {
    }

    public SeatId(Long hallId, Integer row, Integer number) {
        this.hallId = hallId;
        this.row = row;
        this.number = number;
    }

    public Long getHallId() {
        return hallId;
    }

    public Integer getRow() {
        return row;
    }

    public Integer getNumber() {
        return number;
    }

    @Override
    public boolean equals(Object o) {
        if (o == null || getClass() != o.getClass()) return false;
        SeatId seatId = (SeatId) o;
        return Objects.equals(hallId, seatId.hallId) && Objects.equals(row, seatId.row) && Objects.equals(number, seatId.number);
    }

    @Override
    public int hashCode() {
        return Objects.hash(hallId, row, number);
    }
}
