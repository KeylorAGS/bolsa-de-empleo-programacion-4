package proyectoiv.backend.logic;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import lombok.*;
import java.time.LocalDateTime;
import java.util.List;

@Entity
@Table(name = "puestos")
@Getter @Setter
@NoArgsConstructor @AllArgsConstructor
public class Puesto {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 300)
    @NotBlank(message = "La descripción es obligatoria")
    @Size(min = 5, max = 300)
    private String descripcion;

    @Positive(message = "El salario debe ser mayor a cero")
    private double salario;

    private boolean publico = true;
    private boolean activo  = true;

    @Column(name = "fecha_registro")
    private LocalDateTime fechaRegistro = LocalDateTime.now();

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "empresa_correo", nullable = false)
    private Empresa empresa;

    @OneToMany(mappedBy = "puesto", cascade = CascadeType.ALL, fetch = FetchType.EAGER)
    private List<RequisitoPuesto> requisitos;
}
