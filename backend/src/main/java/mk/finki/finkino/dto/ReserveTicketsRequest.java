package mk.finki.finkino.dto;

import java.util.List;

public record ReserveTicketsRequest(Long visitorId, Long projectionId,
                                    List<SeatChoice> seats) { }