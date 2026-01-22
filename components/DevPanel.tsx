import React, { useState } from 'react';
import { useConfig } from '../ConfigContext';
import { X, ChevronDown, Check, AlertTriangle, Upload, Trash, Code, Palette, Image as ImageIcon, Layout, Box, Globe, Settings, Menu, FileText, Plus, GripVertical, Link as LinkIcon, ExternalLink, Columns, Maximize } from 'lucide-react';
import { SiteColors, FormField, LinkConfig } from '../types';

const SECTIONS = [
    { label: 'Topo (Home)', value: '#home' },
    { label: 'Informações', value: '#info' },
    { label: 'Sobre o Evento', value: '#evento' },
    { label: 'Oradores', value: '#oradores' },
    { label: 'Contador', value: '#countdown' },
    { label: 'FAQ', value: '#faq' },
    { label: 'Formulário Inscrição', value: '#registro' },
];

// Helper components moved to top to prevent hoisting/type inference issues
const SectionAccordion: React.FC<{ title: string, isOpen: boolean, toggle: () => void, children?: React.ReactNode }> = ({ title, isOpen, toggle, children }) => (
    <div className="bg-[#2a2a4a] rounded-xl overflow-hidden mb-2">
        <button onClick={toggle} className="w-full p-4 flex items-center justify-between text-white font-medium hover:bg-[#32325a] transition-colors">
            {title}
            <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
        </button>
        {isOpen && <div className="p-4 pt-0 space-y-4 border-t border-gray-700/50 mt-2 pt-4">{children}</div>}
    </div>
);

const TextInput = ({ label, value, onChange, placeholder }: { label: string, value: string, onChange: (val: string) => void, placeholder?: string }) => (
    <div>
        <label className="block text-gray-400 text-xs uppercase mb-1 font-medium">{label}</label>
        <input 
            type="text" 
            value={value} 
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder}
            className="w-full bg-[#1a1a2e] border border-gray-600 rounded p-2 text-white text-sm focus:border-[#667eea] outline-none transition-colors placeholder-gray-600"
        />
    </div>
);

const LinkInput = ({ label, link, onChange }: { label: string, link: LinkConfig, onChange: (val: LinkConfig) => void }) => {
    // Determine if the current URL matches a predefined section or is custom
    const currentSection = SECTIONS.find(s => s.value === link.url)?.value || 'custom';

    const handleSectionChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const val = e.target.value;
        if (val === 'custom') {
            // Do not clear, just switch mode to allow editing
        } else {
            onChange({ ...link, url: val, isExternal: false });
        }
    };

    return (
        <div className="bg-[#1a1a2e] p-3 rounded border border-gray-700">
            <label className="block text-gray-400 text-xs uppercase mb-2 font-medium flex items-center gap-2">
                <LinkIcon className="w-3 h-3" /> {label}
            </label>
            <div className="space-y-2">
                <input 
                    type="text" 
                    value={link.label} 
                    onChange={(e) => onChange({ ...link, label: e.target.value })}
                    placeholder="Texto do Link"
                    className="w-full bg-[#2a2a4a] border border-gray-600 rounded p-2 text-white text-sm focus:border-[#667eea] outline-none"
                />
                
                {/* Section Selector */}
                <select 
                    value={currentSection}
                    onChange={handleSectionChange}
                    className="w-full bg-[#2a2a4a] border border-gray-600 rounded p-2 text-white text-sm focus:border-[#667eea] outline-none"
                >
                    <option value="custom">Link Externo / Personalizado</option>
                    <optgroup label="Seções da Página">
                        {SECTIONS.map(s => (
                            <option key={s.value} value={s.value}>{s.label}</option>
                        ))}
                    </optgroup>
                </select>

                <div className="flex gap-2">
                     <input 
                        type="text" 
                        value={link.url} 
                        onChange={(e) => onChange({ ...link, url: e.target.value })}
                        placeholder="URL (#secao ou https://...)"
                        className="flex-1 bg-[#2a2a4a] border border-gray-600 rounded p-2 text-blue-300 text-sm font-mono focus:border-[#667eea] outline-none"
                    />
                    <button 
                        onClick={() => onChange({ ...link, isExternal: !link.isExternal })}
                        className={`px-3 rounded border transition-colors ${link.isExternal ? 'bg-[#667eea] border-[#667eea] text-white' : 'bg-transparent border-gray-600 text-gray-400'}`}
                        title="Abrir em nova aba?"
                    >
                        <ExternalLink className="w-4 h-4" />
                    </button>
                </div>
            </div>
        </div>
    );
};

