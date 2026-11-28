package proyectoiv.backend.logic;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "administradores")
@Getter @Setter
@NoArgsConstructor @AllArgsConstructor
public class Administrador {

    @Id
    @Column(unique = true, nullable = false, length = 20)
    private String identificacion;

    @Column(nullable = false, length = 100)
    private String nombre;

    @Column(nullable = false, length = 255)
    private String clave;
}
