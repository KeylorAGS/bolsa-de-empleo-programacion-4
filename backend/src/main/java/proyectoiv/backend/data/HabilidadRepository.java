package proyectoiv.backend.data;

import proyectoiv.backend.logic.Habilidad;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface HabilidadRepository extends JpaRepository<Habilidad, Long> {
    List<Habilidad> findByOferenteIdentificacion(String identificacion);
    Optional<Habilidad> findByOferenteIdentificacionAndCaracteristicaId(String id, Long caracId);
}