const TextArea = ({ label, value, onChange }: { label: string, value: string, onChange: (val: string) => void }) => (
    <div>
        <label className="block text-gray-400 text-xs uppercase mb-1 font-medium">{label}</label>
        <textarea 
            value={value} 
            onChange={(e) => onChange(e.target.value)}
            rows={3}
            className="w-full bg-[#1a1a2e] border border-gray-600 rounded p-2 text-white text-sm focus:border-[#667eea] outline-none transition-colors resize-y"
        />
    </div>
);

const ColorInput = ({ label, value, onChange }: { label: string, value: string, onChange: (val: string) => void }) => (
    <div className="flex items-center gap-3">
        <input 
            type="color" 
            value={value} 
            onChange={(e) => onChange(e.target.value)}
            className="w-10 h-10 rounded bg-transparent border-none cursor-pointer"
        />
        <div className="flex-1">
             <label className="block text-gray-400 text-xs uppercase mb-1 font-medium">{label}</label>
             <input 
                type="text" 
                value={value} 
                onChange={(e) => onChange(e.target.value)}
                className="w-full bg-[#1a1a2e] border border-gray-600 rounded p-1 px-2 text-white text-xs font-mono focus:border-[#667eea] outline-none"
             />
        </div>
    </div>
);

const ImageUploader = ({ label, currentImage, onUpload, onClear }: { label: string, currentImage: string, onUpload: (e: React.ChangeEvent<HTMLInputElement>) => void, onClear: () => void }) => (
    <div className="p-3 bg-[#1a1a2e] rounded border border-gray-700 border-dashed hover:border-[#667eea] transition-colors relative group">
        <label className="block text-gray-400 text-xs uppercase mb-2 font-medium text-center">{label}</label>
        <label className="cursor-pointer block">
            <input type="file" className="hidden" accept="image/*" onChange={onUpload} />
            {currentImage ? (
                <div className="relative h-20 w-full">
                    <img src={currentImage} alt="Preview" className="h-full w-full object-contain" />
                    <button onClick={(e) => { e.preventDefault(); onClear(); }} className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 shadow hover:bg-red-600">
                        <X className="w-3 h-3" />
                    </button>
                </div>
            ) : (
                <div className="flex flex-col items-center justify-center py-4 text-gray-500">
                    <Upload className="w-6 h-6 mb-1" />
                    <span className="text-xs">Click to Upload</span>
                </div>
            )}
        </label>
    </div>
);

interface DevPanelProps {
    isOpen: boolean;
    onClose: () => void;
}

type TabType = 'textos' | 'links' | 'imagens' | 'secoes' | 'cores' | 'formulário' | 'integracoes' | 'export';

