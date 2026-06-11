'use client'

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import styles from './page.module.css';
import { createBookingAction, BookingData, BookingResponse } from './actions/booking';

// --- TIPOS ---
interface Barber {
  id: string;
  name: string;
  role: string;
  rating: number;
  reviews: number;
  image: string;
  desc: string;
}

interface Service {
  id: string;
  name: string;
  price: number;
  duration: number;
  desc: string;
}

interface Testimonial {
  id: string;
  name: string;
  service: string;
  rating: number;
  text: string;
}

// --- DATOS MOCK PREMIUM ---
const BARBEROS: Barber[] = [
  {
    id: 'carlos',
    name: 'Carlos Valdivieso',
    role: 'Barbero Clásico',
    rating: 4.9,
    reviews: 142,
    image: '/images/barber_carlos.png',
    desc: 'Especialista en afeitado a navaja tradicional, arreglos de barba con ritual de toalla caliente y cortes clásicos elegantes.'
  },
  {
    id: 'marcus',
    name: 'Marcus Vance',
    role: 'Estilista Moderno',
    rating: 4.8,
    reviews: 198,
    image: '/images/barber_marcus.png',
    desc: 'Experto en degradados (fade), cortes urbanos desestructurados, texturizados y las últimas tendencias globales de la moda masculina.'
  },
  {
    id: 'sofia',
    name: 'Sofia Navarro',
    role: 'Estilista & Color',
    rating: 5.0,
    reviews: 87,
    image: '/images/barber_sofia.png',
    desc: 'Especialista en coloración masculina, tratamientos capilares avanzados, diseño de cortes modernos y perfilados meticulosos de contorno.'
  }
];

const SERVICIOS: Record<string, Service[]> = {
  cortes: [
    {
      id: 'corte-clasico',
      name: 'Corte Clásico Premium',
      price: 25,
      duration: 30,
      desc: 'Corte tradicional realizado a tijera y máquina, lavado con masaje capilar relajante, peinado y acabado con productos de fijación premium.'
    },
    {
      id: 'corte-fade',
      name: 'Corte Degradado (Fade) de Precisión',
      price: 30,
      duration: 45,
      desc: 'Corte técnico de alta precisión con desvanecido gradual impecable desde la piel. Incluye lavado purificante y peinado especializado.'
    }
  ],
  barba: [
    {
      id: 'arreglo-barba',
      name: 'Arreglo de Barba Tradicional',
      price: 20,
      duration: 30,
      desc: 'Perfilado de barba a navaja con ritual de doble toalla caliente aromatizada, aceites esenciales hidratantes y masaje facial estimulante.'
    },
    {
      id: 'afeitado-navaja',
      name: 'Afeitado Completo Ritual',
      price: 25,
      duration: 40,
      desc: 'Experiencia clásica de afeitado apurado con navaja libre, espuma caliente batida a mano, bálsamo calmante y toalla fría de cierre de poros.'
    }
  ],
  combos: [
    {
      id: 'combo-grooming',
      name: 'Combo The Grooming Club',
      price: 45,
      duration: 60,
      desc: 'Nuestra experiencia insignia. Combina el Corte de precisión (Clásico o Fade) con el Arreglo de Barba Tradicional y ritual de toalla caliente.'
    },
    {
      id: 'combo-vip',
      name: 'Experiencia VIP Gold',
      price: 65,
      duration: 90,
      desc: 'Tratamiento completo de lujo: Corte premium, ritual de barba completo, lavado con mascarilla hidratante, exfoliación facial de carbón activo y bebida premium.'
    }
  ]
};

const TESTIMONIOS: Testimonial[] = [
  {
    id: '1',
    name: 'Alejandro M.',
    service: 'Corte Degradado (Fade)',
    rating: 5,
    text: 'El mejor degradado que me han hecho en Madrid. Marcus tiene una precisión de cirujano. El local y la música te hacen sentir en un club exclusivo de caballeros.'
  },
  {
    id: '2',
    name: 'Roberto S.',
    service: 'Combo The Grooming Club',
    rating: 5,
    text: 'El ritual de barba de Carlos es de otro mundo. Las toallas calientes con olor a eucalipto son una experiencia ultra relajante. Servicio e higiene de 10.'
  },
  {
    id: '3',
    name: 'Javier T.',
    service: 'Experiencia VIP Gold',
    rating: 5,
    text: 'Sofía es espectacular. Le pedí un cambio de look y me recomendó un corte que me queda increíble. El tratamiento facial y el trato VIP valen cada céntimo.'
  }
];

// --- COMPONENTES ICONOS SVG ---
const StarIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
  </svg>
);

const ClockIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </svg>
);

const CheckIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

