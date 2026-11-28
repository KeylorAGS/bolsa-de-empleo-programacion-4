package proyectoiv.backend.data;

import proyectoiv.backend.logic.Caracteristica;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.util.List;

public interface CaracteristicaRepository extends JpaRepository<Caracteristica, Long> { // Este repository se reescribio porque limitaciones del JPA

    @Query("SELECT c FROM Caracteristica c WHERE c.padre IS NULL")
    List<Caracteristica> findRaices();

    @Query("SELECT c FROM Caracteristica c WHERE c.padre.id = :padreId")
    List<Caracteristica> findHijosDe(@Param("padreId") Long padreId);

    @Query("SELECT c FROM Caracteristica c WHERE c.id NOT IN (SELECT DISTINCT h.padre.id FROM Caracteristica h WHERE h.padre IS NOT NULL)")
    List<Caracteristica> findHojas();
}
