package mk.finki.finkino.dto;

public record SeatDto(Integer row, Integer number, String seatType,
                      Integer price, boolean taken) { }