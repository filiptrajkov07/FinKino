package mk.finki.finkino.dto;

import java.util.List;

public record PayTicketsRequest(List<Long> ticketIds, String method) { }