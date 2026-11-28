package proyectoiv.backend.logic;

import lombok.*;

@Getter @Setter
@AllArgsConstructor
public class CandidatoResultado {
    private Oferente oferente;
    private int requisitoCumplidos;
    private int requisitosTotal;
    private double porcentaje;
}
