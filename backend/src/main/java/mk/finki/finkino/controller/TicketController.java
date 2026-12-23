package mk.finki.finkino.controller;

import mk.finki.finkino.dto.PayRequest;
import mk.finki.finkino.dto.PayTicketsRequest;
import mk.finki.finkino.dto.ReserveTicketRequest;
import mk.finki.finkino.dto.ReserveTicketsRequest;
import mk.finki.finkino.model.Payment;
import mk.finki.finkino.model.Ticket;
import mk.finki.finkino.service.TicketService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping(path="/api/tickets")
public class TicketController {

    private final TicketService ticketService;

    public TicketController(TicketService ticketService) {
        this.ticketService = ticketService;
    }
    @PostMapping
    public Ticket reserve(@RequestBody ReserveTicketRequest req){
        return ticketService.reserve(req);
    }
    @PostMapping("/{id}/pay")
    public Ticket pay(@PathVariable Long id, @RequestBody PayRequest
                      req){
        return ticketService.pay(id,req.method());
    }
    @PostMapping("/{id}/cancel")
    public Ticket cancel(@PathVariable Long id){
        return ticketService.cancel(id);
    }

    @PostMapping("/many")
    public List<Ticket> reserveMany(@RequestBody ReserveTicketsRequest req) {
        return ticketService.reserveMany(req);
    }

    @PostMapping("/pay")
    public List<Ticket> payMany(@RequestBody PayTicketsRequest req) {
        return ticketService.payMany(req);
    }
    @GetMapping
    public List<Ticket> myTickets(@RequestParam Long visitorId) {
        return ticketService.upcomingForVisitor(visitorId);
    }
}
