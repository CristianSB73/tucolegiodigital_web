import React, { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import '../App.css';

// IMPORTACIÓN DE IMÁGENES
import dashboardMockup from '../assets/dashboard.png';
import kodecaMockup from '../assets/kodeca_dashboard.png';
import logoLibClass from '../assets/libclass_logo.png';
import logoKodeca from '../assets/kodeca_logo.png';
import logoPrincipal from '../assets/tucolegiodigital4.png';

const LandingPage = () => {
    const form = useRef();
    const [loading, setLoading] = useState(false);
    const [sent, setSent] = useState(false);
    const [activeTab, setActiveTab] = useState('libclass'); // 'libclass' | 'kodeca' | 'lite'

    // Barra de progreso de lectura elástica
    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, {
        stiffness: 120,
        damping: 30,
        restDelta: 0.001
    });

    const scrollToSection = (id) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    const sendEmail = (e) => {
        e.preventDefault();
        setLoading(true);

        const SERVICE_ID = 'service_h2ax8qm';
        const TEMPLATE_ID = 'template_qy03r5k';
        const PUBLIC_KEY = 'fW_Oi6JouzuwMyLft';

        emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, form.current, PUBLIC_KEY)
            .then(() => {
                setSent(true);
                setLoading(false);
                form.current.reset();
                setTimeout(() => setSent(false), 5000);
            }, (error) => {
                console.error('Error:', error.text);
                alert("Hubo un problema al enviar el mensaje. Por favor, inténtalo de nuevo.");
                setLoading(false);
            });
    };

    // Variantes de animación reutilizables
    const staggerContainer = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.12,
                delayChildren: 0.1
            }
        }
    };

    const fadeUpItem = {
        hidden: { opacity: 0, y: 28 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { type: 'spring', stiffness: 90, damping: 18 }
        }
    };

    const tabsConfig = [
        { id: 'libclass', label: 'libClass · UTP y Dirección', icon: 'bi-mortarboard-fill', activeBg: '#0d6efd', textColor: '#ffffff' },
        { id: 'kodeca', label: 'Kódeca · Sostenedor y Finanzas', icon: 'bi-wallet2', activeBg: '#198754', textColor: '#ffffff' },
        { id: 'lite', label: 'libClass LITE · Docentes', icon: 'bi-lightning-charge-fill', activeBg: '#ffc107', textColor: '#0f172a' }
    ];

    return (
        <div style={{ fontFamily: "'Inter', 'Montserrat', sans-serif", backgroundColor: '#f8fafc', overflowX: 'hidden' }}>

            <title>Tu Colegio Digital | Gestión Escolar Inteligente y Normativa MINEDUC</title>
            <meta name="description" content="Ecosistema escolar integral: Inteligencia Académica UTP (libClass), gestión financiera y matrículas online (Kódeca), IA pedagógica con Decreto 67 y seguimiento GPS." />
            <meta name="keywords" content="gestión escolar, software colegios, libClass, Kodeca, Inteligencia artificial educación, Decreto 67, Circular 30, MINEDUC" />
            <link rel="canonical" href="https://www.tucolegiodigital.cl/" />

            {/* 1. NAVBAR COMPACTA CON INDICADOR DE PROGRESO */}
            <nav className="navbar navbar-expand-lg navbar-light bg-white bg-opacity-95 shadow-sm fixed-top px-3 py-2" style={{ backdropFilter: 'blur(12px)' }}>
                <div className="container">
                    <motion.a
                        className="navbar-brand d-flex align-items-center py-0"
                        href="#"
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.98 }}
                    >
                        <img
                            src={logoPrincipal}
                            alt="Logo Tu Colegio Digital"
                            style={{ height: '54px', width: 'auto', objectFit: 'contain' }}
                        />
                    </motion.a>
                    <button className="navbar-toggler border-0" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
                        <span className="navbar-toggler-icon"></span>
                    </button>
                    <div className="collapse navbar-collapse" id="navbarNav">
                        <ul className="navbar-nav ms-auto align-items-center fw-medium small">
                            <li className="nav-item me-2">
                                <button className="nav-link btn btn-link text-dark text-decoration-none" onClick={() => scrollToSection('ecosistema')}>
                                    Plataformas
                                </button>
                            </li>
                            <li className="nav-item me-2">
                                <button
                                    className="nav-link btn btn-link text-primary fw-bold text-decoration-none"
                                    onClick={() => { setActiveTab('lite'); scrollToSection('ecosistema'); }}
                                >
                                    <i className="bi bi-lightning-charge-fill text-warning me-1"></i>Profesores (Gratis)
                                </button>
                            </li>
                            <li className="nav-item me-2">
                                <button className="nav-link btn btn-link text-dark text-decoration-none" onClick={() => scrollToSection('diferenciadores')}>
                                    IA y UTP
                                </button>
                            </li>
                            <li className="nav-item me-3">
                                <button className="nav-link btn btn-link text-dark text-decoration-none" onClick={() => scrollToSection('cumplimiento')}>
                                    Normativa
                                </button>
                            </li>
                            <li className="nav-item me-3">
                                <motion.button
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    className="btn btn-primary btn-sm fw-bold px-3 py-2 rounded-pill shadow-sm"
                                    onClick={() => scrollToSection('contacto')}
                                >
                                    Agendar Demo
                                </motion.button>
                            </li>
                            <li className="nav-item dropdown mt-2 mt-lg-0">
                                <button className="btn btn-outline-secondary btn-sm fw-bold px-3 py-2 rounded-pill dropdown-toggle" id="navbarDropdown" data-bs-toggle="dropdown" aria-expanded="false">
                                    Acceso Clientes
                                </button>
                                <ul className="dropdown-menu dropdown-menu-end border-0 shadow-lg rounded-4 mt-2" aria-labelledby="navbarDropdown">
                                    <li>
                                        <a className="dropdown-item py-2 fw-medium d-flex align-items-center" href="https://libclass.cl" target="_blank" rel="noopener noreferrer">
                                            <img src={logoLibClass} alt="libClass" style={{ height: '22px', width: 'auto' }} className="me-3" /> Portal Académico
                                        </a>
                                    </li>
                                    <li><hr className="dropdown-divider my-1" /></li>
                                    <li>
                                        <a className="dropdown-item py-2 fw-medium d-flex align-items-center" href="https://kodeca.cl" target="_blank" rel="noopener noreferrer">
                                            <img src={logoKodeca} alt="Kódeca" style={{ height: '22px', width: 'auto' }} className="me-3" /> Portal Financiero
                                        </a>
                                    </li>
                                    <li><hr className="dropdown-divider my-1" /></li>
                                    <li>
                                        <a className="dropdown-item py-2 fw-bold text-primary d-flex align-items-center" href="https://libclass.cl/lite/login" target="_blank" rel="noopener noreferrer">
                                            <i className="bi bi-lightning-charge-fill text-warning fs-5 me-3"></i> libClass LITE (Gratis)
                                        </a>
                                    </li>
                                </ul>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Línea animada de avance de lectura */}
                <motion.div
                    className="position-absolute bottom-0 start-0 end-0"
                    style={{
                        height: '3px',
                        background: 'linear-gradient(90deg, #0d6efd, #38bdf8, #10b981)',
                        scaleX,
                        transformOrigin: '0%'
                    }}
                />
            </nav>

            {/* 2. HERO SECTION CON ORBES VIVOS Y MOCKUP FLOTANTE */}
            <section className="position-relative overflow-hidden" style={{ paddingTop: '105px', paddingBottom: '65px', backgroundColor: '#f8fafc' }}>
                {/* Orbe ambiental animado 1 (opacidad explícita para compatibilidad total) */}
                <motion.div
                    className="position-absolute top-0 end-0 rounded-circle bg-primary"
                    style={{ width: '420px', height: '420px', opacity: 0.1, zIndex: 0, filter: 'blur(80px)', pointerEvents: 'none' }}
                    animate={{ scale: [1, 1.12, 1], x: [0, 15, 0], y: [0, -15, 0] }}
                    transition={{ repeat: Infinity, duration: 9, ease: 'easeInOut' }}
                />
                {/* Orbe ambiental animado 2 */}
                <motion.div
                    className="position-absolute bottom-0 start-0 rounded-circle bg-info"
                    style={{ width: '340px', height: '340px', opacity: 0.1, zIndex: 0, filter: 'blur(75px)', pointerEvents: 'none' }}
                    animate={{ scale: [1, 1.15, 1], x: [0, -10, 0], y: [0, 15, 0] }}
                    transition={{ repeat: Infinity, duration: 11, ease: 'easeInOut' }}
                />

                <div className="container position-relative" style={{ zIndex: 1 }}>
                    <div className="row align-items-center g-4">
                        <motion.div
                            className="col-lg-6 text-center text-lg-start pe-lg-4"
                            variants={staggerContainer}
                            initial="hidden"
                            animate="visible"
                        >
                            <motion.div variants={fadeUpItem} className="mb-3">
                                <span
                                    className="badge bg-white text-dark px-3 py-2 rounded-pill fw-bold border shadow-sm d-inline-block"
                                    style={{ whiteSpace: 'normal', lineHeight: '1.4', maxWidth: '100%' }}
                                >
                                    <i className="bi bi-shield-fill-check text-success me-2"></i>
                                    Circular N°30 · Decreto 67 · IA Pedagógica Integrada
                                </span>
                            </motion.div>

                            <motion.h1
                                variants={fadeUpItem}
                                className="fw-bold text-dark mb-3"
                                style={{ fontSize: 'clamp(1.85rem, 4.5vw, 2.9rem)', lineHeight: '1.18' }}
                            >
                                Gestión escolar inteligente que <span className="text-primary">protege tus aprendizajes y tus finanzas.</span>
                            </motion.h1>

                            <motion.p variants={fadeUpItem} className="text-secondary fs-6 fs-md-5 mb-4" style={{ lineHeight: '1.6' }}>
                                Unifica el <strong>control académico y UTP (libClass)</strong> con las <strong>matrículas y recaudación online (Kódeca)</strong>. Sin doble digitación y con Inteligencia Artificial aplicada al aula real.
                            </motion.p>

                            <motion.div variants={fadeUpItem} className="d-flex flex-column flex-sm-row gap-3 justify-content-center justify-content-lg-start">
                                <motion.button
                                    whileHover={{ scale: 1.04, boxShadow: '0 10px 25px rgba(13, 110, 253, 0.35)' }}
                                    whileTap={{ scale: 0.96 }}
                                    className="btn btn-primary btn-lg px-4 py-3 rounded-pill fw-bold shadow"
                                    onClick={() => scrollToSection('contacto')}
                                >
                                    Agendar Demostración
                                </motion.button>
                                <motion.button
                                    whileHover={{ scale: 1.04 }}
                                    whileTap={{ scale: 0.96 }}
                                    className="btn btn-white bg-white btn-lg px-4 py-3 rounded-pill fw-bold shadow-sm border text-dark"
                                    onClick={() => scrollToSection('ecosistema')}
                                >
                                    Explorar Ecosistema
                                </motion.button>
                            </motion.div>

                            <motion.div variants={fadeUpItem} className="mt-4 pt-2 border-top d-inline-block">
                                <small className="text-muted">
                                    ¿Eres docente?{' '}
                                    <a href="https://libclass.cl/lite/login" target="_blank" rel="noopener noreferrer" className="fw-bold text-primary text-decoration-none">
                                        Prueba libClass LITE gratis (5 créditos de regalo) <i className="bi bi-arrow-right"></i>
                                    </a>
                                </small>
                            </motion.div>
                        </motion.div>

                        <motion.div
                            className="col-lg-6 position-relative"
                            initial={{ opacity: 0, y: 35, scale: 0.94 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            transition={{ type: 'spring', stiffness: 75, damping: 16, delay: 0.2 }}
                        >
                            {/* Levitación sutil del contenedor principal */}
                            <motion.div
                                className="bg-white p-2 rounded-4 shadow-lg border position-relative"
                                animate={{ y: [0, -6, 0] }}
                                transition={{ repeat: Infinity, duration: 5.5, ease: 'easeInOut' }}
                            >
                                <img src={dashboardMockup} alt="Inteligencia Académica libClass" className="img-fluid rounded-3" />
                            </motion.div>

                            {/* Tarjeta flotante UTP / Decreto 67 */}
                            <motion.div
                                className="position-absolute top-0 end-0 mt-3 me-n2 p-3 rounded-4 shadow-lg border bg-white d-none d-md-block"
                                style={{ maxWidth: '245px', zIndex: 3, cursor: 'pointer' }}
                                initial={{ opacity: 0, x: 30 }}
                                animate={{ opacity: 1, x: 0, y: [0, -8, 0] }}
                                transition={{
                                    opacity: { duration: 0.6, delay: 0.5 },
                                    x: { duration: 0.6, delay: 0.5 },
                                    y: { repeat: Infinity, duration: 3.8, ease: 'easeInOut' }
                                }}
                                whileHover={{ scale: 1.06 }}
                                onClick={() => { setActiveTab('libclass'); scrollToSection('ecosistema'); }}
                            >
                                <div className="d-flex align-items-center mb-1">
                                    <span className="badge bg-danger bg-opacity-10 text-danger me-2"><i className="bi bi-exclamation-triangle-fill"></i></span>
                                    <strong className="small text-dark">Alerta Decreto 67</strong>
                                </div>
                                <p className="text-muted mb-0" style={{ fontSize: '11.5px' }}>Expediente 360° y Acta de Entrevista listos para firma en 1 clic.</p>
                            </motion.div>

                            {/* Tarjeta flotante Kódeca */}
                            <motion.div
                                className="position-absolute bottom-0 start-0 mb-3 ms-n2 p-3 rounded-4 shadow-lg border bg-white d-none d-md-block"
                                style={{ maxWidth: '245px', zIndex: 3, cursor: 'pointer' }}
                                initial={{ opacity: 0, x: -30 }}
                                animate={{ opacity: 1, x: 0, y: [0, 8, 0] }}
                                transition={{
                                    opacity: { duration: 0.6, delay: 0.65 },
                                    x: { duration: 0.6, delay: 0.65 },
                                    y: { repeat: Infinity, duration: 4.3, ease: 'easeInOut' }
                                }}
                                whileHover={{ scale: 1.06 }}
                                onClick={() => { setActiveTab('kodeca'); scrollToSection('ecosistema'); }}
                            >
                                <div className="d-flex align-items-center mb-1">
                                    <span className="badge bg-success bg-opacity-10 text-success me-2"><i className="bi bi-check-circle-fill"></i></span>
                                    <strong className="small text-dark">Sincronizado</strong>
                                </div>
                                <p className="text-muted mb-0" style={{ fontSize: '11.5px' }}>Matrícula pagada en Kódeca → alumno activo en lista libClass.</p>
                            </motion.div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* 3. ECOSISTEMA EN PESTAÑAS CON PÍLDORA DESLIZANTE Y TRANSICIÓN CRUZADA */}
            <section id="ecosistema" className="py-5 bg-white border-top border-bottom">
                <div className="container py-3">
                    <motion.div
                        className="text-center mb-4"
                        initial={{ opacity: 0, y: 25 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 0.5 }}
                    >
                        <h2 className="fw-bold text-dark">Un ecosistema diseñado para cada rol del colegio</h2>
                        <p className="text-muted">Selecciona un perfil para explorar cómo resolvemos su operación diaria</p>

                        {/* Selector de Pestañas con animación layoutId */}
                        <div className="d-inline-flex flex-wrap justify-content-center gap-2 bg-light p-2 rounded-pill border mt-2">
                            {tabsConfig.map((tab) => {
                                const isActive = activeTab === tab.id;
                                return (
                                    <button
                                        key={tab.id}
                                        type="button"
                                        onClick={() => setActiveTab(tab.id)}
                                        className="btn border-0 rounded-pill px-4 py-2 fw-bold small position-relative"
                                        style={{
                                            color: isActive ? tab.textColor : '#475569',
                                            backgroundColor: 'transparent',
                                            transition: 'color 0.25s ease'
                                        }}
                                    >
                                        {isActive && (
                                            <motion.div
                                                layoutId="activeEcosystemTab"
                                                className="position-absolute top-0 start-0 w-100 h-100 rounded-pill shadow-sm"
                                                style={{ backgroundColor: tab.activeBg, zIndex: 1 }}
                                                transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                                            />
                                        )}
                                        <span className="position-relative" style={{ zIndex: 2 }}>
                                            <i className={`bi ${tab.icon} me-2`}></i>{tab.label}
                                        </span>
                                    </button>
                                );
                            })}
                        </div>
                    </motion.div>

                    {/* CONTENIDO DINÁMICO DE PESTAÑAS */}
                    <AnimatePresence mode="wait">
                        {activeTab === 'libclass' && (
                            <motion.div
                                key="tab-libclass"
                                initial={{ opacity: 0, y: 18 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -18 }}
                                transition={{ duration: 0.28 }}
                                className="row align-items-center g-4 pt-3"
                            >
                                <div className="col-lg-6 pe-lg-4">
                                    <div className="d-flex align-items-center mb-2">
                                        <img src={logoLibClass} alt="libClass" style={{ height: '34px' }} className="me-2" />
                                        <span className="badge bg-primary bg-opacity-10 text-primary fw-bold">Gestión Académica + IA</span>
                                    </div>
                                    <h3 className="fw-bold mb-3">Toma decisiones pedagógicas con datos en tiempo real</h3>
                                    <p className="text-muted mb-4">
                                        Mucho más que un libro de clases digital. Conecta planificación, bitácora, asistencia y calificaciones para anticipar riesgos antes del cierre de semestre.
                                    </p>
                                    <ul className="list-unstyled mb-4">
                                        <li className="mb-3 d-flex">
                                            <i className="bi bi-graph-up-arrow text-primary me-3 fs-5"></i>
                                            <span><strong>Inteligencia Académica UTP:</strong> Radiografía por nivel y curso con semáforo automático del Decreto 67 (promedios + umbral 85% asistencia).</span>
                                        </li>
                                        <li className="mb-3 d-flex">
                                            <i className="bi bi-person-vcard-fill text-primary me-3 fs-5"></i>
                                            <span><strong>Expediente 360° y Actas con IA:</strong> Diagnóstico transversal del estudiante y pauta de entrevista con apoderado lista para descargar y firmar en PDF.</span>
                                        </li>
                                        <li className="d-flex">
                                            <i className="bi bi-easel2-fill text-primary me-3 fs-5"></i>
                                            <span><strong>Copiloto Docente desde Hitos:</strong> Transforma la planificación en clases PowerPoint (.pptx) y pruebas auditadas bajo enfoque PIE/DUA.</span>
                                        </li>
                                    </ul>
                                    <motion.button
                                        whileHover={{ scale: 1.04 }}
                                        whileTap={{ scale: 0.96 }}
                                        className="btn btn-primary rounded-pill px-4 fw-bold shadow-sm"
                                        onClick={() => scrollToSection('contacto')}
                                    >
                                        Solicitar Demo de libClass
                                    </motion.button>
                                </div>
                                <div className="col-lg-6">
                                    <motion.div whileHover={{ scale: 1.02 }} transition={{ type: 'spring', stiffness: 200 }}>
                                        <img src={dashboardMockup} alt="Dashboard UTP libClass" className="img-fluid rounded-4 shadow border" />
                                    </motion.div>
                                </div>
                            </motion.div>
                        )}

                        {activeTab === 'kodeca' && (
                            <motion.div
                                key="tab-kodeca"
                                initial={{ opacity: 0, y: 18 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -18 }}
                                transition={{ duration: 0.28 }}
                                className="row align-items-center g-4 pt-3"
                            >
                                <div className="col-lg-6 pe-lg-4">
                                    <div className="d-flex align-items-center mb-2">
                                        <img src={logoKodeca} alt="Kódeca" style={{ height: '34px' }} className="me-2" />
                                        <span className="badge bg-success bg-opacity-10 text-success fw-bold">Admisión y Finanzas</span>
                                    </div>
                                    <h3 className="fw-bold mb-3">Elimina las filas de matrícula y automatiza la cobranza</h3>
                                    <p className="text-muted mb-4">
                                        Moderniza la gestión financiera del establecimiento con recaudación digital 24/7 y conciliación automática.
                                    </p>
                                    <ul className="list-unstyled mb-4">
                                        <li className="mb-3 d-flex">
                                            <i className="bi bi-file-earmark-check-fill text-success me-3 fs-5"></i>
                                            <span><strong>Matrículas 100% Online:</strong> Fichas digitales, contratos y validación inmediata sin papeleo presencial.</span>
                                        </li>
                                        <li className="mb-3 d-flex">
                                            <i className="bi bi-credit-card-2-front-fill text-success me-3 fs-5"></i>
                                            <span><strong>Pagos Integrados:</strong> Recaudación directa con Mercado Pago y Webpay desde el celular del apoderado.</span>
                                        </li>
                                        <li className="d-flex">
                                            <i className="bi bi-pie-chart-fill text-success me-3 fs-5"></i>
                                            <span><strong>Control de Morosidad y Becas:</strong> Visibilidad exacta de aranceles, descuentos y proyección de caja.</span>
                                        </li>
                                    </ul>
                                    <motion.button
                                        whileHover={{ scale: 1.04 }}
                                        whileTap={{ scale: 0.96 }}
                                        className="btn btn-success rounded-pill px-4 fw-bold shadow-sm"
                                        onClick={() => scrollToSection('contacto')}
                                    >
                                        Solicitar Demo de Kódeca
                                    </motion.button>
                                </div>
                                <div className="col-lg-6">
                                    <motion.div whileHover={{ scale: 1.02 }} transition={{ type: 'spring', stiffness: 200 }}>
                                        <img src={kodecaMockup || dashboardMockup} alt="Dashboard Financiero Kódeca" className="img-fluid rounded-4 shadow border" style={{ filter: kodecaMockup ? 'none' : 'hue-rotate(150deg)' }} />
                                    </motion.div>
                                </div>
                            </motion.div>
                        )}

                        {activeTab === 'lite' && (
                            <motion.div
                                key="tab-lite"
                                initial={{ opacity: 0, y: 18 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -18 }}
                                transition={{ duration: 0.28 }}
                                className="row align-items-center g-4 pt-3"
                            >
                                <div className="col-lg-6 pe-lg-4">
                                    <span className="badge bg-warning text-dark px-3 py-2 rounded-pill mb-2 fw-bold">
                                        <i className="bi bi-gift-fill me-1"></i> 5 Créditos Gratis al Registrarte
                                    </span>
                                    <h3 className="fw-bold mb-3">Prepara tu clase y su evaluación en menos de 2 minutos</h3>
                                    <p className="text-muted mb-4">
                                        ¿Tu colegio aún no contrata libClass? Usa nuestra IA pedagógica de forma individual hoy mismo, sin instalaciones ni contratos institucionales.
                                    </p>
                                    <ul className="list-unstyled mb-4">
                                        <li className="mb-3 d-flex">
                                            <i className="bi bi-easel2-fill text-primary me-3 fs-5"></i>
                                            <span><strong>Presentaciones PowerPoint (.PPTX):</strong> Láminas editables con objetivos, ejemplos paso a paso y notas del orador.</span>
                                        </li>
                                        <li className="mb-3 d-flex">
                                            <i className="bi bi-magic text-primary me-3 fs-5"></i>
                                            <span><strong>Guías y Pruebas con IA:</strong> Ejercicios alineados al currículum con soporte matemático y respuestas listas.</span>
                                        </li>
                                        <li className="d-flex">
                                            <i className="bi bi-phone-fill text-primary me-3 fs-5"></i>
                                            <span><strong>PDF o Evaluación en Vivo:</strong> Imprime o comparte un PIN para que tus estudiantes respondan desde su teléfono.</span>
                                        </li>
                                    </ul>
                                    <motion.a
                                        whileHover={{ scale: 1.04 }}
                                        whileTap={{ scale: 0.96 }}
                                        href="https://libclass.cl/lite/login"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="btn btn-warning text-dark rounded-pill px-4 py-2 fw-bold shadow-sm"
                                    >
                                        Crear Cuenta Gratis en libClass LITE <i className="bi bi-arrow-right ms-1"></i>
                                    </motion.a>
                                </div>
                                <div className="col-lg-6">
                                    <div className="bg-light p-4 rounded-4 border shadow-sm">
                                        <h6 className="fw-bold text-primary mb-3">Flujo rápido en 3 pasos:</h6>
                                        {[
                                            { num: '1', badgeClass: 'bg-primary', title: 'Crea tu PPT diario (1 crédito)', desc: 'Descarga el PowerPoint listo para proyectar en tu sala.' },
                                            { num: '2', badgeClass: 'bg-success', title: 'Genera la Guía o Prueba (2 créditos)', desc: 'Con alternativas, desarrollo y pauta de corrección automática.' },
                                            { num: '3', badgeClass: 'bg-warning text-dark', title: 'Ahorra horas cada semana', desc: 'Resultados instantáneos sin corregir pilas de papel el fin de semana.' }
                                        ].map((step, i) => (
                                            <motion.div
                                                key={step.num}
                                                initial={{ opacity: 0, x: 20 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                transition={{ delay: i * 0.12 }}
                                                whileHover={{ x: 6 }}
                                                className={`d-flex align-items-start bg-white p-3 rounded-3 border ${i < 2 ? 'mb-3' : ''}`}
                                            >
                                                <span className={`badge ${step.badgeClass} rounded-circle me-3 p-2`}>{step.num}</span>
                                                <div>
                                                    <strong className="small d-block">{step.title}</strong>
                                                    <span className="text-muted" style={{ fontSize: '12px' }}>{step.desc}</span>
                                                </div>
                                            </motion.div>
                                        ))}
                                    </div>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {/* BARRA DE SINERGIA CON CONECTOR ANIMADO */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="mt-5 p-3 p-md-4 rounded-4 text-white d-flex flex-column flex-lg-row align-items-center justify-content-between gap-3 shadow"
                        style={{ background: 'linear-gradient(90deg, #0f172a 0%, #1e3a8a 100%)' }}
                    >
                        <div className="d-flex align-items-center gap-3 flex-wrap justify-content-center justify-content-lg-start">
                            <motion.span
                                animate={{ scale: [1, 1.07, 1] }}
                                transition={{ repeat: Infinity, duration: 2.2 }}
                                className="badge bg-warning text-dark fw-bold px-3 py-2 rounded-pill"
                            >
                                SINERGIA TOTAL
                            </motion.span>
                            <span className="small mb-0">
                                <strong>1. Matrícula y pago en Kódeca</strong>
                                <motion.i
                                    animate={{ x: [0, 6, 0] }}
                                    transition={{ repeat: Infinity, duration: 1.4, ease: 'easeInOut' }}
                                    className="bi bi-arrow-right text-info mx-2 d-inline-block"
                                />
                                <strong>2. Alumno habilitado al instante en la lista de libClass.</strong> Cero doble digitación.
                            </span>
                        </div>
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="btn btn-outline-light btn-sm rounded-pill px-3 fw-bold flex-shrink-0"
                            onClick={() => scrollToSection('contacto')}
                        >
                            Cotizar Pack Ecosistema
                        </motion.button>
                    </motion.div>
                </div>
            </section>

            {/* 4. DIFERENCIADORES EXCLUSIVOS (CASCADA + ELEVACIÓN TÁCTIL) */}
            <section id="diferenciadores" className="py-5" style={{ backgroundColor: '#f0f4fc' }}>
                <div className="container py-3">
                    <motion.div
                        className="text-center mb-4"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <span className="badge bg-primary bg-opacity-10 text-primary px-3 py-2 rounded-pill mb-2 fw-bold">
                            <i className="bi bi-stars me-1"></i> Ventaja Competitiva Real
                        </span>
                        <h2 className="fw-bold text-dark">Tecnología que ningún otro libro de clases tiene</h2>
                    </motion.div>

                    <motion.div
                        className="row g-4"
                        variants={staggerContainer}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.15 }}
                    >
                        {[
                            {
                                icon: 'bi-person-vcard-fill',
                                color: 'primary',
                                badge: 'NUEVO · UTP',
                                title: 'Expediente 360° y Actas Decreto 67',
                                desc: 'Detecta automáticamente alumnos en riesgo de repitencia cruzando notas y asistencia (<85%), analiza su curva evolutiva y redacta el acta formal de entrevista con el apoderado lista para firma.'
                            },
                            {
                                icon: 'bi-universal-access-circle',
                                color: 'success',
                                badge: 'INCLUSIÓN PIE / DUA',
                                title: 'Evaluaciones y Clases desde tus Hitos',
                                desc: 'Genera presentaciones PPTX, guías y pruebas conectadas a tu propia planificación, con auditoría de accesibilidad cognitiva para estudiantes PIE y pauta de corrección.'
                            },
                            {
                                icon: 'bi-calendar3',
                                color: 'primary',
                                badge: 'OPTIMIZACIÓN IA',
                                title: 'Motor de Horarios Institucionales',
                                desc: 'Resuelve el cuadre horario de marzo en segundos distribuyendo bloques, salas y disponibilidad de docentes con horas compartidas sin un solo tope.'
                            },
                            {
                                icon: 'bi-bus-front-fill',
                                color: 'warning',
                                badge: 'SEGURIDAD ESCOLAR',
                                title: 'Seguimiento GPS de Furgones',
                                desc: 'Trazabilidad en tiempo real del transporte escolar para que inspectoría y apoderados sepan exactamente cuándo sube y baja cada estudiante.'
                            }
                        ].map((item, idx) => (
                            <motion.div className="col-md-6" key={idx} variants={fadeUpItem}>
                                <motion.div
                                    whileHover={{ y: -6, boxShadow: '0 14px 30px rgba(15, 23, 42, 0.08)' }}
                                    transition={{ type: 'spring', stiffness: 250, damping: 20 }}
                                    className="card h-100 border-0 shadow-sm rounded-4 p-4 bg-white"
                                >
                                    <div className="d-flex justify-content-between align-items-start mb-3">
                                        <div className={`bg-${item.color} bg-opacity-10 rounded-3 d-flex align-items-center justify-content-center`} style={{ width: '50px', height: '50px' }}>
                                            <i className={`bi ${item.icon} fs-4 text-${item.color === 'warning' ? 'dark' : item.color}`}></i>
                                        </div>
                                        <span className="badge bg-light text-secondary border">{item.badge}</span>
                                    </div>
                                    <h5 className="fw-bold text-dark mb-2">{item.title}</h5>
                                    <p className="text-muted small mb-0" style={{ lineHeight: '1.6' }}>{item.desc}</p>
                                </motion.div>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* 5. NORMATIVA SUPERINTENDENCIA + RESPALDO */}
            <section id="cumplimiento" className="py-5 bg-white border-top">
                <div className="container py-3">
                    <motion.div
                        className="text-center mb-4"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <span className="badge bg-success bg-opacity-10 text-success px-3 py-2 rounded-pill mb-2 fw-bold">
                            <i className="bi bi-shield-check me-1"></i> Cumplimiento y Soporte Cercano
                        </span>
                        <h2 className="fw-bold text-dark">Blindados ante fiscalizaciones de la Superintendencia</h2>
                    </motion.div>

                    <motion.div
                        className="row g-3 mb-4"
                        variants={staggerContainer}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.2 }}
                    >
                        {[
                            { icon: 'bi-fingerprint', title: 'Circular N°30 e Historial Inmutable', desc: 'Cierre de actas con firma electrónica avanzada (MFA) y huella criptográfica inviolable.' },
                            { icon: 'bi-shield-exclamation', title: 'Auditoría de Cambios UTP', desc: 'Trazabilidad completa de modificaciones de notas con justificación pedagógica y autorización UTP.' },
                            { icon: 'bi-clipboard2-check-fill', title: 'Trazabilidad Decreto 67', desc: 'Respaldo formal de evaluaciones formativas, sumativas y seguimiento de entrevistas con apoderados.' }
                        ].map((norm, i) => (
                            <motion.div className="col-md-4" key={i} variants={fadeUpItem}>
                                <motion.div
                                    whileHover={{ y: -4 }}
                                    className="p-3 rounded-4 bg-light border h-100 d-flex align-items-start gap-3"
                                >
                                    <i className={`bi ${norm.icon} fs-3 text-primary mt-1`}></i>
                                    <div>
                                        <h6 className="fw-bold mb-1">{norm.title}</h6>
                                        <p className="text-muted small mb-0">{norm.desc}</p>
                                    </div>
                                </motion.div>
                            </motion.div>
                        ))}
                    </motion.div>

                    {/* Banda de identidad y soporte humano */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.98 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="p-4 rounded-4 bg-primary bg-opacity-10 border border-primary border-opacity-25 d-flex flex-column flex-md-row align-items-center justify-content-between gap-3"
                    >
                        <div>
                            <span className="fw-bold text-primary d-block mb-1">
                                <i className="bi bi-geo-alt-fill me-1"></i> Desde Puerto Varas para todo Chile · Soporte Humano Directo
                            </span>
                            <small className="text-dark">
                                Acompañamos la puesta en marcha de tu colegio sin bots interminables y con infraestructura Cloud de estándar bancario.
                            </small>
                        </div>
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="btn btn-primary rounded-pill px-4 fw-bold flex-shrink-0"
                            onClick={() => scrollToSection('contacto')}
                        >
                            Hablar con un Asesor
                        </motion.button>
                    </motion.div>
                </div>
            </section>

            {/* 6. FOOTER Y CONTACTO */}
            <footer id="contacto" className="text-white pt-5 pb-3" style={{ backgroundColor: '#0f172a' }}>
                <div className="container">
                    <div className="row justify-content-between mb-4">
                        <div className="col-lg-5 mb-4 mb-lg-0 text-center text-md-start">
                            <div className="mb-3 d-inline-block bg-white p-2 rounded-4 shadow-sm">
                                <img src={logoPrincipal} alt="Logo Tu Colegio Digital" style={{ height: '60px', width: 'auto' }} />
                            </div>
                            <p className="text-white-50 mb-3">Transformando la gestión académica y financiera de los colegios en Chile.</p>
                            <p className="text-white-50 small mb-1"><i className="bi bi-envelope me-2"></i> contacto@tucolegiodigital.cl</p>
                            <p className="text-white-50 small"><i className="bi bi-geo-alt me-2"></i> Puerto Varas, Región de Los Lagos</p>
                        </div>
                        <div className="col-lg-5">
                            <h5 className="fw-bold mb-3 text-center text-md-start">Agenda tu Demo Gratuita</h5>
                            {sent ? (
                                <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="alert alert-success border-0 p-4 rounded-4 shadow-sm">
                                    <i className="bi bi-check-circle-fill me-2 fs-5"></i>
                                    ¡Mensaje enviado con éxito! Nos contactaremos pronto con tu institución.
                                </motion.div>
                            ) : (
                                <form ref={form} onSubmit={sendEmail} className="bg-dark p-4 rounded-4 shadow-sm border border-secondary">
                                    <div className="mb-3">
                                        <label className="form-label small fw-bold text-white-50">Nombre de la Institución</label>
                                        <input type="text" name="institucion" className="form-control bg-transparent text-white border-secondary" placeholder="Ej: Colegio San José" required />
                                    </div>
                                    <div className="mb-3">
                                        <label className="form-label small fw-bold text-white-50">Correo Electrónico de Contacto</label>
                                        <input type="email" name="email" className="form-control bg-transparent text-white border-secondary" placeholder="nombre@colegio.cl" required />
                                    </div>
                                    <div className="mb-3">
                                        <label className="form-label small fw-bold text-white-50">¿En qué podemos ayudarte?</label>
                                        <textarea name="mensaje" className="form-control bg-transparent text-white border-secondary" placeholder="Nos gustaría conocer libClass, Kódeca o el panel UTP..." rows="3" required></textarea>
                                    </div>
                                    <motion.button
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                        type="submit"
                                        disabled={loading}
                                        className="btn btn-primary w-100 fw-bold py-2 shadow-sm"
                                    >
                                        {loading && <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>}
                                        {loading ? 'Enviando...' : 'Solicitar Información'}
                                    </motion.button>
                                </form>
                            )}
                        </div>
                    </div>
                    <div className="text-center border-top border-secondary pt-3 text-white-50 small">
                        <p className="mb-0">&copy; {new Date().getFullYear()} Asesorías Informáticas Cristian Sánchez E.I.R.L. Todos los derechos reservados.</p>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default LandingPage;