package proyectoiv.backend.presentation;

import proyectoiv.backend.logic.*;
import proyectoiv.backend.security.TokenService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

/**
 * AuthController con Nimbus.
 * Cambio respecto al original: usa TokenService en vez de JwtUtil.
 * El resto de la lógica es idéntica.
 */
@RestController
@RequestMapping("/api/auth")
public class AuthController {

    @Autowired private BolsaService service;
    @Autowired private TokenService tokenService;   // ← antes era JwtUtil
    @Autowired private PasswordEncoder passwordEncoder;

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Map<String, String> body) {
        String usuario = body.get("usuario");
        String clave   = body.get("clave");

        // Admin
        Administrador admin = service.getAdmin(usuario);
        if (admin != null && passwordEncoder.matches(clave, admin.getClave())) {
            String token = tokenService.generateToken(
                    admin.getIdentificacion(), "ADM", admin.getNombre()
            );
            return ResponseEntity.ok(Map.of(
                    "token", token,
                    "rol",   "ADM",
                    "nombre", admin.getNombre(),
                    "id",    admin.getIdentificacion()
            ));
        }

        // Empresa
        Empresa empresa = service.getEmpresa(usuario);
        if (empresa != null && empresa.isAprobada()
                && empresa.getClave() != null
                && passwordEncoder.matches(clave, empresa.getClave())) {
            String token = tokenService.generateToken(
                    empresa.getCorreo(), "EMPRESA", empresa.getNombre()
            );
            return ResponseEntity.ok(Map.of(
                    "token",  token,
                    "rol",    "EMPRESA",
                    "nombre", empresa.getNombre(),
                    "id",     empresa.getCorreo()
            ));
        }

        // Oferente
        Oferente oferente = service.getOferentePorCorreo(usuario);
        if (oferente != null && oferente.isAprobado()
                && oferente.getClave() != null
                && passwordEncoder.matches(clave, oferente.getClave())) {
            String nombre = oferente.getNombre() + " " + oferente.getPrimerApellido();
            String token = tokenService.generateToken(
                    oferente.getCorreo(), "OFERENTE", nombre
            );
            return ResponseEntity.ok(Map.of(
                    "token",  token,
                    "rol",    "OFERENTE",
                    "nombre", nombre,
                    "id",     oferente.getIdentificacion()
            ));
        }

        return ResponseEntity.status(401)
                .body(Map.of("error", "Credenciales inválidas o cuenta no aprobada"));
    }
}