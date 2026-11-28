package proyectoiv.backend.presentation;

import proyectoiv.backend.logic.*;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api")
public class PublicoController {

    @Autowired private BolsaService service;

    @GetMapping("/puestos/ultimos")
    public ResponseEntity<?> ultimos() {
        return ResponseEntity.ok(service.getUltimosCincoPuestosPublicos());
    }

    @GetMapping("/puestos/publicos")
    public ResponseEntity<?> publicos() {
        return ResponseEntity.ok(service.getPuestosPublicosActivos());
    }

    @PostMapping("/puestos/buscar")
    public ResponseEntity<?> buscar(@RequestBody List<Long> caracIds) {
        return ResponseEntity.ok(service.buscarPuestosPublicos(caracIds));
    }

    @GetMapping("/caracteristicas")
    public ResponseEntity<?> raices() {
        return ResponseEntity.ok(service.getRaices());
    }

    @GetMapping("/caracteristicas/{id}/hijos")
    public ResponseEntity<?> hijos(@PathVariable Long id) {
        return ResponseEntity.ok(service.getHijos(id));
    }

    @GetMapping("/caracteristicas/hojas")
    public ResponseEntity<?> hojas() {
        return ResponseEntity.ok(service.getCaracteristicasHoja());
    }

    @GetMapping("/caracteristicas/{id}")
    public ResponseEntity<?> getCaracteristica(@PathVariable Long id) {
        Caracteristica c = service.getCaracteristica(id);
        if (c == null) return ResponseEntity.notFound().build();
        return ResponseEntity.ok(c);
    }

    @GetMapping("/caracteristicas/{id}/ruta")
    public ResponseEntity<?> ruta(@PathVariable Long id) {
        return ResponseEntity.ok(service.getRutaCaracteristica(id));
    }

    @PostMapping("/registro/empresa")
    public ResponseEntity<?> registrarEmpresa(@Valid @RequestBody Empresa empresa) {
        try {
            service.registrarEmpresa(empresa);
            return ResponseEntity.ok(Map.of("mensaje", "Registro exitoso. Espere aprobación del administrador."));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @PostMapping("/registro/oferente")
    public ResponseEntity<?> registrarOferente(@Valid @RequestBody Oferente oferente) {
        try {
            service.registrarOferente(oferente);
            return ResponseEntity.ok(Map.of("mensaje", "Registro exitoso. Espere aprobación del administrador."));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }
}
