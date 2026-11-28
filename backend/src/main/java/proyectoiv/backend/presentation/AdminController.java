package proyectoiv.backend.presentation;

import proyectoiv.backend.logic.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;
import java.util.Map;

@RestController
@RequestMapping("/api/admin")
public class AdminController {

    @Autowired private BolsaService service;

    @GetMapping("/perfil")
    public ResponseEntity<?> perfil(Principal principal) {
        Administrador admin = service.getAdmin(principal.getName());
        if (admin == null) return ResponseEntity.notFound().build();
        return ResponseEntity.ok(admin);
    }

    @GetMapping("/empresas/pendientes")
    public ResponseEntity<?> empresasPendientes() {
        return ResponseEntity.ok(service.empresasPendientes());
    }

    @PostMapping("/empresas/aprobar")
    public ResponseEntity<?> aprobarEmpresa(@RequestBody Map<String, String> body) {
        try {
            String clavePlana = service.aprobarEmpresa(body.get("correo"));
            return ResponseEntity.ok(Map.of(
                "mensaje", "Empresa aprobada.",
                "claveGenerada", clavePlana,
                "correo", body.get("correo")
            ));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @GetMapping("/oferentes/pendientes")
    public ResponseEntity<?> oferentesPendientes() {
        return ResponseEntity.ok(service.oferentesPendientes());
    }

    @PostMapping("/oferentes/aprobar")
    public ResponseEntity<?> aprobarOferente(@RequestBody Map<String, String> body) {
        try {
            String clavePlana = service.aprobarOferente(body.get("identificacion"));
            return ResponseEntity.ok(Map.of(
                "mensaje", "Oferente aprobado.",
                "claveGenerada", clavePlana,
                "identificacion", body.get("identificacion")
            ));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @PostMapping("/caracteristicas")
    public ResponseEntity<?> crearCaracteristica(@RequestBody Map<String, Object> body) {
        String nombre = (String) body.get("nombre");
        Long padreId  = body.get("padreId") != null
                ? Long.valueOf(body.get("padreId").toString()) : null;
        service.crearCaracteristica(nombre, padreId);
        return ResponseEntity.ok(Map.of("ok", true));
    }

    @GetMapping("/reportes/pdf")
    public ResponseEntity<byte[]> reportePdf(@RequestParam int anio,
                                              @RequestParam int mes) {
        try {
            var puestos = service.getPuestosPorMes(anio, mes);
            byte[] pdf  = ReporteService.generarReporte(puestos, anio, mes);
            return ResponseEntity.ok()
                    .header(HttpHeaders.CONTENT_DISPOSITION,
                            "inline; filename=\"reporte_puestos.pdf\"")
                    .contentType(MediaType.APPLICATION_PDF)
                    .body(pdf);
        } catch (Exception e) {
            return ResponseEntity.internalServerError().build();
        }
    }
}
