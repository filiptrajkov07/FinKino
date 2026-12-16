package mk.finki.finkino.dto;

import jakarta.validation.constraints.Future;
import jakarta.validation.constraints.FutureOrPresent;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;

import java.time.LocalDate;
import java.time.LocalTime;

    public record CreateProjectionRequest(
            @NotNull @FutureOrPresent LocalDate date,
            @NotNull LocalTime startTime,
            @NotNull @Min(0) Integer basePrice,
            @NotNull Long movieId,
            @NotNull Long hallId,
            @NotNull Long projectionTypeId,
            @NotNull Long adminId
            ){}

