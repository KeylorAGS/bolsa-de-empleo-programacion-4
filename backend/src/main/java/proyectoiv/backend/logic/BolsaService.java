package proyectoiv.backend.logic;

import proyectoiv.backend.data.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.*;

@Service
public class BolsaService {

    @Autowired private EmpresaRepository empresaRepo;
    @Autowired private OferenteRepository oferenteRepo;
    @Autowired private CaracteristicaRepository caracRepo;
    @Autowired private PuestoRepository puestoRepo;
    @Autowired private RequisitoPuestoRepository requisitoRepo;
    @Autowired private HabilidadRepository habilidadRepo;
    @Autowired private AdministradorRepository adminRepo;
    @Autowired private PasswordEncoder passwordEncoder;


    public void registrarEmpresa(Empresa empresa) {
        if (empresaRepo.existsById(empresa.getCorreo()))
            throw new IllegalArgumentException("Ya existe una empresa con ese correo.");
        empresa.setAprobada(false);
        empresaRepo.save(empresa);
    }

    public Empresa getEmpresa(String correo) {
        return empresaRepo.findById(correo).orElse(null);
    }

    public List<Empresa> empresasPendientes() {
        return empresaRepo.findByAprobadaFalse();
    }

    @Transactional
    public String aprobarEmpresa(String correo) {
        Empresa e = empresaRepo.findById(correo).orElseThrow();
        String clavePlana = UUID.randomUUID().toString().substring(0, 8);
        e.setAprobada(true);
        e.setClave(passwordEncoder.encode(clavePlana));
        empresaRepo.save(e);
        return clavePlana;
    }


    public void registrarOferente(Oferente oferente) {
        if (oferenteRepo.existsById(oferente.getIdentificacion()))
            throw new IllegalArgumentException("Ya existe un oferente con esa identificación.");
        if (oferenteRepo.findByCorreo(oferente.getCorreo()).isPresent())
            throw new IllegalArgumentException("Ya existe un oferente con ese correo.");
        oferente.setAprobado(false);
        oferenteRepo.save(oferente);
    }

    public Oferente getOferente(String identificacion) {
        return oferenteRepo.findById(identificacion).orElse(null);
    }

    public Oferente getOferentePorCorreo(String correo) {
        return oferenteRepo.findByCorreo(correo).orElse(null);
    }

    public List<Oferente> oferentesPendientes() {
        return oferenteRepo.findByAprobadoFalse();
    }

    @Transactional
    public String aprobarOferente(String identificacion) {
        Oferente o = oferenteRepo.findById(identificacion).orElseThrow();
        String clavePlana = UUID.randomUUID().toString().substring(0, 8);
        o.setAprobado(true);
        o.setClave(passwordEncoder.encode(clavePlana));
        oferenteRepo.save(o);
        return clavePlana;
    }

    @Transactional
    public void actualizarCurriculoOferente(String identificacion, String nombreArchivo) {
        Oferente o = oferenteRepo.findById(identificacion).orElseThrow();
        o.setCurriculoPdf(nombreArchivo);
        oferenteRepo.save(o);
    }


    public List<Caracteristica> getRaices() {
        return caracRepo.findRaices();
    }

    public List<Caracteristica> getHijos(Long padreId) {
        return caracRepo.findHijosDe(padreId);
    }

    public List<Caracteristica> getCaracteristicasHoja() {
        return caracRepo.findHojas();
    }

    public Caracteristica getCaracteristica(Long id) {
        return caracRepo.findById(id).orElse(null);
    }

    public void crearCaracteristica(String nombre, Long padreId) {
        Caracteristica c = new Caracteristica();
        c.setNombre(nombre);
        if (padreId != null) {
            c.setPadre(caracRepo.findById(padreId).orElse(null));
        }
        caracRepo.save(c);
    }

    public List<Caracteristica> getRutaCaracteristica(Long id) {
        List<Caracteristica> ruta = new ArrayList<>();
        Caracteristica c = caracRepo.findById(id).orElse(null);
        while (c != null) {
            ruta.add(0, c);
            c = c.getPadre();
        }
        return ruta;
    }


    public List<Puesto> getUltimosCincoPuestosPublicos() {
        return puestoRepo.findTop5ByPublicoTrueAndActivoTrueOrderByFechaRegistroDesc();
    }

    public List<Puesto> getPuestosPublicosActivos() {
        return puestoRepo.findByPublicoTrueAndActivoTrue();
    }

    public List<Puesto> getPuestosActivosParaOferente() {
        return puestoRepo.findByActivoTrue();
    }

    public List<Puesto> getPuestosDeEmpresa(String correo) {
        return puestoRepo.findByEmpresaCorreo(correo);
    }

    public Puesto getPuesto(Long id) {
        return puestoRepo.findById(id).orElse(null);
    }

