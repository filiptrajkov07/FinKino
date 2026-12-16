package mk.finki.finkino.model;


import jakarta.persistence.*;

import java.time.LocalDateTime;


@Entity
@Table(name="tickets")
public class Ticket {
//Tickets (ticket_id, price, status, reserv_date, pay_date,
// cancel_date, visitor_id*(Visitors), employee_id*(Employees),
// projection_id*(Projections), (hall_id, row, number)*(Seats),
// payment_id*(Payments))

    @Id
    @Column(name="ticket_id")
    private Long id;

    private Integer price;

    private String status;

    @Column(name="reserv_date")
    private LocalDateTime reservDate;

    @Column(name = "pay_date")
    private LocalDateTime payDate;

    @Column(name = "cancel_date")
    private LocalDateTime cancelDate;

    @Column(name = "visitor_id")
    private Long visitorId;

    @ManyToOne
    @JoinColumn(name="projection_id")
    private Projection projection;

    @Column(name="hall_id")
    private Long hallId;

    @Column(name = "\"row\"")
    private Integer row;
    private Integer number;

    @Column(name = "payment_id")
    private Long paymentId;

    public Ticket() {
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Integer getPrice() {
        return price;
    }

    public void setPrice(Integer price) {
        this.price = price;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public LocalDateTime getReservDate() {
        return reservDate;
    }

    public void setReservDate(LocalDateTime reservDate) {
        this.reservDate = reservDate;
    }

    public LocalDateTime getPayDate() {
        return payDate;
    }

    public void setPayDate(LocalDateTime payDate) {
        this.payDate = payDate;
    }

    public LocalDateTime getCancelDate() {
        return cancelDate;
    }

    public void setCancelDate(LocalDateTime cancelDate) {
        this.cancelDate = cancelDate;
    }

    public Long getVisitorId() {
        return visitorId;
    }

    public void setVisitorId(Long visitorId) {
        this.visitorId = visitorId;
    }

    public Projection getProjection() {
        return projection;
    }

    public void setProjection(Projection projection) {
        this.projection = projection;
    }

    public Long getHallId() {
        return hallId;
    }

    public void setHallId(Long hallId) {
        this.hallId = hallId;
    }

    public Integer getRow() {
        return row;
    }

    public void setRow(Integer row) {
        this.row = row;
    }

    public Integer getNumber() {
        return number;
    }

    public void setNumber(Integer number) {
        this.number = number;
    }

    public Long getPaymentId() {
        return paymentId;
    }

    public void setPaymentId(Long paymentId) {
        this.paymentId = paymentId;
    }
}
