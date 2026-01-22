import React, { createContext, useContext, useEffect, useState } from 'react';
import { SiteConfig, SiteColors, SiteImages, SiteTexts, SiteVisibility, WebhookConfig, FormField, SiteLinks, LinkConfig } from './types';
import { DEFAULT_CONFIG } from './constants';

interface ConfigContextType {
    config: SiteConfig;
    updateText: (key: keyof SiteTexts, value: string) => void;
    updateImage: (key: keyof SiteImages, value: string) => void;
    updateColor: (key: keyof SiteColors, value: string) => void;
    updateVisibility: (key: keyof SiteVisibility, value: boolean) => void;
    updateWebhook: (webhook: WebhookConfig) => void;
    updateFormFields: (fields: FormField[]) => void;
    updateLink: (key: keyof SiteLinks, link: LinkConfig) => void;
    importConfig: (newConfig: SiteConfig) => void;
    resetConfig: () => void;
    downloadConfig: () => void;
}

const ConfigContext = createContext<ConfigContextType | undefined>(undefined);

export const ConfigProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [config, setConfig] = useState<SiteConfig>(DEFAULT_CONFIG);

    // Load from local storage on mount
    useEffect(() => {
        const saved = localStorage.getItem('landingPageState');
        if (saved) {
            try {
                const parsed = JSON.parse(saved);
                // Merge with DEFAULT_CONFIG to ensure new fields (like links) exist if missing in saved state
                // Backward compatibility: If texts.ctaButton exists in old config, put it into links.heroCta.label if not set
                const mergedConfig = {
                    ...DEFAULT_CONFIG,
                    ...parsed,
                    links: parsed.links || DEFAULT_CONFIG.links,
                    formFields: parsed.formFields || DEFAULT_CONFIG.formFields
                };
                
                // One-time migration for old ctaButton text
                if (parsed.texts && parsed.texts.ctaButton && (!parsed.links || !parsed.links.heroCta)) {
                     mergedConfig.links.heroCta.label = parsed.texts.ctaButton;
                }

                setConfig(mergedConfig);
            } catch (e) {
                console.error("Failed to parse saved config", e);
            }
        }
    }, []);

    // Save to local storage on change
    useEffect(() => {
        localStorage.setItem('landingPageState', JSON.stringify(config));
        
        // Apply CSS Variables
        const root = document.documentElement;
        root.style.setProperty('--primary-color', config.colors.primary);
        root.style.setProperty('--primary-light', config.colors.primaryLight);
        root.style.setProperty('--primary-dark', config.colors.primaryDark);
        root.style.setProperty('--secondary-color', config.colors.secondary);
        root.style.setProperty('--bg-color', config.colors.bg);
        document.body.style.backgroundColor = config.colors.bg;

    }, [config]);

    const updateText = (key: keyof SiteTexts, value: string) => {
        setConfig(prev => ({ ...prev, texts: { ...prev.texts, [key]: value } }));
    };

    const updateImage = (key: keyof SiteImages, value: string) => {
        setConfig(prev => ({ ...prev, images: { ...prev.images, [key]: value } }));
    };

    const updateColor = (key: keyof SiteColors, value: string) => {
        setConfig(prev => ({ ...prev, colors: { ...prev.colors, [key]: value } }));
    };

    const updateVisibility = (key: keyof SiteVisibility, value: boolean) => {
        setConfig(prev => ({ ...prev, visibility: { ...prev.visibility, [key]: value } }));
    };

    const updateWebhook = (webhook: WebhookConfig) => {
        setConfig(prev => ({ ...prev, webhook }));
    };

    const updateFormFields = (fields: FormField[]) => {
        setConfig(prev => ({ ...prev, formFields: fields }));
    };

    const updateLink = (key: keyof SiteLinks, link: LinkConfig) => {
        setConfig(prev => ({ ...prev, links: { ...prev.links, [key]: link } }));
    };

    const importConfig = (newConfig: SiteConfig) => {
        // Ensure structure validity when importing
        setConfig({
            ...DEFAULT_CONFIG,
            ...newConfig,
            links: newConfig.links || DEFAULT_CONFIG.links,
            formFields: newConfig.formFields || DEFAULT_CONFIG.formFields
        });
    };

    const resetConfig = () => {
        if(window.confirm("¿Está seguro de que desea resetear todas las configuraciones?")) {
            setConfig(DEFAULT_CONFIG);
        }
    };

    const downloadConfig = () => {
        const blob = new Blob([JSON.stringify(config, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'landing-config.json';
        a.click();
        URL.revokeObjectURL(url);
    };

    return (
        <ConfigContext.Provider value={{ 
            config, 
            updateText, 
            updateImage, 
            updateColor, 
            updateVisibility,
            updateWebhook,
            updateFormFields,
            updateLink,
            importConfig,
            resetConfig,
            downloadConfig
        }}>
            {children}
        </ConfigContext.Provider>
    );
};

export const useConfig = () => {
    const context = useContext(ConfigContext);
    if (!context) {
        throw new Error("useConfig must be used within a ConfigProvider");
    }
    return context;
};