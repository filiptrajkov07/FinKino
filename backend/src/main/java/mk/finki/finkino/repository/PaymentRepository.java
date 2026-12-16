package mk.finki.finkino.repository;

import mk.finki.finkino.model.Payment;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

public interface PaymentRepository extends JpaRepository<Payment, Long> {

    @Query(value = "SELECT COALESCE(MAX(payment_id), 0) + 1 FROM payments", nativeQuery = true)
    Long nextId();
}