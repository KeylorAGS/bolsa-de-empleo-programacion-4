package proyectoiv.backend.logic;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import lombok.*;
import java.util.List;

@Entity
@Table(name = "oferentes")
@Getter @Setter
@NoArgsConstructor @AllArgsConstructor
public class Oferente {

    @Id
    @Column(unique = true, nullable = false, length = 20)
    @NotBlank(message = "La identificación es obligatoria")
    private String identificacion;

    @Column(nullable = false, length = 50)
    @NotBlank(message = "El nombre es obligatorio")
    private String nombre;

    @Column(nullable = false, length = 50)
    @NotBlank(message = "El primer apellido es obligatorio")
    private String primerApellido;

    @Column(length = 60)
    private String nacionalidad;

    @Column(length = 20)
    private String telefono;

    @Column(unique = true, nullable = false, length = 100)
    @NotBlank(message = "El correo es obligatorio")
    @Email(message = "Debe ser un correo válido")
    private String correo;

    @Column(length = 200)
    private String lugarResidencia;

    @Column(length = 255)
    @JsonIgnore
    private String clave;

    private boolean aprobado = false;

    @Column(length = 100)
    private String curriculoPdf;

    @OneToMany(mappedBy = "oferente", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    @JsonIgnore
    private List<Habilidad> habilidades;
}