export const DevPanel: React.FC<DevPanelProps> = ({ isOpen, onClose }) => {
    const { config, updateText, updateImage, updateColor, updateVisibility, updateWebhook, updateFormFields, updateLink, resetConfig, downloadConfig, importConfig } = useConfig();
    const [activeTab, setActiveTab] = useState<TabType>('textos');
    const [openSections, setOpenSections] = useState<Record<string, boolean>>({});
    const [webhookStatus, setWebhookStatus] = useState<'idle' | 'success' | 'error'>('idle');

    const toggleSection = (section: string) => {
        setOpenSections(prev => ({ ...prev, [section]: !prev[section] }));
    };

    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>, key: string) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (ev) => {
                if (ev.target?.result) {
                    updateImage(key as any, ev.target.result as string);
                }
            };
            reader.readAsDataURL(file);
        }
    };

    const handleFileUploadImport = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (ev) => {
                try {
                    const json = JSON.parse(ev.target?.result as string);
                    importConfig(json);
                } catch (error) {
                    alert('Error importing config');
                }
            };
            reader.readAsText(file);
        }
    };

    const testWebhook = async () => {
        if (!config.webhook.url) return;
        try {
            await fetch(config.webhook.url, {
                method: config.webhook.method,
                headers: { 'Content-Type': 'application/json' },
                mode: 'no-cors',
                body: JSON.stringify({ test: true, timestamp: new Date().toISOString() })
            });
            setWebhookStatus('success');
        } catch (e) {
            setWebhookStatus('error');
        }
    };

    const applyTheme = (theme: 'blue' | 'teal' | 'purple' | 'rose') => {
         const themes: Record<string, Partial<SiteColors>> = {
            blue: { primary: '#2951A0', primaryLight: '#3a6bc9', primaryDark: '#1e3d7a' },
            teal: { primary: '#0d9488', primaryLight: '#14b8a6', primaryDark: '#0f766e' },
            purple: { primary: '#7c3aed', primaryLight: '#8b5cf6', primaryDark: '#6d28d9' },
            rose: { primary: '#e11d48', primaryLight: '#f43f5e', primaryDark: '#be123c' }
        };
        const selected = themes[theme];
        if(selected) {
            updateColor('primary', selected.primary!);
            updateColor('primaryLight', selected.primaryLight!);
            updateColor('primaryDark', selected.primaryDark!);
        }
    };

    // Form Builder Logic
    const addFormField = () => {
        const newField: FormField = {
            // Use random ID to prevent collisions when adding quickly
            id: `field_${Math.random().toString(36).substr(2, 9)}`,
            name: `campo_${config.formFields.length + 1}`,
            label: 'Novo Campo',
            type: 'text',
            placeholder: '',
            required: false,
            width: 'full'
        };
        updateFormFields([...config.formFields, newField]);
    };

    const updateField = (id: string, updates: Partial<FormField>) => {
        const updatedFields = config.formFields.map(field => 
            field.id === id ? { ...field, ...updates } : field
        );
        updateFormFields(updatedFields);
    };

    const removeField = (id: string) => {
        if (window.confirm('Tem certeza que deseja remover este campo?')) {
            updateFormFields(config.formFields.filter(f => f.id !== id));
        }
    };

    return (
        <div className={`fixed top-0 right-0 h-full w-full sm:w-[500px] bg-[#1a1a2e] z-[9999] transition-transform duration-300 shadow-2xl overflow-hidden flex flex-col ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
            {/* Header */}
            <div className="p-4 border-b border-gray-700 bg-gradient-to-r from-purple-900/50 to-indigo-900/50 flex-shrink-0">
                <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center">
                            <Settings className="w-5 h-5 text-white" />
                        </div>
                        <div>
                            <h2 className="text-white font-bold text-lg">Page Builder</h2>
                            <p className="text-gray-400 text-xs">Conexão White Label</p>
                        </div>
                    </div>
                    <button className="text-gray-400 hover:text-white" onClick={onClose}>
                        <X className="w-6 h-6" />
                    </button>
                </div>
                
                {/* Tabs */}
                <div className="flex gap-1 overflow-x-auto pb-2 custom-scrollbar">
                    {[
                        { id: 'textos', icon: Code, label: 'Textos' },
                        { id: 'links', icon: LinkIcon, label: 'Links' },
                        { id: 'imagens', icon: ImageIcon, label: 'Imagens' },
                        { id: 'secoes', icon: Layout, label: 'Seções' },
                        { id: 'formulário', icon: FileText, label: 'Formulário' },
                        { id: 'cores', icon: Palette, label: 'Cores' },
                        { id: 'integracoes', icon: Globe, label: 'N8N' },
                        { id: 'export', icon: Box, label: 'Dados' },
                    ].map((tab) => (
                        <button 
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id as TabType)}
                            className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${activeTab === tab.id ? 'bg-[#667eea] text-white' : 'text-gray-400 hover:bg-gray-800'}`}
                        >
                            <tab.icon className="w-3 h-3" />
                            {tab.label}
                        </button>
                    ))}
                </div>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-4 custom-scrollbar">
                
                {activeTab === 'textos' && (
                    <div className="space-y-4">
                        <SectionAccordion title="Hero Section" isOpen={!!openSections['hero']} toggle={() => toggleSection('hero')}>
                            <TextInput label="Badge" value={config.texts.heroBadge} onChange={(v) => updateText('heroBadge', v)} />
                            <TextInput label="Título Principal" value={config.texts.heroTitle1} onChange={(v) => updateText('heroTitle1', v)} />
                            <TextInput label="Título Destaque" value={config.texts.heroTitle2} onChange={(v) => updateText('heroTitle2', v)} />
                            <TextArea label="Descrição" value={config.texts.heroDesc} onChange={(v) => updateText('heroDesc', v)} />
                            <TextInput label="Data" value={config.texts.heroDate} onChange={(v) => updateText('heroDate', v)} />
                            <TextInput label="Local" value={config.texts.heroLocation} onChange={(v) => updateText('heroLocation', v)} />
                        </SectionAccordion>

                        <SectionAccordion title="Oradores" isOpen={!!openSections['speakers']} toggle={() => toggleSection('speakers')}>
                            <div className="p-3 bg-indigo-900/30 rounded-lg mb-4">
                                <p className="text-indigo-300 text-xs font-medium mb-2">ORADOR 1</p>
                                <TextInput label="Nome" value={config.texts.speaker1Name} onChange={(v) => updateText('speaker1Name', v)} />
                                <TextInput label="Título" value={config.texts.speaker1Title} onChange={(v) => updateText('speaker1Title', v)} />
                                <TextArea label="Bio" value={config.texts.speaker1Desc} onChange={(v) => updateText('speaker1Desc', v)} />
                            </div>
                            <div className="p-3 bg-purple-900/30 rounded-lg">
                                <p className="text-purple-300 text-xs font-medium mb-2">ORADOR 2</p>
                                <TextInput label="Nome" value={config.texts.speaker2Name} onChange={(v) => updateText('speaker2Name', v)} />
                                <TextInput label="Título" value={config.texts.speaker2Title} onChange={(v) => updateText('speaker2Title', v)} />
                                <TextArea label="Bio" value={config.texts.speaker2Desc} onChange={(v) => updateText('speaker2Desc', v)} />
                            </div>
                        </SectionAccordion>

                        <SectionAccordion title="Sobre o Evento" isOpen={!!openSections['about']} toggle={() => toggleSection('about')}>
                            <TextInput label="Título" value={config.texts.eventTitle} onChange={(v) => updateText('eventTitle', v)} />
                            <TextArea label="Descrição" value={config.texts.eventDesc} onChange={(v) => updateText('eventDesc', v)} />
                        </SectionAccordion>

                        <SectionAccordion title="Botões" isOpen={!!openSections['buttons']} toggle={() => toggleSection('buttons')}>
                            <TextInput label="Botão Formulário" value={config.texts.formButton} onChange={(v) => updateText('formButton', v)} />
                        </SectionAccordion>
                    </div>
                )}

                {activeTab === 'links' && (
                    <div className="space-y-4">
                         <SectionAccordion title="Menu Principal" isOpen={!!openSections['navLinks']} toggle={() => toggleSection('navLinks')}>
                            <LinkInput label="Link 1 (Evento)" link={config.links.nav1} onChange={(l) => updateLink('nav1', l)} />
                            <LinkInput label="Link 2 (Oradores)" link={config.links.nav2} onChange={(l) => updateLink('nav2', l)} />
                            <LinkInput label="Link 3 (FAQ)" link={config.links.nav3} onChange={(l) => updateLink('nav3', l)} />
                        </SectionAccordion>

                        <SectionAccordion title="Botões de Ação" isOpen={!!openSections['actionLinks']} toggle={() => toggleSection('actionLinks')}>
                            <LinkInput label="CTA Navbar" link={config.links.navCta} onChange={(l) => updateLink('navCta', l)} />
                            <LinkInput label="CTA Hero (Principal)" link={config.links.heroCta} onChange={(l) => updateLink('heroCta', l)} />
                        </SectionAccordion>

                        <div className="p-4 bg-blue-900/20 border border-blue-900/50 rounded-xl text-xs text-blue-200">
                            <p className="font-semibold mb-1 flex items-center gap-2"><LinkIcon className="w-3 h-3" /> Dica de Navegação:</p>
                            <ul className="space-y-1 list-disc pl-4 opacity-80">
                                <li>Use o seletor acima para rolar até uma seção específica.</li>
                                <li>Selecione "Link Externo" para colar uma URL personalizada.</li>
                            </ul>
                        </div>
                    </div>
                )}

                {activeTab === 'imagens' && (
                     <div className="space-y-4">
                        <SectionAccordion title="Logo & Hero" isOpen={!!openSections['logo']} toggle={() => toggleSection('logo')}>
                            <ImageUploader label="Logo" currentImage={config.images.logo} onUpload={(e) => handleImageUpload(e, 'logo')} onClear={() => updateImage('logo', '')} />
                            <ImageUploader label="Hero Background" currentImage={config.images.heroBg} onUpload={(e) => handleImageUpload(e, 'heroBg')} onClear={() => updateImage('heroBg', '')} />
                        </SectionAccordion>

                        <SectionAccordion title="Oradores" isOpen={!!openSections['speakerImgs']} toggle={() => toggleSection('speakerImgs')}>
                            <ImageUploader label="Orador 1" currentImage={config.images.speaker1} onUpload={(e) => handleImageUpload(e, 'speaker1')} onClear={() => updateImage('speaker1', '')} />
                            <ImageUploader label="Orador 2" currentImage={config.images.speaker2} onUpload={(e) => handleImageUpload(e, 'speaker2')} onClear={() => updateImage('speaker2', '')} />
                        </SectionAccordion>
                     </div>
                )}

                {activeTab === 'secoes' && (
                    <div className="space-y-3">
                        <h3 className="text-white font-semibold mb-4">Visibilidade</h3>
                        {Object.entries(config.visibility).map(([key, isVisible]) => (
                             <div key={key} className="flex items-center justify-between p-3 bg-[#2a2a4a] rounded-lg">
                                <span className="text-gray-300 capitalize">{key}</span>
                                <button 
                                    onClick={() => updateVisibility(key as any, !isVisible)}
                                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${isVisible ? 'bg-[#667eea]' : 'bg-gray-600'}`}
                                >
                                    <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${isVisible ? 'translate-x-6' : 'translate-x-1'}`} />
                                </button>
                             </div>
                        ))}
                    </div>
                )}

                {activeTab === 'formulário' && (
                    <div className="space-y-4">
                        <div className="flex items-center justify-between mb-2">
                            <h3 className="text-white font-semibold">Campos do Formulário</h3>
                            <button onClick={addFormField} className="flex items-center gap-1 bg-[#667eea] hover:bg-[#5a6fd6] text-white px-3 py-1.5 rounded-lg text-xs font-medium transition-colors">
                                <Plus className="w-3 h-3" /> Adicionar
                            </button>
                        </div>
                        
                        <div className="space-y-3">
                            {config.formFields.map((field, index) => (
                                <SectionAccordion 
                                    key={field.id} 
                                    title={field.label || 'Sem Rótulo'} 
                                    isOpen={!!openSections[`field_${field.id}`]} 
                                    toggle={() => toggleSection(`field_${field.id}`)}
                                >
                                    <div className="space-y-4">
                                        <TextInput 
                                            label="Rótulo (Label)" 
                                            value={field.label} 
                                            onChange={(v) => updateField(field.id, { label: v })} 
                                        />
                                        <div className="grid grid-cols-2 gap-2">
                                            <TextInput 
                                                label="Nome Variável" 
                                                value={field.name} 
                                                onChange={(v) => updateField(field.id, { name: v })} 
                                            />
                                             <div>
                                                <label className="block text-gray-400 text-xs uppercase mb-1 font-medium">Tipo</label>
                                                <select 
                                                    className="w-full bg-[#1a1a2e] border border-gray-600 rounded p-2 text-white text-sm focus:border-[#667eea] outline-none"
                                                    value={field.type}
                                                    onChange={(e) => updateField(field.id, { type: e.target.value as any })}
                                                >
                                                    <option value="text">Texto</option>
                                                    <option value="email">Email</option>
                                                    <option value="tel">Telefone</option>
                                                    <option value="number">Número</option>
                                                    <option value="textarea">Área de Texto</option>
                                                </select>
                                            </div>
                                        </div>
                                        <TextInput 
                                            label="Placeholder" 
                                            value={field.placeholder} 
                                            onChange={(v) => updateField(field.id, { placeholder: v })} 
                                        />
                                        
                                        {/* Row/Layout Configuration */}
                                        <div className="bg-[#1a1a2e] p-3 rounded border border-gray-700">
                                            <label className="block text-gray-400 text-xs uppercase mb-2 font-medium">Layout do Campo</label>
                                            <div className="flex gap-2">
                                                <button
                                                    onClick={() => updateField(field.id, { width: 'half' })}
                                                    className={`flex-1 py-2 px-2 rounded border flex flex-col items-center justify-center gap-1 transition-all ${field.width !== 'full' ? 'bg-[#667eea] border-[#667eea] text-white' : 'bg-transparent border-gray-600 text-gray-400 hover:border-gray-500'}`}
                                                >
                                                    <Columns className="w-4 h-4" />
                                                    <span className="text-[10px] font-medium">50% (Lado a lado)</span>
                                                </button>
                                                <button
                                                    onClick={() => updateField(field.id, { width: 'full' })}
                                                    className={`flex-1 py-2 px-2 rounded border flex flex-col items-center justify-center gap-1 transition-all ${field.width === 'full' ? 'bg-[#667eea] border-[#667eea] text-white' : 'bg-transparent border-gray-600 text-gray-400 hover:border-gray-500'}`}
                                                >
                                                    <Maximize className="w-4 h-4" />
                                                    <span className="text-[10px] font-medium">100% (Largura Total)</span>
                                                </button>
                                            </div>
                                        </div>

                                        <label className="flex items-center gap-2 cursor-pointer text-sm text-gray-300 bg-[#1a1a2e] p-3 rounded border border-gray-700 hover:border-gray-500 transition-colors">
                                            <input 
                                                type="checkbox" 
                                                checked={field.required}
                                                onChange={(e) => updateField(field.id, { required: e.target.checked })}
                                                className="w-4 h-4 rounded bg-[#2a2a4a] border-gray-600 text-[#667eea] focus:ring-0"
                                            />
                                            Campo Obrigatório?
                                        </label>

                                        <button 
                                            type="button"
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                removeField(field.id);
                                            }}
                                            className="w-full mt-2 py-3 flex items-center justify-center gap-2 text-red-400 hover:bg-red-900/20 rounded-lg transition-colors text-xs font-bold uppercase tracking-wide border border-red-900/30 hover:border-red-900/50"
                                        >
                                            <Trash className="w-4 h-4" /> Remover Campo
                                        </button>
                                    </div>
                                </SectionAccordion>
                            ))}
                        </div>
                        {config.formFields.length === 0 && (
                            <div className="text-center py-8 text-gray-500 text-sm border border-dashed border-gray-700 rounded-lg">
                                Nenhum campo no formulário.
                            </div>
                        )}
                    </div>
                )}

                {activeTab === 'cores' && (
                    <div className="space-y-4">
                        <div className="space-y-4">
                            <ColorInput label="Cor Primária" value={config.colors.primary} onChange={(v) => updateColor('primary', v)} />
                            <ColorInput label="Primária Clara" value={config.colors.primaryLight} onChange={(v) => updateColor('primaryLight', v)} />
                            <ColorInput label="Primária Escura" value={config.colors.primaryDark} onChange={(v) => updateColor('primaryDark', v)} />
                            <ColorInput label="Secundária" value={config.colors.secondary} onChange={(v) => updateColor('secondary', v)} />
                            <ColorInput label="Fundo" value={config.colors.bg} onChange={(v) => updateColor('bg', v)} />
                        </div>

                        <div className="mt-6 p-3 bg-indigo-900/30 rounded-lg">
                            <p className="text-indigo-300 text-xs font-medium mb-2">TEMAS PREDEFINIDOS</p>
                            <div className="grid grid-cols-4 gap-2">
                                <button onClick={() => applyTheme('blue')} className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-800 to-blue-500 hover:scale-110 transition-transform" title="Azul"></button>
                                <button onClick={() => applyTheme('teal')} className="w-10 h-10 rounded-lg bg-gradient-to-br from-teal-800 to-teal-500 hover:scale-110 transition-transform" title="Teal"></button>
                                <button onClick={() => applyTheme('purple')} className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-800 to-purple-500 hover:scale-110 transition-transform" title="Roxo"></button>
                                <button onClick={() => applyTheme('rose')} className="w-10 h-10 rounded-lg bg-gradient-to-br from-rose-800 to-rose-500 hover:scale-110 transition-transform" title="Rosa"></button>
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === 'integracoes' && (
                    <div className="bg-[#2a2a4a] rounded-xl p-4">
                         <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center gap-2">
                                <Globe className="w-6 h-6 text-orange-500" />
                                <span className="text-white font-medium">Webhook N8N</span>
                            </div>
                            <span className={`px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1 ${webhookStatus === 'success' ? 'bg-green-900/50 text-green-400' : webhookStatus === 'error' ? 'bg-red-900/50 text-red-400' : 'bg-gray-700 text-gray-400'}`}>
                                <div className={`w-2 h-2 rounded-full ${webhookStatus === 'success' ? 'bg-green-400' : webhookStatus === 'error' ? 'bg-red-400' : 'bg-gray-400'}`} />
                                {webhookStatus === 'success' ? 'Conectado' : webhookStatus === 'error' ? 'Falha' : 'Desconectado'}
                            </span>
                        </div>
                        <div className="space-y-4">
                            <div>
                                <label className="block text-gray-400 text-xs uppercase mb-2">URL Webhook</label>
                                <input 
                                    type="text" 
                                    className="w-full bg-[#1a1a2e] border border-gray-600 rounded p-2 text-white text-sm focus:border-[#667eea] outline-none"
                                    value={config.webhook.url}
                                    onChange={(e) => updateWebhook({ ...config.webhook, url: e.target.value })}
                                />
                            </div>
                             <div>
                                <label className="block text-gray-400 text-xs uppercase mb-2">Método</label>
                                <select 
                                    className="w-full bg-[#1a1a2e] border border-gray-600 rounded p-2 text-white text-sm focus:border-[#667eea] outline-none"
                                    value={config.webhook.method}
                                    onChange={(e) => updateWebhook({ ...config.webhook, method: e.target.value })}
                                >
                                    <option value="POST">POST</option>
                                    <option value="GET">GET</option>
                                </select>
                            </div>
                            <button onClick={testWebhook} className="w-full py-2 bg-[#667eea] hover:bg-[#5a6fd6] text-white rounded-lg font-medium text-sm transition-colors">
                                Testar Conexão
                            </button>
                        </div>
                    </div>
                )}

                {activeTab === 'export' && (
                    <div className="space-y-3">
                        <button onClick={downloadConfig} className="w-full py-3 bg-[#2a2a4a] hover:bg-[#32325a] text-white rounded-xl font-medium text-sm transition-colors flex items-center justify-center gap-2">
                            <Upload className="w-4 h-4" /> Exportar Config
                        </button>
                        
                        <label className="w-full py-3 bg-[#2a2a4a] hover:bg-[#32325a] text-white rounded-xl font-medium text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer">
                            <Box className="w-4 h-4" /> Importar Config
                            <input type="file" className="hidden" accept=".json" onChange={handleFileUploadImport} />
                        </label>

                        <button onClick={resetConfig} className="w-full py-3 bg-red-900/30 hover:bg-red-900/50 text-red-400 border border-red-900/50 rounded-xl font-medium text-sm transition-colors flex items-center justify-center gap-2 mt-8">
                            <Trash className="w-4 h-4" /> Resetar Tudo
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};