package proyectoiv.backend.config;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestMapping;

@Controller
public class SpaController {

    @RequestMapping(value = {
            "/",
            "/buscar",
            "/login",
            "/registro/**",
            "/empresa/**",
            "/oferente/**",
            "/admin/**"
    })
    public String index() {
        return "forward:/index.html";
    }
}