export default function Home() {
  const [headerScrolled, setHeaderScrolled] = useState(false);
  const [activeTab, setActiveTab] = useState<'cortes' | 'barba' | 'combos'>('cortes');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Estados del modal de reserva
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [bookingStep, setBookingStep] = useState(1);
  const [selectedBarber, setSelectedBarber] = useState<Barber | null>(null);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  
  // Calendario
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string | null>(null);
  const [disabledSlots, setDisabledSlots] = useState<string[]>([]);
  
  // Formulario y carga
  const [clientData, setClientData] = useState({ name: '', phone: '', email: '' });
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [isProcessing, setIsProcessing] = useState(false);
  const [bookingResult, setBookingResult] = useState<BookingResponse | null>(null);

  // Escuchar scroll para cambiar el fondo del header
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setHeaderScrolled(true);
      } else {
        setHeaderScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Generar slots ocupados de manera determinista según la fecha para simular disponibilidad
  useEffect(() => {
    if (selectedDate) {
      // Mock de slots ocupados: por ejemplo, desactivamos algunas horas según el día de la semana
      const day = selectedDate.getDay();
      const slots = ['09:30', '11:00', '12:30', '13:30', '16:30', '17:30', '19:00', '20:00'];
      
      // Desactivamos horas aleatoriamente
      const randomDisabled = slots.filter((_, idx) => (day + idx) % 3 === 0);
      setDisabledSlots(randomDisabled);
      setSelectedTimeSlot(null); // Reset hora al cambiar de día
    }
  }, [selectedDate]);

  const openBooking = (barber: Barber | null = null, service: Service | null = null) => {
    setSelectedBarber(barber);
    setSelectedService(service);
    setBookingStep(barber ? 2 : 1);
    setSelectedDate(null);
    setSelectedTimeSlot(null);
    setClientData({ name: '', phone: '', email: '' });
    setFormErrors({});
    setBookingResult(null);
    setIsModalOpen(true);
  };

  const closeBooking = () => {
    setIsModalOpen(false);
  };

  const nextStep = () => {
    if (bookingStep < 4) {
      setBookingStep(prev => prev + 1);
    }
  };

  const prevStep = () => {
    if (bookingStep > 1) {
      setBookingStep(prev => prev - 1);
    }
  };

  // --- LOGICA DE CALENDARIO ---
  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDayIndex = new Date(year, month, 1).getDay(); // 0 (Dom) a 6 (Sab)
    const totalDays = new Date(year, month + 1, 0).getDate();
    
    // Convertir primer día a index comenzando por lunes (0: Lun, 6: Dom)
    const adjustedFirstDayIndex = firstDayIndex === 0 ? 6 : firstDayIndex - 1;
    
    return { adjustedFirstDayIndex, totalDays };
  };

  const handleMonthChange = (direction: 'prev' | 'next') => {
    setCurrentDate(prev => {
      const newDate = new Date(prev.getFullYear(), prev.getMonth() + (direction === 'next' ? 1 : -1), 1);
      return newDate;
    });
  };

  const renderCalendarDays = () => {
    const { adjustedFirstDayIndex, totalDays } = getDaysInMonth(currentDate);
    const days = [];
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // Días vacíos del mes anterior
    for (let i = 0; i < adjustedFirstDayIndex; i++) {
      days.push(<div key={`empty-${i}`} className={styles.calendarDayEmpty} />);
    }

    // Días del mes actual
    for (let dayNum = 1; dayNum <= totalDays; dayNum++) {
      const dateOption = new Date(currentDate.getFullYear(), currentDate.getMonth(), dayNum);
      const isPast = dateOption.getTime() < today.getTime();
      const isSunday = dateOption.getDay() === 0; // Desactivar domingos (barbería cerrada)
      const isDisabled = isPast || isSunday;
      
      const isSelected = selectedDate && 
        selectedDate.getDate() === dayNum && 
        selectedDate.getMonth() === currentDate.getMonth() && 
        selectedDate.getFullYear() === currentDate.getFullYear();

      days.push(
        <button
          key={`day-${dayNum}`}
          disabled={isDisabled}
          className={`${styles.calendarDay} ${isDisabled ? styles.calendarDayDisabled : ''} ${isSelected ? styles.calendarDaySelected : ''}`}
          onClick={() => setSelectedDate(dateOption)}
          type="button"
        >
          {dayNum}
        </button>
      );
    }

    return days;
  };

  const monthsEs = [
    'enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio',
    'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'
  ];

  // --- HORAS MOCK ---
  const TIME_SLOTS = [
    '09:30', '10:00', '10:30', '11:00', '11:13', '11:30', '12:00', '12:30', '13:00', '13:30',
    '16:00', '16:30', '17:00', '17:30', '18:00', '18:30', '19:00', '19:30', '20:00'
  ];

  // --- SUBMIT RESERVA ---
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setClientData(prev => ({ ...prev, [name]: value }));
    if (formErrors[name]) {
      setFormErrors(prev => {
        const updated = { ...prev };
        delete updated[name];
        return updated;
      });
    }
  };

  const handleBookingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedBarber || !selectedService || !selectedDate || !selectedTimeSlot) return;

    setIsProcessing(true);
    setFormErrors({});

    // Preparar objeto de envío
    const formattedDate = `${selectedDate.getFullYear()}-${String(selectedDate.getMonth() + 1).padStart(2, '0')}-${String(selectedDate.getDate()).padStart(2, '0')}`;
    
    const payload: BookingData = {
      barberId: selectedBarber.id,
      barberName: selectedBarber.name,
      serviceId: selectedService.id,
      serviceName: selectedService.name,
      servicePrice: selectedService.price,
      serviceDuration: selectedService.duration,
      date: formattedDate,
      timeSlot: selectedTimeSlot,
      clientName: clientData.name,
      clientPhone: clientData.phone,
      clientEmail: clientData.email,
    };

    try {
      const response = await createBookingAction(payload);
      setBookingResult(response);
      if (response.success) {
        setBookingStep(5); // Ir al ticket de éxito
      } else if (response.errors) {
        setFormErrors(response.errors);
      }
    } catch (err) {
      console.error(err);
      setFormErrors({ general: 'Ocurrió un error inesperado al procesar la cita. Inténtalo de nuevo.' });
    } finally {
      setIsProcessing(false);
    }
  };

  // Descargar archivo .ics
  const downloadIcs = () => {
    if (!bookingResult?.icsContent || !bookingResult?.bookingId) return;

    const blob = new Blob([bookingResult.icsContent], { type: 'text/calendar;charset=utf-8' });
    const link = document.createElement('a');
    link.href = window.URL.createObjectURL(blob);
    link.setAttribute('download', `cita-${bookingResult.bookingId}.ics`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className={styles.page}>
      {/* --- HEADER --- */}
      <header className={`${styles.header} ${headerScrolled ? styles.headerScrolled : ''}`}>
        <div className={styles.logo} onClick={() => window.scrollTo(0, 0)}>
          THE GROOMING CLUB<span className={styles.logoDot}>.</span>
        </div>
        <nav className={`${styles.nav} ${isMenuOpen ? styles.navOpen : ''}`}>
          <a href="#services" className={styles.navLink} onClick={() => setIsMenuOpen(false)}>Servicios</a>
          <a href="#team" className={styles.navLink} onClick={() => setIsMenuOpen(false)}>Equipo</a>
          <a href="#gallery" className={styles.navLink} onClick={() => setIsMenuOpen(false)}>Galería</a>
          <a href="#testimonials" className={styles.navLink} onClick={() => setIsMenuOpen(false)}>Testimonios</a>
          <a href="#info" className={styles.navLink} onClick={() => setIsMenuOpen(false)}>Horarios & Ubicación</a>
        </nav>
        <button className="gold-button styles.headerBtn" onClick={() => openBooking(null, null)}>
          Reservar Cita
        </button>
        <button className={styles.menuToggle} onClick={() => setIsMenuOpen(prev => !prev)}>
          {isMenuOpen ? '✕' : '☰'}
        </button>
      </header>

      {/* --- HERO SECTION --- */}
      <section className={styles.hero}>
        {/* Subtle glow layers and grid pattern for ultimate premium atmosphere */}
        <div className={styles.heroOverlayGrid}></div>
        <div className={styles.heroGlowCircle1}></div>
        <div className={styles.heroGlowCircle2}></div>

        <div className={styles.heroContainer}>
          {/* Left Column: Premium Value Pitch */}
          <div className={styles.heroLeft}>
            <div className={styles.badgePremium}>
              <span className={styles.badgeStar}>★</span> Club de Miembros Exclusivo • Madrid
            </div>
            
            <h1 className={styles.heroTitle}>
              Donde el arte del <br />
              cuidado capilar <br />
              se convierte en <span className="gold-gradient-text">leyenda</span>
            </h1>
            
            <p className={styles.heroText}>
              Diseñado para caballeros que aprecian los detalles minuciosos, la calidad suprema y el trato de primera clase en un ambiente industrial clásico.
            </p>

            {/* Quick check features */}
            <div className={styles.heroFeatures}>
              <div className={styles.heroFeatureItem}>
                <span className={styles.featureIcon}><CheckIcon size={14} /></span>
                <span>Ritual de Toalla Caliente</span>
              </div>
              <div className={styles.heroFeatureItem}>
                <span className={styles.featureIcon}><CheckIcon size={14} /></span>
                <span>Bebida Premium de Cortesía</span>
              </div>
              <div className={styles.heroFeatureItem}>
                <span className={styles.featureIcon}><CheckIcon size={14} /></span>
                <span>Estudio de Visagismo</span>
              </div>
            </div>
            
            <div className={styles.heroActions}>
              <button className="gold-button" onClick={() => openBooking(null, null)}>
                Reservar Cita Online
              </button>
              <a href="#services" className="outline-button">
                Explorar Servicios
              </a>
            </div>

            {/* Credibility Stats */}
            <div className={styles.heroMetrics}>
              <div className={styles.metricItem}>
                <div className={styles.metricValue}>
                  4.9<span className={styles.metricStar}>★</span>
                </div>
                <div className={styles.metricLabel}>140+ Reseñas Google</div>
              </div>
              <div className={styles.metricDivider}></div>
              <div className={styles.metricItem}>
                <div className={styles.metricValue}>100%</div>
                <div className={styles.metricLabel}>Satisfacción</div>
              </div>
              <div className={styles.metricDivider}></div>
              <div className={styles.metricItem}>
                <div className={styles.metricValue}>3</div>
                <div className={styles.metricLabel}>Barberos de Élite</div>
              </div>
            </div>
          </div>

          {/* Right Column: Floating layered UI cards over gold-framed image */}
          <div className={styles.heroRight}>
            <div className={styles.heroImageComposition}>
              <div className={styles.heroFrame}></div>
              <div className={styles.heroImageWrapperMain}>
                <Image 
                  src="/images/hero_bg.png" 
                  alt="The Grooming Club Studio" 
                  fill
                  priority
                  className={styles.heroImgMain}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>

              {/* Floating Live Slots Card */}
              <div className={`${styles.floatingGlassCard} glass-effect`}>
                <div className={styles.glassHeader}>
                  <div className={styles.glassPulse}></div>
                  <span className={styles.glassStatus}>Citas Libres Hoy</span>
                </div>
                <div className={styles.glassBody}>
                  <div className={styles.glassTimeItem}>
                    <strong>16:30 h</strong>
                    <span>Carlos V.</span>
                  </div>
                  <div className={styles.glassTimeItem}>
                    <strong>18:00 h</strong>
                    <span>Marcus V.</span>
                  </div>
                </div>
                <button className={styles.glassQuickBookBtn} onClick={() => openBooking(null, null)}>
                  Reservar Hueco ➔
                </button>
              </div>

              {/* Floating Top-Rated Barber Card */}
              <div className={`${styles.floatingBarberCard} glass-effect`}>
                <div className={styles.floatingBarberAvatar}>
                  <Image 
                    src="/images/barber_carlos.png" 
                    alt="Carlos Valdivieso" 
                    fill 
                    sizes="40px"
                  />
                </div>
                <div className={styles.floatingBarberInfo}>
                  <div className={styles.floatingBarberName}>Carlos Valdivieso</div>
                  <div className={styles.floatingBarberRating}>★ 5.0 Excelente</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* --- SERVICIOS --- */}
      <section id="services" className={`${styles.section} ${styles.services}`}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionSubtitle}>Nuestra Carta de Servicios</span>
          <h2 className={styles.sectionTitle}>Cuidado capilar de precisión y afeitados clásicos</h2>
          <p className={styles.sectionDesc}>
            Cada servicio incluye consulta de visagismo personalizada y masaje de lavado capilar de cortesía. Selecciona tu servicio para reservar.
          </p>
        </div>

        <div className={styles.tabs}>
          <button 
            className={`${styles.tabBtn} ${activeTab === 'cortes' ? styles.tabBtnActive : ''}`}
            onClick={() => setActiveTab('cortes')}
          >
            Cortes
          </button>
          <button 
            className={`${styles.tabBtn} ${activeTab === 'barba' ? styles.tabBtnActive : ''}`}
            onClick={() => setActiveTab('barba')}
          >
            Afeitado & Barba
          </button>
          <button 
            className={`${styles.tabBtn} ${activeTab === 'combos' ? styles.tabBtnActive : ''}`}
            onClick={() => setActiveTab('combos')}
          >
            Combos VIP
          </button>
        </div>

        <div className={styles.servicesGrid}>
          {activeTab === 'cortes' && SERVICIOS.cortes.map(service => (
            <div key={service.id} className={styles.serviceCard}>
              <div>
                <div className={styles.serviceCardHeader}>
                  <h3 className={styles.serviceName}>{service.name}</h3>
                  <span className={styles.servicePrice}>{service.price}€</span>
                </div>
                <p className={styles.serviceDesc}>{service.desc}</p>
              </div>
              <div className={styles.serviceCardFooter}>
                <div className={styles.serviceDuration}>
                  <ClockIcon />
                  <span>{service.duration} min</span>
                </div>
                <button className={styles.serviceBookBtn} onClick={() => openBooking(null, service)}>
                  Reservar Ahora ➔
                </button>
              </div>
            </div>
          ))}

          {activeTab === 'barba' && SERVICIOS.barba.map(service => (
            <div key={service.id} className={styles.serviceCard}>
              <div>
                <div className={styles.serviceCardHeader}>
                  <h3 className={styles.serviceName}>{service.name}</h3>
                  <span className={styles.servicePrice}>{service.price}€</span>
                </div>
                <p className={styles.serviceDesc}>{service.desc}</p>
              </div>
              <div className={styles.serviceCardFooter}>
                <div className={styles.serviceDuration}>
                  <ClockIcon />
                  <span>{service.duration} min</span>
                </div>
                <button className={styles.serviceBookBtn} onClick={() => openBooking(null, service)}>
                  Reservar Ahora ➔
                </button>
              </div>
            </div>
          ))}

          {activeTab === 'combos' && SERVICIOS.combos.map(service => (
            <div key={service.id} className={styles.serviceCard}>
              <div>
                <div className={styles.serviceCardHeader}>
                  <h3 className={styles.serviceName}>{service.name}</h3>
                  <span className={styles.servicePrice}>{service.price}€</span>
                </div>
                <p className={styles.serviceDesc}>{service.desc}</p>
              </div>
              <div className={styles.serviceCardFooter}>
                <div className={styles.serviceDuration}>
                  <ClockIcon />
                  <span>{service.duration} min</span>
                </div>
                <button className={styles.serviceBookBtn} onClick={() => openBooking(null, service)}>
                  Reservar Ahora ➔
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* --- EQUIPO --- */}
      <section id="team" className={`${styles.section} ${styles.team}`}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionSubtitle}>Artesanos del Acero</span>
          <h2 className={styles.sectionTitle}>Conoce a nuestros barberos de élite</h2>
          <p className={styles.sectionDesc}>
            Profesionales altamente experimentados y comprometidos con el detalle perfecto. Reserva directamente con tu preferido.
          </p>
        </div>

        <div className={styles.teamGrid}>
          {BARBEROS.map(barber => (
            <div key={barber.id} className={styles.barberCard}>
              <div className={styles.barberImageWrapper}>
                <Image
                  src={barber.image}
                  alt={barber.name}
                  fill
                  className={styles.barberImage}
                  sizes="(max-width: 768px) 100vw, 33vw"
                  priority
                />
              </div>
              <div className={styles.barberInfo}>
                <h3 className={styles.barberName}>{barber.name}</h3>
                <span className={styles.barberRole}>{barber.role}</span>
                <div className={styles.barberRating}>
                  <StarIcon />
                  <strong>{barber.rating.toFixed(1)}</strong>
                  <span>({barber.reviews} reseñas)</span>
                </div>
                <p className={styles.sectionDesc} style={{ fontSize: '0.9rem', marginBottom: '1.5rem', minHeight: '65px' }}>
                  {barber.desc}
                </p>
                <button className="outline-button styles.barberBtn" onClick={() => openBooking(barber, null)}>
                  Reservar con {barber.name.split(' ')[0]}
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* --- GALERÍA --- */}
      <section id="gallery" className={`${styles.section} ${styles.gallery}`}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionSubtitle}>Portfolio & Estilo</span>
          <h2 className={styles.sectionTitle}>Galería de trabajos y ambientación</h2>
          <p className={styles.sectionDesc}>
            Un vistazo rápido a cortes reales y detalles arquitectónicos de nuestro espacio industrial en el centro urbano.
          </p>
        </div>

        <div className={styles.galleryGrid}>
          <div className={styles.galleryItem}>
            <Image
              src="/images/cut_classic.png"
              alt="Corte Clásico"
              fill
              className={styles.galleryImg}
              sizes="(max-width: 768px) 100vw, 33vw"
            />
            <div className={styles.galleryOverlay}>
              <span className={styles.galleryTag}>Corte</span>
              <h3 className={styles.galleryTitle}>Classic Side Part</h3>
              <div className={styles.galleryIcon}>➔</div>
            </div>
          </div>
          <div className={styles.galleryItem}>
            <Image
              src="/images/cut_fade.png"
              alt="Corte Degradado"
              fill
              className={styles.galleryImg}
              sizes="(max-width: 768px) 100vw, 33vw"
            />
            <div className={styles.galleryOverlay}>
              <span className={styles.galleryTag}>Estilo</span>
              <h3 className={styles.galleryTitle}>High Skin Fade</h3>
              <div className={styles.galleryIcon}>➔</div>
            </div>
          </div>
          <div className={styles.galleryItem}>
            <Image
              src="/images/beard_trim.png"
              alt="Cuidado de barba"
              fill
              className={styles.galleryImg}
              sizes="(max-width: 768px) 100vw, 33vw"
            />
            <div className={styles.galleryOverlay}>
              <span className={styles.galleryTag}>Ritual</span>
              <h3 className={styles.galleryTitle}>Perfilado con Navaja</h3>
              <div className={styles.galleryIcon}>➔</div>
            </div>
          </div>
        </div>
      </section>

      {/* --- TESTIMONIOS --- */}
      <section id="testimonials" className={`${styles.section} ${styles.testimonials}`}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionSubtitle}>Experiencias Club</span>
          <h2 className={styles.sectionTitle}>Lo que opinan nuestros caballeros</h2>
          <p className={styles.sectionDesc}>
            La satisfacción y comentarios de clientes asiduos avalan nuestra dedicación diaria por lograr el corte impecable.
          </p>
        </div>

        <div className={styles.testimonialGrid}>
          {TESTIMONIOS.map(test => (
            <div key={test.id} className={styles.testimonialCard}>
              <span className={styles.quoteIcon}>“</span>
              <div className={styles.stars}>
                {[...Array(test.rating)].map((_, i) => <StarIcon key={i} />)}
              </div>
              <p className={styles.testimonialText}>
                "{test.text}"
              </p>
              <div className={styles.clientInfo}>
                <div className={styles.clientInitials}>
                  {test.name.substring(0, 2)}
                </div>
                <div>
                  <h4 className={styles.clientName}>{test.name}</h4>
                  <span className={styles.clientService}>Servicio: {test.service}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* --- INFO / CONTACTO --- */}
      <section id="info" className={styles.infoSection}>
        <div className={styles.infoBlock}>
          <h3 className={styles.infoTitle}>Horarios de Apertura</h3>
          <ul className={styles.hoursList}>
            <li className={styles.hoursRow}>
              <span className={styles.hoursDay}>Lunes a Viernes</span>
              <span className={styles.hoursTime}>09:30 - 20:30</span>
            </li>
            <li className={styles.hoursRow}>
              <span className={styles.hoursDay}>Sábados</span>
              <span className={styles.hoursTime}>09:00 - 14:00</span>
            </li>
            <li className={styles.hoursRow}>
              <span className={styles.hoursDay}>Domingos</span>
              <span className={`${styles.hoursTime} ${styles.hoursClosed}`}>Cerrado</span>
            </li>
          </ul>
        </div>

        <div className={styles.infoBlock}>
          <h3 className={styles.infoTitle}>Dónde Encontrarnos</h3>
          <p className={styles.addressText}>
            Calle del Bronce 42, Zona Centro<br />
            28005 Madrid, España
          </p>
          <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer" className={styles.contactLink}>
            Ver en Google Maps ➔
          </a>
        </div>

        <div className={styles.infoBlock}>
          <h3 className={styles.infoTitle}>Contacto Rápido</h3>
          <p className={styles.addressText}>
            ¿Tienes alguna duda o quieres reservar para un grupo? Escríbenos o llámanos directamente.
          </p>
          <a href="tel:+34912345678" className={styles.contactLink}>
            +34 912 345 678
          </a>
          <a href="mailto:info@thegroomingclub.com" className={styles.contactLink}>
            info@thegroomingclub.com
          </a>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className={styles.footer}>
        <div className={styles.logo} style={{ fontSize: '1.2rem' }}>
          THE GROOMING CLUB<span className={styles.logoDot}>.</span>
        </div>
        <div className={styles.footerCopyright}>
          © {new Date().getFullYear()} The Grooming Club. Todos los derechos reservados.
        </div>
        <div className={styles.socials}>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className={styles.socialLink}>Instagram</a>
          <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className={styles.socialLink}>Facebook</a>
        </div>
      </footer>

      {/* --- MODAL WIZARD DE RESERVA --- */}
      {isModalOpen && (
        <div className={styles.modalOverlay} onClick={closeBooking}>
          <div className={styles.modal} onClick={e => e.stopPropagation()}>
            <button className={styles.modalClose} onClick={closeBooking}>✕</button>

            {/* HEADER DEL MODAL */}
            {bookingStep <= 4 && (
              <div className={styles.modalHeader}>
                <h3 className={styles.modalTitle}>
                  {bookingStep === 1 && 'Selecciona un Profesional'}
                  {bookingStep === 2 && 'Selecciona un Servicio'}
                  {bookingStep === 3 && 'Fecha y Hora de la Cita'}
                  {bookingStep === 4 && 'Detalles de Contacto'}
                </h3>
                <div className={styles.stepIndicator}>
                  <div className={`${styles.stepDot} ${bookingStep === 1 ? styles.stepDotActive : ''} ${bookingStep > 1 ? styles.stepDotCompleted : ''}`}>1</div>
                  <div className={`${styles.stepDot} ${bookingStep === 2 ? styles.stepDotActive : ''} ${bookingStep > 2 ? styles.stepDotCompleted : ''}`}>2</div>
                  <div className={`${styles.stepDot} ${bookingStep === 3 ? styles.stepDotActive : ''} ${bookingStep > 3 ? styles.stepDotCompleted : ''}`}>3</div>
                  <div className={`${styles.stepDot} ${bookingStep === 4 ? styles.stepDotActive : ''} ${bookingStep > 4 ? styles.stepDotCompleted : ''}`}>4</div>
                </div>
              </div>
            )}

            {/* BODY DEL MODAL */}
            <div className={styles.modalBody}>
              {/* PASO 1: BARBEROS */}
              {bookingStep === 1 && (
                <div className={styles.barberSelectGrid}>
                  <div 
                    className={`${styles.barberSelectItem} ${selectedBarber === null ? styles.barberSelectItemActive : ''}`}
                    onClick={() => setSelectedBarber(BARBEROS[0]) /* fallback automatico */}
                  >
                    <div className={styles.barberSelectIcon}>👤</div>
                    <span className={styles.barberSelectName}>Cualquier Barbero</span>
                    <span className={styles.barberSelectRole}>El primero disponible</span>
                  </div>

                  {BARBEROS.map(barber => (
                    <div 
                      key={barber.id}
                      className={`${styles.barberSelectItem} ${selectedBarber?.id === barber.id ? styles.barberSelectItemActive : ''}`}
                      onClick={() => setSelectedBarber(barber)}
                    >
                      <div className={styles.barberSelectAvatar}>
                        <Image
                          src={barber.image}
                          alt={barber.name}
                          fill
                          className={styles.barberSelectImg}
                          sizes="70px"
                        />
                      </div>
                      <span className={styles.barberSelectName}>{barber.name.split(' ')[0]}</span>
                      <span className={styles.barberSelectRole}>{barber.role}</span>
                    </div>
                  ))}
                </div>
              )}

              {/* PASO 2: SERVICIOS */}
              {bookingStep === 2 && (
                <div className={styles.serviceSelectGrid}>
                  {Object.values(SERVICIOS).flat().map(service => (
                    <div
                      key={service.id}
                      className={`${styles.serviceSelectItem} ${selectedService?.id === service.id ? styles.serviceSelectItemActive : ''}`}
                      onClick={() => setSelectedService(service)}
                    >
                      <div className={styles.serviceSelectInfo}>
                        <span className={styles.serviceSelectName}>{service.name}</span>
                        <div className={styles.serviceSelectMeta}>
                          <span>⏱ {service.duration} min</span>
                        </div>
                      </div>
                      <span className={styles.serviceSelectPrice}>{service.price}€</span>
                    </div>
                  ))}
                </div>
              )}

              {/* PASO 3: CALENDARIO Y SLOT HORAS */}
              {bookingStep === 3 && (
                <div className={styles.dateTimeContainer}>
                  <div className={styles.calendarContainer}>
                    <div className={styles.calendarHeader}>
                      <button className={styles.calendarNavBtn} onClick={() => handleMonthChange('prev')}>◀</button>
                      <span className={styles.calendarMonth}>
                        {monthsEs[currentDate.getMonth()]} {currentDate.getFullYear()}
                      </span>
                      <button className={styles.calendarNavBtn} onClick={() => handleMonthChange('next')}>▶</button>
                    </div>

                    <div className={styles.calendarGrid}>
                      <span className={styles.calendarDayName}>Lu</span>
                      <span className={styles.calendarDayName}>Ma</span>
                      <span className={styles.calendarDayName}>Mi</span>
                      <span className={styles.calendarDayName}>Ju</span>
                      <span className={styles.calendarDayName}>Vi</span>
                      <span className={styles.calendarDayName}>Sá</span>
                      <span className={styles.calendarDayName}>Do</span>
                      {renderCalendarDays()}
                    </div>
                  </div>

                  <div className={styles.slotsContainer}>
                    <h4 className={styles.slotsTitle}>
                      {selectedDate ? `Horas para el ${selectedDate.getDate()} de ${monthsEs[selectedDate.getMonth()]}` : 'Selecciona una fecha'}
                    </h4>
                    
                    {selectedDate ? (
                      <div className={styles.slotsGrid}>
                        {TIME_SLOTS.map(slot => {
                          const isDisabled = disabledSlots.includes(slot);
                          const isActive = selectedTimeSlot === slot;
                          return (
                            <button
                              key={slot}
                              type="button"
                              disabled={isDisabled}
                              className={`${styles.slotItem} ${isDisabled ? styles.slotItemDisabled : ''} ${isActive ? styles.slotItemActive : ''}`}
                              onClick={() => setSelectedTimeSlot(slot)}
                            >
                              {slot}
                            </button>
                          );
                        })}
                      </div>
                    ) : (
                      <p className={styles.sectionDesc} style={{ fontSize: '0.85rem' }}>
                        Por favor, haz clic en un día del calendario para cargar las horas de citas disponibles.
                      </p>
                    )}
                  </div>
                </div>
              )}

              {/* PASO 4: FORMULARIO Y RESUMEN */}
              {bookingStep === 4 && (
                <div>
                  {isProcessing ? (
                    <div className={styles.processingContainer}>
                      <div className={styles.spinner} />
                      <p style={{ fontWeight: 500, letterSpacing: '0.05em' }}>Procesando tu reserva...</p>
                      <p className={styles.sectionDesc} style={{ fontSize: '0.85rem' }}>Buscando un hueco con {selectedBarber?.name}...</p>
                    </div>
                  ) : (
                    <form onSubmit={handleBookingSubmit} className={styles.formGrid}>
                      <div className={styles.summaryBooking}>
                        <div className={styles.summaryRow}>
                          <span className={styles.summaryLabel}>Profesional</span>
                          <span className={styles.summaryVal}>{selectedBarber?.name}</span>
                        </div>
                        <div className={styles.summaryRow}>
                          <span className={styles.summaryLabel}>Servicio</span>
                          <span className={styles.summaryVal}>{selectedService?.name}</span>
                        </div>
                        <div className={styles.summaryRow}>
                          <span className={styles.summaryLabel}>Fecha y Hora</span>
                          <span className={styles.summaryVal}>
                            {selectedDate?.getDate()} de {selectedDate ? monthsEs[selectedDate.getMonth()] : ''} a las {selectedTimeSlot}
                          </span>
                        </div>
                        <div className={styles.summaryRow} style={{ borderTop: '1px dashed #222220', paddingTop: '0.6rem', marginTop: '0.2rem' }}>
                          <span className={styles.summaryLabel} style={{ fontWeight: 600, color: 'var(--text-primary)' }}>Total Estimado</span>
                          <span className={styles.summaryVal} style={{ color: 'var(--primary)', fontSize: '1.1rem' }}>{selectedService?.price}€</span>
                        </div>
                      </div>

                      <div className={styles.formGroup}>
                        <label className={styles.label} htmlFor="name">Nombre Completo</label>
                        <input
                          id="name"
                          type="text"
                          name="name"
                          required
                          placeholder="Ej. Juan Pérez"
                          value={clientData.name}
                          onChange={handleInputChange}
                          className={`${styles.input} ${formErrors.clientName ? styles.inputError : ''}`}
                        />
                        {formErrors.clientName && <span className={styles.errorText}>{formErrors.clientName}</span>}
                      </div>

                      <div className={styles.formGroup}>
                        <label className={styles.label} htmlFor="phone">Número de Teléfono</label>
                        <input
                          id="phone"
                          type="tel"
                          name="phone"
                          required
                          placeholder="Ej. +34 600 000 000"
                          value={clientData.phone}
                          onChange={handleInputChange}
                          className={`${styles.input} ${formErrors.clientPhone ? styles.inputError : ''}`}
                        />
                        {formErrors.clientPhone && <span className={styles.errorText}>{formErrors.clientPhone}</span>}
                      </div>

                      <div className={styles.formGroup}>
                        <label className={styles.label} htmlFor="email">Correo Electrónico</label>
                        <input
                          id="email"
                          type="email"
                          name="email"
                          required
                          placeholder="Ej. juan@correo.com"
                          value={clientData.email}
                          onChange={handleInputChange}
                          className={`${styles.input} ${formErrors.clientEmail ? styles.inputError : ''}`}
                        />
                        {formErrors.clientEmail && <span className={styles.errorText}>{formErrors.clientEmail}</span>}
                      </div>

                      {formErrors.general && <div className={styles.errorText} style={{ textAlign: 'center', marginTop: '0.5rem' }}>{formErrors.general}</div>}
                    </form>
                  )}
                </div>
              )}

              {/* PASO 5: ÉXITO & TICKET DIGITAL */}
              {bookingStep === 5 && bookingResult && (
                <div className={styles.successContainer}>
                  <div className={styles.successIcon}>✓</div>
                  <h3 className={styles.successTitle}>{bookingResult.message}</h3>
                  <p className={styles.successSubtitle}>
                    Tu cita se ha agendado correctamente en nuestro panel. A continuación se encuentra tu ticket de acceso y descarga.
                  </p>

                  <div className={styles.ticket}>
                    <div className={styles.ticketHeader}>
                      <h4 className={styles.ticketLogo}>THE GROOMING CLUB</h4>
                      <span className={styles.ticketId}>Reserva: {bookingResult.bookingId}</span>
                    </div>

                    <div className={styles.ticketBody}>
                      <div className={styles.ticketRow}>
                        <span className={styles.ticketLabel}>Cliente</span>
                        <span className={styles.ticketVal}>{clientData.name}</span>
                      </div>
                      <div className={styles.ticketRow}>
                        <span className={styles.ticketLabel}>Barbero</span>
                        <span className={styles.ticketVal}>{selectedBarber?.name}</span>
                      </div>
                      <div className={styles.ticketRow}>
                        <span className={styles.ticketLabel}>Fecha</span>
                        <span className={styles.ticketVal}>
                          {selectedDate?.getDate()} de {selectedDate ? monthsEs[selectedDate.getMonth()] : ''}, {selectedDate?.getFullYear()}
                        </span>
                      </div>
                      <div className={styles.ticketRow}>
                        <span className={styles.ticketLabel}>Hora de entrada</span>
                        <span className={styles.ticketVal}>{selectedTimeSlot}</span>
                      </div>
                      <div className={styles.ticketRow}>
                        <span className={styles.ticketLabel}>Duración</span>
                        <span className={styles.ticketVal}>{selectedService?.duration} minutos</span>
                      </div>
                      
                      <div className={styles.ticketDivider} />

                      <div className={styles.ticketRow}>
                        <span className={styles.ticketLabel}>Servicio</span>
                        <span className={styles.ticketVal}>{selectedService?.name}</span>
                      </div>

                      <div className={styles.ticketTotalRow}>
                        <span className={styles.ticketTotalLabel}>Monto total</span>
                        <span className={styles.ticketTotalVal}>{selectedService?.price}€</span>
                      </div>

                      {/* QR SVG ESTÉTICO GENERADO DINÁMICAMENTE */}
                      <div className={styles.ticketQrWrapper}>
                        <svg width="100%" height="100%" viewBox="0 0 100 100" fill="none" style={{ color: '#111' }}>
                          {/* Esquinas externas del QR */}
                          <rect x="5" y="5" width="25" height="25" stroke="currentColor" strokeWidth="4" />
                          <rect x="10" y="10" width="15" height="15" fill="currentColor" />
                          
                          <rect x="70" y="5" width="25" height="25" stroke="currentColor" strokeWidth="4" />
                          <rect x="75" y="10" width="15" height="15" fill="currentColor" />

                          <rect x="5" y="70" width="25" height="25" stroke="currentColor" strokeWidth="4" />
                          <rect x="10" y="75" width="15" height="15" fill="currentColor" />

                          {/* Pequeñas marcas del QR aleatorias simuladas */}
                          <rect x="40" y="10" width="5" height="15" fill="currentColor" />
                          <rect x="50" y="5" width="10" height="5" fill="currentColor" />
                          <rect x="45" y="25" width="15" height="5" fill="currentColor" />
                          
                          <rect x="5" y="40" width="15" height="5" fill="currentColor" />
                          <rect x="10" y="50" width="5" height="10" fill="currentColor" />
                          <rect x="25" y="45" width="5" height="15" fill="currentColor" />
                          
                          <rect x="75" y="40" width="10" height="10" fill="currentColor" />
                          <rect x="85" y="55" width="5" height="10" fill="currentColor" />
                          <rect x="70" y="60" width="10" height="5" fill="currentColor" />

                          <rect x="40" y="75" width="15" height="5" fill="currentColor" />
                          <rect x="45" y="85" width="5" height="10" fill="currentColor" />
                          <rect x="60" y="70" width="5" height="15" fill="currentColor" />
                          
                          {/* Centro */}
                          <rect x="35" y="35" width="30" height="30" stroke="currentColor" strokeWidth="2" strokeDasharray="4 4" />
                          <rect x="45" y="45" width="10" height="10" fill="currentColor" />
                        </svg>
                      </div>
                    </div>
                  </div>

                  <div className={styles.ticketActions}>
                    <button className="gold-button styles.ticketActionBtn" onClick={downloadIcs}>
                      Descargar Calendario (.ics)
                    </button>
                    <button className="outline-button styles.ticketActionBtn" onClick={closeBooking}>
                      Cerrar Ventana
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* FOOTER DEL MODAL */}
            {bookingStep <= 4 && !isProcessing && (
              <div className={styles.modalFooter}>
                <div>
                  {bookingStep > 1 && (
                    <button className="outline-button styles.backBtn" onClick={prevStep}>
                      Atrás
                    </button>
                  )}
                </div>
                <div>
                  {bookingStep < 4 ? (
                    <button 
                      className="gold-button styles.nextBtn" 
                      disabled={
                        (bookingStep === 1 && selectedBarber === null) ||
                        (bookingStep === 2 && selectedService === null) ||
                        (bookingStep === 3 && (selectedDate === null || selectedTimeSlot === null))
                      }
                      onClick={nextStep}
                    >
                      Siguiente
                    </button>
                  ) : (
                    <button 
                      className="gold-button styles.nextBtn"
                      onClick={handleBookingSubmit}
                      disabled={clientData.name.trim().length < 3 || clientData.phone.trim().length < 9 || !clientData.email.includes('@')}
                    >
                      Confirmar Cita ➔
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
