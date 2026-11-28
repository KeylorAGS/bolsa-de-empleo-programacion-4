package proyectoiv.backend.presentation;

import proyectoiv.backend.logic.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.core.io.Resource;
import org.springframework.core.io.UrlResource;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import java.io.File;
import java.nio.file.*;
import java.security.Principal;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/oferente")
public class OferenteController {

    @Autowired private BolsaService service;

    private static final String UPLOAD_DIR =
            System.getProperty("user.dir") + "/uploads/curriculos/";

    @GetMapping("/perfil")
    public ResponseEntity<?> perfil(Principal principal) {
        Oferente of = service.getOferentePorCorreo(principal.getName());
        if (of == null) return ResponseEntity.notFound().build();
        return ResponseEntity.ok(of);
    }

    @GetMapping("/habilidades")
    public ResponseEntity<?> misHabilidades(Principal principal) {
        Oferente of = service.getOferentePorCorreo(principal.getName());
        return ResponseEntity.ok(service.getHabilidadesDeOferente(of.getIdentificacion()));
    }

    @PostMapping("/habilidades")
    public ResponseEntity<?> agregarHabilidad(Principal principal,
                                               @RequestBody Map<String, Object> body) {
        Oferente of = service.getOferentePorCorreo(principal.getName());
        Long caracId = Long.valueOf(body.get("caracId").toString());
        int nivel    = Integer.parseInt(body.get("nivel").toString());
        service.agregarOActualizarHabilidad(of.getIdentificacion(), caracId, nivel);
        return ResponseEntity.ok(Map.of("ok", true));
    }

    @GetMapping("/puestos")
    public ResponseEntity<?> puestosDisponibles() {
        return ResponseEntity.ok(service.getPuestosActivosParaOferente());
    }

    @PostMapping("/curriculo")
    public ResponseEntity<?> subirCurriculo(Principal principal,
                                             @RequestParam("archivo") MultipartFile archivo) {
        Oferente of = service.getOferentePorCorreo(principal.getName());
        try {
            if (archivo.isEmpty())
                return ResponseEntity.badRequest().body(Map.of("error", "Archivo vacío"));

            File dir = new File(UPLOAD_DIR);
            if (!dir.exists()) dir.mkdirs();

            String nombreArchivo = of.getIdentificacion() + "_curriculo.pdf";
            Path destino = Paths.get(UPLOAD_DIR + nombreArchivo);
            archivo.transferTo(destino.toFile());

            service.actualizarCurriculoOferente(of.getIdentificacion(), nombreArchivo);
            return ResponseEntity.ok(Map.of("mensaje", "Currículo subido exitosamente.", "archivo", nombreArchivo));
        } catch (Exception e) {
            return ResponseEntity.internalServerError().body(Map.of("error", e.getMessage()));
        }
    }

    @GetMapping("/curriculo")
    public ResponseEntity<Resource> descargarCurriculo(Principal principal) {
        Oferente of = service.getOferentePorCorreo(principal.getName());
        return servirPdf(of);
    }

    @GetMapping("/curriculo/{identificacion}")
    public ResponseEntity<Resource> verCurriculoOferente(@PathVariable String identificacion) {
        Oferente of = service.getOferente(identificacion);
        if (of == null) return ResponseEntity.notFound().build();
        return servirPdf(of);
    }

    private ResponseEntity<Resource> servirPdf(Oferente of) {
        if (of == null || of.getCurriculoPdf() == null)
            return ResponseEntity.notFound().build();
        try {
            Path archivo = Paths.get(UPLOAD_DIR + of.getCurriculoPdf());
            Resource resource = new UrlResource(archivo.toUri());
            return ResponseEntity.ok()
                    .header(HttpHeaders.CONTENT_DISPOSITION,
                            "inline; filename=\"" + of.getCurriculoPdf() + "\"")
                    .contentType(MediaType.APPLICATION_PDF)
                    .body(resource);
        } catch (Exception e) {
            return ResponseEntity.notFound().build();
        }
    }
}
