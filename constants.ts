import { SiteConfig } from './types';

export const DEFAULT_CONFIG: SiteConfig = {
    texts: {
        heroBadge: "CIOSP 2026 • Evento Exclusivo",
        heroTitle1: "Happy Hour",
        heroTitle2: "Digital",
        heroDesc: "Una experiencia única de networking y conocimiento en el corazón del congreso más grande de odontología de Latinoamérica",
        heroDate: "30 de Enero, 2026",
        heroLocation: "Auditorio Conexão",
        speaker1Name: "Dr. Guilherme Saavedra",
        speaker1Title: "Especialista en Odontología Digital",
        speaker1Desc: "Referente en innovación y transformación digital en el sector odontológico latinoamericano.",
        speaker2Name: "Dr. José Márcio L. do Amaral",
        speaker2Title: "Experto en Gestión y Tecnología",
        speaker2Desc: "Líder en implementación de soluciones tecnológicas para consultorios y clínicas dentales.",
        eventTitle: "Una Tarde Inolvidable",
        eventDesc: "Únete a nosotros para una experiencia única donde el conocimiento se mezcla con el networking en un ambiente relajado y profesional.",
        formButton: "Confirmar Inscripción"
    },
    images: {
        logo: "",
        heroBg: "",
        speaker1: "",
        speaker2: ""
    },
    colors: {
        primary: "#2951A0",
        primaryLight: "#3a6bc9",
        primaryDark: "#1e3d7a",
        secondary: "#f59e0b",
        bg: "#f9fafb"
    },
    visibility: {
        countdown: true,
        eventInfo: true,
        about: true,
        speakers: true,
        ciosp: true,
        partners: true,
        faq: true,
        form: true
    },
    webhook: {
        url: "",
        method: "POST"
    },
    links: {
        nav1: { label: "Evento", url: "#evento", isExternal: false },
        nav2: { label: "Oradores", url: "#oradores", isExternal: false },
        nav3: { label: "FAQ", url: "#faq", isExternal: false },
        navCta: { label: "Inscríbete", url: "#registro", isExternal: false },
        heroCta: { label: "¡Reserva tu Lugar Ahora!", url: "#registro", isExternal: false }
    },
    formFields: [
        { 
            id: 'field_nombre', 
            name: 'nombre', 
            label: 'Nombre', 
            type: 'text', 
            placeholder: 'Tu nombre', 
            required: true, 
            width: 'half' 
        },
        { 
            id: 'field_apellido', 
            name: 'apellido', 
            label: 'Apellido', 
            type: 'text', 
            placeholder: 'Tu apellido', 
            required: true, 
            width: 'half' 
        },
        { 
            id: 'field_email', 
            name: 'email', 
            label: 'Email', 
            type: 'email', 
            placeholder: 'tu@email.com', 
            required: true, 
            width: 'full' 
        }
    ]
};

export const FAQ_ITEMS = [
    {
        id: 1,
        question: "¿Aprenderé a dominar el escaneado de arco completo?",
        answer: "Sí. Las principales autoridades científicas mostrarán las innovaciones más importantes del mercado."
    },
    {
        id: 2,
        question: "¿Se enseñará cómo integrar el flujo digital completo?",
        answer: "Sí. Esa será la misión principal del evento: integrar todos los aspectos del flujo digital."
    },
    {
        id: 3,
        question: "¿Conseguiré implementar esto en mi consulta?",
        answer: "Esta será la oportunidad de oro para que su clínica sea digital."
    }
];