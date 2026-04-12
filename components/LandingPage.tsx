import React, { useEffect, useState } from 'react';
import { useConfig } from '../ConfigContext';
import { Calendar, MapPin, ArrowRight, CheckCircle, ChevronDown, Clock, MessageSquare, Phone } from 'lucide-react';
import { sanitizeUrl } from '../utils/security';
import { FAQ_ITEMS } from '../constants';

// Reusable Styles (mapping to CSS variables set in Context)
const styles = {
    gradientText: {
        background: `linear-gradient(135deg, var(--primary-dark), var(--primary-light))`,
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        backgroundClip: 'text',
    },
    gradientBg: {
        background: `linear-gradient(135deg, var(--primary-dark) 0%, var(--primary-color) 50%, var(--primary-light) 100%)`,
    }
};

export const LandingPage: React.FC = () => {
    const { config } = useConfig();
    const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
    const [openFaq, setOpenFaq] = useState<number | null>(null);
    const [formStatus, setFormStatus] = useState<'idle' | 'success'>('idle');

    useEffect(() => {
        const calculateTimeLeft = () => {
             // Assuming Jan 30, 2026 for demo purposes, but ideally this is also configurable
            const eventDate = new Date('2026-01-30T18:00:00').getTime();
            const now = new Date().getTime();
            const distance = eventDate - now;

            if (distance > 0) {
                setTimeLeft({
                    days: Math.floor(distance / (1000 * 60 * 60 * 24)),
                    hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
                    minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
                    seconds: Math.floor((distance % (1000 * 60)) / 1000),
                });
            }
        };

        const timer = setInterval(calculateTimeLeft, 1000);
        calculateTimeLeft();
        return () => clearInterval(timer);
    }, []);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const data = Object.fromEntries(formData);

        if (config.webhook.url) {
            try {
                await fetch(config.webhook.url, {
                    method: config.webhook.method,
                    headers: { 'Content-Type': 'application/json' },
                    mode: 'no-cors',
                    body: JSON.stringify({ ...data, timestamp: new Date().toISOString() })
                });
            } catch (err) {
                console.error("Webhook error", err);
            }
        }
        setFormStatus('success');
    };

    return (
        <div className="min-h-screen text-gray-800" style={{ backgroundColor: config.colors.bg }}>
            {/* Navbar */}
            <nav className="fixed top-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md shadow-sm">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                        <a href="#home" className="flex items-center gap-2">
                            {config.images.logo ? (
                                <img src={config.images.logo} alt="Logo" className="h-10 md:h-12 object-contain" />
                            ) : (
                                <div className="flex items-center gap-2">
                                    <div className="w-10 h-10 rounded-full flex items-center justify-center" style={styles.gradientBg}>
                                        <span className="text-white font-bold text-lg">C</span>
                                    </div>
                                    <span className="font-bold text-xl text-gray-800">Conexão</span>
                                </div>
                            )}
                        </a>
                        <div className="hidden md:flex items-center gap-8">
                            {[config.links.nav1, config.links.nav2, config.links.nav3].map((link, idx) => (
                                <a 
                                    key={idx} 
                                    href={sanitizeUrl(link.url)}
                                    target={link.isExternal ? '_blank' : '_self'}
                                    rel={link.isExternal ? 'noopener noreferrer' : undefined}
                                    className="text-gray-600 hover:text-gray-800 transition-colors"
                                >
                                    {link.label}
                                </a>
                            ))}
                            <a 
                                href={sanitizeUrl(config.links.navCta.url)}
                                target={config.links.navCta.isExternal ? '_blank' : '_self'}
                                rel={config.links.navCta.isExternal ? 'noopener noreferrer' : undefined}
                                className="px-6 py-2 text-white rounded-full font-medium hover:opacity-90 transition-opacity" 
                                style={styles.gradientBg}
                            >
                                {config.links.navCta.label}
                            </a>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <section 
                id="home"
                className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-cover bg-center"
                style={{ backgroundImage: config.images.heroBg ? `url(${config.images.heroBg})` : undefined }}
            >
                {/* Background Decorations (if no image) */}
                {!config.images.heroBg && (
                    <>
                        <div className="absolute top-20 right-10 w-72 h-72 bg-blue-400/10 rounded-full blur-3xl animate-pulse"></div>
                        <div className="absolute bottom-20 left-10 w-96 h-96 bg-blue-400/5 rounded-full blur-3xl"></div>
                    </>
                )}

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10 w-full text-center">
                     <div className="inline-flex items-center gap-2 bg-blue-100 px-4 py-2 rounded-full mb-6 border border-blue-200">
                        <span className="w-2 h-2 bg-blue-600 rounded-full animate-pulse"></span>
                        <span className="text-blue-700 text-sm font-medium">{config.texts.heroBadge}</span>
                    </div>

                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-[var(--primary-dark)] mb-6 leading-tight">
                        {config.texts.heroTitle1}<br/>
                        <span style={styles.gradientText}>{config.texts.heroTitle2}</span>
                    </h1>

                    <p className="text-xl md:text-2xl text-[var(--primary-light)] mb-10 max-w-3xl mx-auto font-light leading-relaxed">
                        {config.texts.heroDesc}
                    </p>

                    <div className="flex flex-wrap justify-center gap-4 mb-12">
                         <div className="flex items-center gap-2 bg-white/80 backdrop-blur-sm px-5 py-3 rounded-xl shadow-lg border border-blue-100">
                            <Calendar className="w-6 h-6 text-[var(--primary-color)]" />
                            <span className="text-[var(--primary-dark)] font-semibold">{config.texts.heroDate}</span>
                        </div>
                         <div className="flex items-center gap-2 bg-white/80 backdrop-blur-sm px-5 py-3 rounded-xl shadow-lg border border-blue-100">
                            <MapPin className="w-6 h-6 text-[var(--primary-color)]" />
                            <span className="text-[var(--primary-dark)] font-semibold">{config.texts.heroLocation}</span>
                        </div>
                    </div>

                    <a 
                        href={sanitizeUrl(config.links.heroCta.url)}
                        target={config.links.heroCta.isExternal ? '_blank' : '_self'}
                        rel={config.links.heroCta.isExternal ? 'noopener noreferrer' : undefined}
                        className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-bold text-lg text-white hover:opacity-90 transition-all shadow-2xl hover:-translate-y-1" 
                        style={styles.gradientBg}
                    >
                        {config.links.heroCta.label}
                        <ArrowRight className="w-5 h-5" />
                    </a>
                </div>
            </section>

            {/* Event Info Cards */}
            {config.visibility.eventInfo && (
                <section id="info" className="py-16 bg-gray-50">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                            {[
                                { icon: Calendar, title: "30 ENE 2026", sub: "16h - 19h" },
                                { icon: MapPin, title: "AUDITORIO CONEXÃO", sub: "Av. Osaka, 950 - Centro", small: "Arujá - SP, 07411-750" },
                                { icon: Clock, title: "HAPPY HOUR", sub: "19h Confraternización" },
                                { icon: Phone, title: "SOPORTE", sub: "(11) 98459-7877" }
                            ].map((item, idx) => (
                                <div key={idx} className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow border border-blue-100 text-center group">
                                    <div className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-5 text-white" style={styles.gradientBg}>
                                        <item.icon className="w-8 h-8" />
                                    </div>
                                    <h3 className="text-xl font-bold text-[var(--primary-dark)] mb-1">{item.title}</h3>
                                    <p className="text-[var(--primary-light)] font-medium">{item.sub}</p>
                                    {item.small && <p className="text-[var(--primary-light)] text-sm">{item.small}</p>}
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* About Event */}
            {config.visibility.about && (
                <section id="evento" className="py-20 bg-white">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                        <span className="text-[var(--primary-color)] font-semibold text-sm uppercase tracking-wider">Sobre el Evento</span>
                        <h2 className="text-3xl md:text-5xl font-bold text-gray-800 mt-2 mb-4">
                            {config.texts.eventTitle}
                        </h2>
                        <p className="text-gray-600 max-w-2xl mx-auto text-lg mb-12">
                            {config.texts.eventDesc}
                        </p>
                        
                        <div className="grid md:grid-cols-3 gap-8">
                             {[
                                { title: "Innovación Digital", desc: "Descubre las últimas tendencias en tecnología aplicada a la odontología moderna." },
                                { title: "Networking Premium", desc: "Conecta con profesionales de toda Latinoamérica en un ambiente exclusivo." },
                                { title: "Happy Hour", desc: "Disfruta de un momento especial con cócteles y aperitivos en buena compañía." }
                            ].map((card, idx) => (
                                <div key={idx} className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 hover:-translate-y-2 transition-transform">
                                     <div className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 text-white" style={styles.gradientBg}>
                                        <CheckCircle className="w-8 h-8" />
                                    </div>
                                    <h3 className="text-xl font-bold text-gray-800 mb-3">{card.title}</h3>
                                    <p className="text-gray-600">{card.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* Speakers */}
            {config.visibility.speakers && (
                 <section id="oradores" className="py-20 bg-gray-50">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center mb-16">
                            <span className="text-[var(--primary-color)] font-semibold text-sm uppercase tracking-wider">Oradores</span>
                            <h2 className="text-3xl md:text-5xl font-bold text-gray-800 mt-2 mb-4">
                                Conoce a Nuestros <span style={styles.gradientText}>Expertos</span>
                            </h2>
                        </div>
                        
                        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                            {[1, 2].map(num => {
                                const name = config.texts[`speaker${num}Name`];
                                const title = config.texts[`speaker${num}Title`];
                                const desc = config.texts[`speaker${num}Desc`];
                                const img = config.images[`speaker${num}`];

                                return (
                                    <div key={num} className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-xl transition-all border border-blue-50">
                                        <div className="relative mb-6 text-center">
                                            <div className="w-40 h-40 mx-auto rounded-full p-1" style={styles.gradientBg}>
                                                <div className="w-full h-full rounded-full bg-gray-200 flex items-center justify-center overflow-hidden">
                                                    {img ? (
                                                        <img src={img} alt={name} className="w-full h-full object-cover" />
                                                    ) : (
                                                        <div className="text-gray-400">
                                                             <svg className="w-24 h-24" fill="currentColor" viewBox="0 0 24 24"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                            <div className="absolute bottom-0 right-1/2 translate-x-1/2 translate-y-2 bg-[var(--primary-color)] text-white px-4 py-1 rounded-full text-sm font-medium">
                                                Orador
                                            </div>
                                        </div>
                                        <div className="text-center">
                                            <h3 className="text-2xl font-bold text-gray-800 mb-1">{name}</h3>
                                            <p className="text-[var(--primary-color)] font-medium mb-4">{title}</p>
                                            <p className="text-gray-600">{desc}</p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                 </section>
            )}

            {/* Countdown */}
            {config.visibility.countdown && (
                <section id="countdown" className="py-16 bg-white">
                     <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                        <h3 className="text-2xl md:text-3xl font-bold text-[var(--primary-dark)]">Cuenta Regresiva</h3>
                        <p className="text-[var(--primary-light)] mt-2 mb-8">¡No te quedes fuera de esta experiencia!</p>
                        
                        <div className="flex flex-wrap justify-center gap-4 md:gap-8">
                             {Object.entries(timeLeft).map(([unit, value]) => (
                                <div key={unit} className="bg-white border-2 border-blue-100 p-6 rounded-2xl min-w-[100px] text-center shadow-lg">
                                    <div className="text-4xl md:text-5xl font-bold text-[var(--primary-dark)]">{String(value).padStart(2, '0')}</div>
                                    <div className="text-[var(--primary-light)] text-sm uppercase tracking-wider mt-1">{unit}</div>
                                </div>
                             ))}
                        </div>
                     </div>
                </section>
            )}

            {/* FAQ */}
            {config.visibility.faq && (
                <section id="faq" className="py-20 bg-gray-50">
                    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                         <div className="text-center mb-12">
                            <h2 className="text-3xl md:text-5xl font-bold text-gray-800">
                                Preguntas <span style={styles.gradientText}>Frecuentes</span>
                            </h2>
                        </div>
                        <div className="space-y-4">
                            {FAQ_ITEMS.map((item) => (
                                <div key={item.id} className="bg-white rounded-2xl border border-blue-100 overflow-hidden shadow-sm">
                                    <button 
                                        className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 hover:bg-blue-50/50 transition-colors"
                                        onClick={() => setOpenFaq(openFaq === item.id ? null : item.id)}
                                    >
                                        <div className="flex items-center gap-4">
                                            <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 text-white font-bold" style={styles.gradientBg}>
                                                {item.id}
                                            </div>
                                            <h3 className="text-lg font-semibold text-[var(--primary-dark)]">{item.question}</h3>
                                        </div>
                                        <ChevronDown className={`w-6 h-6 text-[var(--primary-color)] transition-transform ${openFaq === item.id ? 'rotate-180' : ''}`} />
                                    </button>
                                    <div className={`px-6 pb-5 transition-all ${openFaq === item.id ? 'block' : 'hidden'}`}>
                                        <div className="pl-14">
                                            <p className="text-gray-600 leading-relaxed">{item.answer}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* Registration */}
            {config.visibility.form && (
                <section id="registro" className="py-20">
                     <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="max-w-2xl mx-auto">
                            <div className="text-center mb-12">
                                <h2 className="text-3xl md:text-5xl font-bold text-gray-800 mt-2 mb-4">
                                    ¡Reserva tu <span style={styles.gradientText}>Lugar</span>!
                                </h2>
                            </div>

                            <div className="bg-white rounded-3xl shadow-xl p-8 md:p-10 border border-blue-100">
                                {formStatus === 'success' ? (
                                    <div className="text-center py-10">
                                        <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 text-white" style={styles.gradientBg}>
                                            <CheckCircle className="w-10 h-10" />
                                        </div>
                                        <h3 className="text-2xl font-bold text-gray-800 mb-2">¡Inscripción Exitosa!</h3>
                                        <p className="text-gray-600">Te hemos enviado un correo de confirmación.</p>
                                        <button onClick={() => setFormStatus('idle')} className="mt-6 text-[var(--primary-color)] font-medium hover:underline">
                                            Realizar otra inscripción
                                        </button>
                                    </div>
                                ) : (
                                    <form onSubmit={handleSubmit} className="space-y-6">
                                        <div className="grid md:grid-cols-2 gap-6">
                                            {config.formFields.map((field) => (
                                                <div key={field.id} className={field.width === 'full' ? 'md:col-span-2' : 'md:col-span-1'}>
                                                    <label className="block text-gray-700 font-medium mb-2">
                                                        {field.label} {field.required && '*'}
                                                    </label>
                                                    {field.type === 'textarea' ? (
                                                        <textarea 
                                                            name={field.name}
                                                            required={field.required}
                                                            placeholder={field.placeholder}
                                                            rows={4}
                                                            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-600 focus:ring-2 focus:ring-blue-200 outline-none resize-y"
                                                        />
                                                    ) : (
                                                        <input 
                                                            type={field.type} 
                                                            name={field.name}
                                                            required={field.required}
                                                            placeholder={field.placeholder}
                                                            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-600 focus:ring-2 focus:ring-blue-200 outline-none" 
                                                        />
                                                    )}
                                                </div>
                                            ))}
                                        </div>
                                        <button type="submit" className="w-full py-4 rounded-xl font-bold text-lg text-white hover:opacity-90 transition-all shadow-lg flex items-center justify-center gap-2" style={styles.gradientBg}>
                                            {config.texts.formButton}
                                        </button>
                                    </form>
                                )}
                            </div>
                        </div>
                     </div>
                </section>
            )}

            {/* Footer */}
            <footer className="bg-white py-12 border-t border-blue-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-[var(--primary-dark)]">
                    <p className="font-medium">Happy Hour Digital • CIOSP 2026</p>
                    <p className="text-sm mt-1 text-[var(--primary-light)]">© 2026 Conexão. Todos los derechos reservados.</p>
                </div>
            </footer>
        </div>
    );
};