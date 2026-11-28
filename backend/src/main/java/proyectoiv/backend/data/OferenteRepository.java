package proyectoiv.backend.data;

import proyectoiv.backend.logic.Oferente;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface OferenteRepository extends JpaRepository<Oferente, String> {
    Optional<Oferente> findByCorreo(String correo);
    List<Oferente> findByAprobadoFalse();
    List<Oferente> findByAprobadoTrue();
}