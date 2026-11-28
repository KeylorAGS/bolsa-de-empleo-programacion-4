package proyectoiv.backend.presentation;

import proyectoiv.backend.logic.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/empresa")
public class EmpresaController {

    @Autowired private BolsaService service;

    @GetMapping("/perfil")
    public ResponseEntity<?> perfil(Principal principal) {
        Empresa empresa = service.getEmpresa(principal.getName());
        if (empresa == null) return ResponseEntity.notFound().build();
        return ResponseEntity.ok(empresa);
    }

    @GetMapping("/puestos")
    public ResponseEntity<?> misPuestos(Principal principal,
                                         @RequestParam(required = false) String descripcion) {
        return ResponseEntity.ok(service.buscarPuestosDeEmpresa(principal.getName(), descripcion));
    }

    @PostMapping("/puestos")
    public ResponseEntity<?> crearPuesto(Principal principal,
                                          @RequestBody Map<String, Object> body) {
        try {
            Puesto puesto = new Puesto();
            puesto.setDescripcion((String) body.get("descripcion"));
            puesto.setSalario(((Number) body.get("salario")).doubleValue());
            puesto.setPublico((Boolean) body.getOrDefault("publico", true));

            @SuppressWarnings("unchecked")
            List<Integer> caracRaw = (List<Integer>) body.get("caracIds");
            @SuppressWarnings("unchecked")
            List<Integer> nivelesRaw = (List<Integer>) body.get("niveles");

            List<Long>    caracIds = caracRaw  != null ? caracRaw.stream().map(Long::valueOf).toList()  : List.of();
            List<Integer> niveles  = nivelesRaw != null ? nivelesRaw : List.of();

            Puesto saved = service.publicarPuesto(puesto, principal.getName(), caracIds, niveles);
            return ResponseEntity.ok(saved);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @PutMapping("/puestos/{id}/toggleActivo")
    public ResponseEntity<?> toggleActivo(@PathVariable Long id, Principal principal) {
        try {
            service.toggleActivoPuesto(id, principal.getName());
            return ResponseEntity.ok(Map.of("ok", true));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @PutMapping("/puestos/{id}/togglePublico")
    public ResponseEntity<?> togglePublico(@PathVariable Long id, Principal principal) {
        try {
            service.togglePublicoPuesto(id, principal.getName());
            return ResponseEntity.ok(Map.of("ok", true));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @GetMapping("/candidatos")
    public ResponseEntity<?> candidatos(@RequestParam Long puestoId, Principal principal) {
        // Verificar que el puesto pertenece a la empresa
        Puesto p = service.getPuesto(puestoId);
        if (p == null || !p.getEmpresa().getCorreo().equals(principal.getName()))
            return ResponseEntity.status(403).body(Map.of("error", "No autorizado"));
        return ResponseEntity.ok(service.buscarCandidatos(puestoId));
    }

    @GetMapping("/oferentes/{identificacion}")
    public ResponseEntity<?> verOferente(@PathVariable String identificacion) {
        Oferente of = service.getOferente(identificacion);
        if (of == null) return ResponseEntity.notFound().build();
        return ResponseEntity.ok(Map.of(
            "oferente",   of,
            "habilidades", service.getHabilidadesDeOferente(identificacion)
        ));
    }
}
