package mk.finki.finkino.dto;

public record ReserveTicketRequest(
        Long visitorId, Long projectionId, Integer row,
        Integer number) { }