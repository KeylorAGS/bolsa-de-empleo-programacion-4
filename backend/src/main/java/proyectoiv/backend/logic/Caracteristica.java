package proyectoiv.backend.logic;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.*;
import java.util.List;

@Entity
@Table(name = "caracteristicas")
@Getter @Setter
@NoArgsConstructor @AllArgsConstructor
public class Caracteristica {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 100)
    private String nombre;

    @ManyToOne
    @JoinColumn(name = "padre_id")
    @JsonIgnore
    private Caracteristica padre;

    @Transient
    public Long getPadreId() {
        return padre != null ? padre.getId() : null;
    }

    @OneToMany(mappedBy = "padre", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    @JsonIgnore
    private List<Caracteristica> hijos;

    public boolean esRaiz() { return padre == null; }
    public boolean esHoja() { return hijos == null || hijos.isEmpty(); }
}
