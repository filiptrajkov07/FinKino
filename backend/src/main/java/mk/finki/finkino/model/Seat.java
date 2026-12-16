package mk.finki.finkino.model;

import jakarta.persistence.*;

@Entity
@Table(name="seats")
public class Seat {

    @EmbeddedId
    private SeatId id;

    @ManyToOne
    @JoinColumn(name="type_seat_id")
    private SeatType seatType;

    public SeatId getId() {
        return id;
    }

    public SeatType getSeatType() {
        return seatType;
    }
}
