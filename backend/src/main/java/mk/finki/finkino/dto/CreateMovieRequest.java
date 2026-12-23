package mk.finki.finkino.dto;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

import java.util.List;

public record CreateMovieRequest(
    @NotBlank String title,
    @NotBlank String ageRating,
    String description,
    @NotNull @Min(1) Integer duration,
    @NotNull Long adminId,
    List<Long> genreIds
){}