    public List<Puesto> buscarPuestosDeEmpresa(String correo, String descripcion) {
        if (descripcion == null || descripcion.isBlank())
            return puestoRepo.findByEmpresaCorreo(correo);
        return puestoRepo.findByEmpresaCorreoAndDescripcion(correo, descripcion);
    }

    @Transactional
    public Puesto publicarPuesto(Puesto puesto, String correoEmpresa,
                                 List<Long> caracIds, List<Integer> niveles) {
        Empresa empresa = empresaRepo.findById(correoEmpresa).orElseThrow();
        puesto.setEmpresa(empresa);
        Puesto saved = puestoRepo.save(puesto);

        for (int i = 0; i < caracIds.size(); i++) {
            if (caracIds.get(i) != null && niveles.get(i) != null && niveles.get(i) > 0) {
                RequisitoPuesto req = new RequisitoPuesto();
                req.setPuesto(saved);
                req.setCaracteristica(caracRepo.findById(caracIds.get(i)).orElseThrow());
                req.setNivelRequerido(niveles.get(i));
                requisitoRepo.save(req);
            }
        }
        return saved;
    }

    @Transactional
    public void toggleActivoPuesto(Long puestoId, String correoEmpresa) {
        Puesto p = puestoRepo.findById(puestoId).orElseThrow();
        if (!p.getEmpresa().getCorreo().equals(correoEmpresa))
            throw new IllegalArgumentException("No autorizado");
        p.setActivo(!p.isActivo());
        puestoRepo.save(p);
    }

    @Transactional
    public void togglePublicoPuesto(Long puestoId, String correoEmpresa) {
        Puesto p = puestoRepo.findById(puestoId).orElseThrow();
        if (!p.getEmpresa().getCorreo().equals(correoEmpresa))
            throw new IllegalArgumentException("No autorizado");
        p.setPublico(!p.isPublico());
        puestoRepo.save(p);
    }

    public List<Puesto> buscarPuestosPublicos(List<Long> caracIds) {
        List<Puesto> resultado = new ArrayList<>();
        for (Puesto p : puestoRepo.findByPublicoTrueAndActivoTrue()) {
            if (p.getRequisitos() != null) {
                for (RequisitoPuesto req : p.getRequisitos()) {
                    if (caracIds.contains(req.getCaracteristica().getId())) {
                        if (!resultado.contains(p)) resultado.add(p);
                    }
                }
            }
        }
        return resultado;
    }


    @Transactional
    public void agregarOActualizarHabilidad(String identificacion, Long caracId, int nivel) {
        Optional<Habilidad> opt = habilidadRepo
                .findByOferenteIdentificacionAndCaracteristicaId(identificacion, caracId);
        if (opt.isPresent()) {
            Habilidad h = opt.get();
            h.setNivel(nivel);
            habilidadRepo.save(h);
        } else {
            Habilidad h = new Habilidad();
            h.setOferente(oferenteRepo.findById(identificacion).orElseThrow());
            h.setCaracteristica(caracRepo.findById(caracId).orElseThrow());
            h.setNivel(nivel);
            habilidadRepo.save(h);
        }
    }

    public List<Habilidad> getHabilidadesDeOferente(String identificacion) {
        return habilidadRepo.findByOferenteIdentificacion(identificacion);
    }


    public List<CandidatoResultado> buscarCandidatos(Long puestoId) {
        Puesto puesto = puestoRepo.findById(puestoId).orElseThrow();
        List<RequisitoPuesto> requisitos = puesto.getRequisitos();
        if (requisitos == null || requisitos.isEmpty()) return new ArrayList<>();

        List<CandidatoResultado> resultados = new ArrayList<>();
        for (Oferente of : oferenteRepo.findByAprobadoTrue()) {
            List<Habilidad> habilidades = habilidadRepo.findByOferenteIdentificacion(of.getIdentificacion());
            int cumplidos = 0;
            for (RequisitoPuesto req : requisitos) {
                for (Habilidad hab : habilidades) {
                    if (hab.getCaracteristica().getId().equals(req.getCaracteristica().getId())
                            && hab.getNivel() >= req.getNivelRequerido()) {
                        cumplidos++;
                        break;
                    }
                }
            }
            if (cumplidos > 0) {
                double porcentaje = (double) cumplidos / requisitos.size() * 100.0;
                resultados.add(new CandidatoResultado(of, cumplidos, requisitos.size(), porcentaje));
            }
        }
        resultados.sort((a, b) -> Double.compare(b.getPorcentaje(), a.getPorcentaje()));
        return resultados;
    }

    public Administrador getAdmin(String identificacion) {
        return adminRepo.findById(identificacion).orElse(null);
    }

    public List<Puesto> getPuestosPorMes(int anio, int mes) {
        return puestoRepo.findByMesAnio(anio, mes);
    }
}

