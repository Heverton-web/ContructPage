export interface SiteColors {
    primary: string;
    primaryLight: string;
    primaryDark: string;
    secondary: string;
    bg: string;
}

export interface SiteImages {
    logo: string;
    heroBg: string;
    speaker1: string;
    speaker2: string;
}

export interface WebhookConfig {
    url: string;
    method: string;
}

export interface SiteVisibility {
    countdown: boolean;
    eventInfo: boolean;
    about: boolean;
    speakers: boolean;
    ciosp: boolean;
    partners: boolean;
    faq: boolean;
    form: boolean;
}

export interface SiteTexts {
    heroBadge: string;
    heroTitle1: string;
    heroTitle2: string;
    heroDesc: string;
    heroDate: string;
    heroLocation: string;
    speaker1Name: string;
    speaker1Title: string;
    speaker1Desc: string;
    speaker2Name: string;
    speaker2Title: string;
    speaker2Desc: string;
    eventTitle: string;
    eventDesc: string;
    formButton: string; // Removed ctaButton as it moves to Links
    [key: string]: string; 
}

export interface LinkConfig {
    label: string;
    url: string;
    isExternal: boolean;
}

export interface SiteLinks {
    nav1: LinkConfig;
    nav2: LinkConfig;
    nav3: LinkConfig;
    navCta: LinkConfig;
    heroCta: LinkConfig;
}

export interface FormField {
    id: string;
    name: string;
    label: string;
    type: 'text' | 'email' | 'tel' | 'number' | 'textarea';
    placeholder: string;
    required: boolean;
    width: 'full' | 'half';
}

export interface SiteConfig {
    texts: SiteTexts;
    images: SiteImages;
    colors: SiteColors;
    visibility: SiteVisibility;
    webhook: WebhookConfig;
    formFields: FormField[];
    links: SiteLinks;
}

export interface FaqItem {
    id: number;
    question: string;
    answer: string;
}