package proyectoiv.backend.data;

import proyectoiv.backend.logic.Puesto;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.util.List;

public interface PuestoRepository extends JpaRepository<Puesto, Long> {
    List<Puesto> findTop5ByPublicoTrueAndActivoTrueOrderByFechaRegistroDesc();
    List<Puesto> findByPublicoTrueAndActivoTrue();
    List<Puesto> findByActivoTrue();
    List<Puesto> findByEmpresaCorreo(String correo);

    @Query("SELECT p FROM Puesto p WHERE p.empresa.correo = :correo AND LOWER(p.descripcion) LIKE LOWER(CONCAT('%', :desc, '%'))")
    List<Puesto> findByEmpresaCorreoAndDescripcion(@Param("correo") String correo, @Param("desc") String desc);

    @Query("SELECT p FROM Puesto p WHERE YEAR(p.fechaRegistro) = :anio AND MONTH(p.fechaRegistro) = :mes")
    List<Puesto> findByMesAnio(@Param("anio") int anio, @Param("mes") int mes);
}
