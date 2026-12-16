package mk.finki.finkino.service;

import org.springframework.transaction.annotation.Transactional;
import mk.finki.finkino.dto.PayRequest;
import mk.finki.finkino.dto.ReserveTicketRequest;
import mk.finki.finkino.model.*;
import mk.finki.finkino.repository.PaymentRepository;
import mk.finki.finkino.repository.ProjectionRepository;
import mk.finki.finkino.repository.SeatRepository;
import mk.finki.finkino.repository.TicketRepository;
import org.springframework.cglib.core.Local;
import org.springframework.http.HttpStatus;
import org.springframework.http.HttpStatusCode;
import org.springframework.stereotype.Repository;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.time.LocalDate;
import java.time.LocalDateTime;


@Service
public class TicketService {

    private final TicketRepository ticketRepository;
    private final ProjectionRepository projectionRepository;
    private final SeatRepository seatRepository;
    private final PaymentRepository paymentRepository;
    private static final int CANCEL_DEADLINE_HOURS = 2;

    public TicketService(TicketRepository ticketRepository,
                         ProjectionRepository projectionRepository,
                         SeatRepository seatRepository,
                         PaymentRepository paymentRepository) {
        this.ticketRepository = ticketRepository;
        this.projectionRepository= projectionRepository;
        this.seatRepository = seatRepository;
        this.paymentRepository=paymentRepository;
    }
    @Transactional
    public Ticket reserve(ReserveTicketRequest req){
        Projection p=projectionRepository.findById(req.projectionId())
                .orElseThrow(()->new ResponseStatusException(
                        HttpStatus.NOT_FOUND,"Projection not found"
                ));
        Seat seat= seatRepository.findById(new SeatId(p.getHallId(),req.row(),req.number()))
                .orElseThrow(()->new ResponseStatusException(
                        HttpStatus.NOT_FOUND,"Seat not found"
                ));

        boolean taken=ticketRepository.existsByProjectionIdAndHallIdAndRowAndNumberAndStatusNot(
                p.getId(),p.getHallId(),req.row(),req.number(),"cancelled");
        if (taken){
            throw new ResponseStatusException(HttpStatus.CONFLICT,"Seat already taken");

        }
        Ticket t=new Ticket();
        t.setId(ticketRepository.nextId());
        t.setProjection(p);
        t.setHallId(p.getHallId());
        t.setRow(req.row());
        t.setNumber(req.number());
        t.setVisitorId(req.visitorId());
        t.setPrice(p.getBasePrice()+p.getProjectionType().getExtraCharge()
                + seat.getSeatType().getExtraCharge());
        t.setStatus("reserved");
        t.setReservDate(LocalDateTime.now());
        return ticketRepository.save(t);
    }

    @Transactional
    public Ticket pay(Long ticketId,String method){
        Ticket t=ticketRepository.findById(ticketId)
                .orElseThrow(()->new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Ticket not found"));

        if(!t.getStatus().equals("reserved")){
            throw new ResponseStatusException(HttpStatus.CONFLICT,
                    "Ticket is " + t.getStatus() + ", cannot be paid");
        }
        if (!method.equals("card")&&!method.equals("cash")){
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST,
                    "Method must be card or cash");
        }
        Payment payment=new Payment();
        payment.setId(paymentRepository.nextId());
        payment.setAmount(t.getPrice());
        payment.setDate(LocalDateTime.now());
        payment.setMethod(method);
        payment.setStatus("completed");
        paymentRepository.save(payment);

        t.setStatus("paid");
        t.setPayDate(LocalDateTime.now());
        t.setPaymentId(payment.getId());
        return ticketRepository.save(t);
    }

    @Transactional
    public Ticket cancel(Long ticketId){
        Ticket t=ticketRepository.findById(ticketId)
                .orElseThrow(()->new ResponseStatusException(
                        HttpStatus.NOT_FOUND,"Ticket not found"
                ));

        if (t.getStatus().equals("cancelled")){
            throw new ResponseStatusException(HttpStatus.CONFLICT,
                    "Ticket is already cancelled");
        }
        LocalDateTime start=LocalDateTime.of(t.getProjection().getDate(),t.getProjection().getStartTime());
        if (LocalDateTime.now().isAfter(start.minusHours(CANCEL_DEADLINE_HOURS))){
            throw new ResponseStatusException(HttpStatus.CONFLICT,String.format("Too late to cancel (deadline is %dh before start)",CANCEL_DEADLINE_HOURS));
        }
        t.setStatus("cancelled");
        t.setCancelDate(LocalDateTime.now());

        if (t.getPaymentId()!=null){
            Payment payment=paymentRepository.findById(t.getPaymentId())
                    .orElseThrow(()->new ResponseStatusException(HttpStatus.NOT_FOUND,
                            "Payment not found"));
            payment.setStatus("refunded");
            payment.setRefundAmount(payment.getAmount());
            payment.setRefundDate(LocalDateTime.now());
            paymentRepository.save(payment);
        }
        return ticketRepository.save(t);
    }

}
