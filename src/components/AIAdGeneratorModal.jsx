import React, { useEffect, useMemo, useState } from "react";
import {
    ArrowLeft, ArrowRight, Check, Download, ImagePlus, LoaderCircle,
    Sparkles, Upload, WandSparkles, X, RefreshCw, PencilRuler, Share2
} from "lucide-react";
import { generateAIAd, consumeDownloadShareCredit } from "../services/aiAds";
import "../styles/ai-ad-generator.css";
import AI_AD_TEXT from "../data/aiAdGeneratorTranslations";
import { getPromptBusinessTypes, getPromptSamples } from "../data/aiPromptSamples";
import { FaFacebookF, FaInstagram, FaWhatsapp, FaYoutube } from "react-icons/fa";
import templates, { prepareTemplateForSize } from "../data/templates";

const MAX_FILE_SIZE = 15 * 1024 * 1024;
const ACCEPTED_TYPES = ["image/jpeg", "image/png", "image/webp"];

const AD_TYPES = [
    "Product promotion", "Business advertisement", "Special offer / Discount",
    "New product announcement", "Brand awareness", "Event advertisement", "Other"
];
const AD_SIZES = [
    { value: "square", label: "Square", detail: "1080 × 1080" },
    { value: "portrait", label: "Portrait", detail: "1080 × 1350" },
    { value: "landscape", label: "Landscape", detail: "1200 × 800" },
    { value: "visitingCard", label: "Visiting Card", detail: "1050 × 600" },
    { value: "businessCard", label: "Business Card", detail: "1050 × 600" },
    { value: "bookmark", label: "Bookmark", detail: "600 × 1800" },
    { value: "instagramPost", label: "Instagram Post", detail: "1080 × 1080" },
    { value: "instagramStory", label: "Instagram Story", detail: "1080 × 1920" },
    { value: "facebookCover", label: "Facebook Cover", detail: "1640 × 624" }
];
const STYLES = ["Modern", "Luxury", "Minimal", "Professional", "Creative", "Bold"];
const VARIANTS = [
    { id: "original", name: "Original AI advertisement", description: "Your complete AI-generated advertisement, exactly as created" },
    { id: "subtle", name: "Refined original", description: "The same artwork with a very subtle color refinement and decorative border" },
    { id: "dark", name: "Dark edition", description: "The same artwork with a restrained dark treatment and small social details" },
    { id: "template-1", name: "Template suggestion 1", description: "An existing AdStudio template selected for your business type" },
    { id: "template-2", name: "Template suggestion 2", description: "A different existing AdStudio template with its original composition" },
    { id: "template-3", name: "Template suggestion 3", description: "A third distinct AdStudio template, ready to customize" }
];

const BUSINESS_TYPE_LABELS = {
    restaurant: "Restaurant", cafe: "Cafe", fashion: "Fashion", photography: "Photography",
    resort: "Resort", fitness: "Fitness", beauty: "Beauty", auto: "Auto", grocery: "Grocery",
    realEstate: "Real Estate", travel: "Travel", education: "Education", healthcare: "Healthcare",
    construction: "Construction", other: "Other"
};

const getTemplateSuggestions = (businessType, size, form, generatedCopy, logoUrl) => {
    const category = BUSINESS_TYPE_LABELS[businessType] || "Other";
    const matching = templates.filter((item) => item.businessType === category);
    const chosen = [0, 8, 14].map((index) => matching[index]).filter(Boolean);
    return chosen.map((source, index) => {
        const template = prepareTemplateForSize(source, size || "square");
        const values = {
            businessName: (form.businessName || "").trim(),
            tagline: (form.productName || generatedCopy.headline || generatedCopy.tagline || form.tagline || "").trim(),
            description: (form.description || generatedCopy.description || (form.productName && form.tagline ? form.tagline : "")).trim(),
            phone: (form.phone || "").trim(), email: (form.email || "").trim(),
            address: (form.address || "").trim(), website: (form.website || "").trim(),
            offer: (generatedCopy.offer || form.offer || "").trim(),
            productName: (form.productName || "").trim()
        };
        template.texts = (template.texts || []).map((item) => {
            if (Object.prototype.hasOwnProperty.call(values, item.role)) {
                return { ...item, text: values[item.role] };
            }
            return item;
        });
        // Do not leave sample contact icons or sample offer artwork when the user
        // has not supplied those details.
        const contactRoles = ["phone", "email", "address", "website"];
        template.images = (template.images || []).filter((item) => {
            if (contactRoles.includes(item.linkedTextRole) && !values[item.linkedTextRole]) return false;
            if ((item.type === "promotion" || item.role === "promotion") && !values.offer) return false;
            return true;
        });
        template.texts = template.texts.filter((item) => item.role !== "offer" || values.offer);
        template.discountTags = values.offer
            ? (template.discountTags || []).map((tag) => ({ ...tag, text: values.offer }))
            : [];
        if (logoUrl) {
            const logo = template.images.find((item) => item.type === "logo" || item.role === "logo");
            if (logo) logo.src = logoUrl;
        }
        template.name = `${category} — ${template.style || `Template ${index + 1}`}`;
        return template;
    });
};

const TEMPLATE_SHAPES = {
    left: "polygon(0 0,67% 0,47% 100%,0 100%)", right: "polygon(33% 0,100% 0,100% 100%,53% 100%)",
    diagonal: "polygon(0 0,100% 0,68% 100%,0 100%)", curve: "ellipse(78% 100% at 0% 50%)",
    circle: "circle(64% at 0% 50%)", bottom: "polygon(0 48%,100% 22%,100% 100%,0 100%)",
    top: "polygon(0 0,100% 0,100% 52%,0 72%)", split: "polygon(0 0,40% 0,32% 100%,0 100%,68% 0,100% 0,100% 100%,60% 100%)",
    corner: "polygon(0 0,62% 0,0 74%)", wave: "polygon(0 0,66% 0,60% 18%,49% 36%,45% 56%,35% 77%,25% 100%,0 100%)",
    full: "none", minimal: "polygon(0 0,42% 0,30% 100%,0 100%)"
};

function TemplateResultPreview({ template, size }) {
    const dimensions = { square: [420, 420], portrait: [420, 520], landscape: [620, 420], visitingCard: [320, 180], businessCard: [350, 200], bookmark: [220, 660], instagramPost: [420, 420], instagramStory: [320, 570], facebookCover: [620, 240] }[size] || [420, 420];
    const bg = template.background || {};
    const pct = (value, fallback = 0) => `${Math.max(0, Math.min(1, Number(value ?? fallback))) * 100}%`;
    const hasImage = (bg.type === "image" || bg.type === "business-photo") && bg.src;
    return <div className="aiad-template-preview" style={{ aspectRatio: `${dimensions[0]} / ${dimensions[1]}` }}>
        <div className="aiad-template-preview-bg" style={{ background: bg.type === "gradient" ? bg.value : "#17263a" }} />
        {hasImage && <img className="aiad-template-preview-background" src={bg.src} alt="" />}
        {bg.type === "business-photo" && <div className="aiad-template-preview-overlay" style={{ background: bg.color || "#fff", opacity: Math.max(0, Math.min(100, Number(bg.opacity ?? 72))) / 100, clipPath: TEMPLATE_SHAPES[bg.shape] || "none" }} />}
        {(template.blocks || []).map((item, index) => <div className="aiad-template-preview-block" key={`b-${index}`} style={{ position: "absolute", left: pct(item.nx), top: pct(item.ny), width: pct(item.nw, .2), height: pct(item.nh, .2), background: item.fill || item.color || "transparent", borderRadius: item.shape === "circle" ? "50%" : `${Math.max(0, Number(item.cornerRadius || 0) / 5)}px`, transform: `rotate(${Number(item.rotation || 0)}deg)` }} />)}
        {(template.images || []).map((item, index) => item.src ? <img className="aiad-template-preview-image" key={`i-${index}`} src={item.src} alt="" style={{ position: "absolute", left: pct(item.nx), top: pct(item.ny), width: pct(item.nw, .15), height: pct(item.nh, .15), objectFit: ["logo", "social", "promotion", "contactIcon"].includes(item.type) ? "contain" : "cover", transform: `rotate(${Number(item.rotation || 0)}deg)` }} /> : null)}
        {(template.texts || []).map((item, index) => <div className="aiad-template-preview-text" key={`t-${index}`} style={{ position: "absolute", left: pct(item.nx), top: pct(item.ny), width: pct(item.nw, .5), color: item.fill || "#fff", fontFamily: item.fontFamily || "Arial, sans-serif", fontSize: `${Math.max(1.5, Math.min(18, Number(item.fontScale || .035) * 100))}cqh`, fontWeight: item.fontStyle === "bold" ? 800 : 500, textAlign: item.align || "left", lineHeight: 1.12, letterSpacing: `${Math.min(2, Number(item.letterSpacing || 0) / 10)}px`, whiteSpace: "pre-wrap", overflowWrap: "anywhere", textShadow: "0 1px 4px rgba(0,0,0,.35)" }}>{item.text || ""}</div>)}
        {(template.discountTags || []).map((tag, index) => <div className="aiad-template-preview-discount" key={`d-${index}`} style={{ position: "absolute", left: pct(tag.nx), top: pct(tag.ny), width: pct(tag.nw, .17), height: pct(tag.nh, .17), background: tag.fill || "#ef4444", color: tag.textColor || "#fff", border: `1px solid ${tag.borderColor || "#fff"}`, borderRadius: tag.shape === "circle" ? "50%" : "4px", transform: `rotate(${Number(tag.rotation || 0)}deg)`, display: "grid", placeItems: "center", textAlign: "center", fontSize: "clamp(5px, 1.8cqh, 12px)", fontWeight: 800, overflow: "hidden" }}>{tag.text || "OFFER"}</div>)}
        {(template.borders || []).map((item, index) => <div className="aiad-template-preview-border" key={`bd-${index}`} style={{ position: "absolute", left: pct(item.nx, .012), top: pct(item.ny, .012), width: pct(item.nw, .976), height: pct(item.nh, .976), border: `${Math.max(1, Number(item.strokeWidth || 2) / 2)}px ${item.style || "solid"} ${item.stroke || item.color || "#fff"}`, borderRadius: `${Math.max(0, Number(item.cornerRadius || 4) / 5)}px` }} />)}
    </div>;
}


const initialForm = {
    prompt: "", businessName: "", productName: "", tagline: "", description: "", offer: "",
    phone: "", email: "", address: "", website: "",
    adType: "Product promotion", size: "square", style: "Modern",
    extraInstructions: ""
};

function readFileAsDataUrl(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = () => reject(new Error("Could not read the uploaded image."));
        reader.readAsDataURL(file);
    });
}

function PreviewCard({ variant, artworkUrl, form, selected, onSelect, onEdit, onDownload }) {
    const ratioMap = { square: "1 / 1", instagramPost: "1 / 1", portrait: "21 / 26", landscape: "31 / 21", visitingCard: "16 / 9", businessCard: "7 / 4", bookmark: "1 / 3", instagramStory: "16 / 28.5", facebookCover: "31 / 12" };
    const isTemplate = Boolean(variant.template);
    return (
        <div className={`aiad-result-card aiad-layout-${variant.id}${selected ? " is-selected" : ""}`}>
            <button type="button" className="aiad-result-select" onClick={onSelect} aria-pressed={selected}>
                <div className={`aiad-artwork-wrap aiad-size-${form.size || "square"}`} style={{ aspectRatio: ratioMap[form.size] || "1 / 1" }}>
                    {isTemplate ? <TemplateResultPreview template={variant.template} size={form.size || "square"} /> : <>
                        <img className={`aiad-artwork aiad-artwork-${variant.id}`} src={artworkUrl} alt="AI-generated advertisement" loading="eager" />
                        {variant.id === "subtle" && <span className="aiad-refined-border" aria-hidden="true" />}
                        {variant.id === "dark" && <div className="aiad-dark-socials" aria-label="Social media details"><i><FaFacebookF /></i><i><FaInstagram /></i><i><FaWhatsapp /></i><i><FaYoutube /></i></div>}
                    </>}
                    <span className="aiad-layout-chip">{isTemplate ? (variant.template.style || variant.name) : variant.name}</span>
                    {selected && <span className="aiad-selected-mark"><Check size={15} /> Selected</span>}
                </div>
                <span className="aiad-result-description">{variant.description}</span>
            </button>
            {selected && <div className="aiad-card-actions"><button type="button" className="aiad-secondary-button" onClick={onDownload}><Download size={15} /> Download</button><button type="button" className="aiad-primary-button" onClick={onEdit}><PencilRuler size={15} /> Edit in canvas</button></div>}
        </div>
    );
}

export default function AIAdGeneratorModal({ onClose, onUseDesign, user, language = "en", hidden = false }) {
    const [uiLanguage, setUiLanguage] = useState(language || "en");
    const tr = AI_AD_TEXT[uiLanguage] || AI_AD_TEXT.en;
    const [form, setForm] = useState(initialForm);
    const [logoFile, setLogoFile] = useState(null);
    const [productFiles, setProductFiles] = useState([]);
    const [logoPreview, setLogoPreview] = useState("");
    const [productPreviews, setProductPreviews] = useState([]);
    const [step, setStep] = useState("form");
    const [generating, setGenerating] = useState(false);
    const [error, setError] = useState("");
    const [generation, setGeneration] = useState(null);
    const [selectedVariant, setSelectedVariant] = useState("original");
    const [promptBusinessType, setPromptBusinessType] = useState("restaurant");
    const [selectedPromptId, setSelectedPromptId] = useState("");
    const [trialAvailable, setTrialAvailable] = useState(null);
    const [paymentRequired, setPaymentRequired] = useState(false);
    const promptBusinessTypes = useMemo(() => getPromptBusinessTypes(uiLanguage), [uiLanguage]);
    const promptSamples = useMemo(() => getPromptSamples(uiLanguage, promptBusinessType), [uiLanguage, promptBusinessType]);

    useEffect(() => {
        const token = user?.token || localStorage.getItem("token");
        if (!token) return;
        fetch(`${import.meta.env.VITE_API_URL || "http://localhost:5000/api"}/user/usage`, { headers: { Authorization: `Bearer ${token}` } })
            .then(response => response.ok ? response.json() : null)
            .then(data => {
                if (data?.usage) setTrialAvailable(Boolean(data.usage.freeTrialAvailable));
            }).catch(() => {});
    }, [user?.token]);

    useEffect(() => {
        if (!logoFile) {
            setLogoPreview("");
            return undefined;
        }
        const url = URL.createObjectURL(logoFile);
        setLogoPreview(url);
        return () => URL.revokeObjectURL(url);
    }, [logoFile]);

    useEffect(() => {
        const urls = productFiles.map((file) => URL.createObjectURL(file));
        setProductPreviews(urls);
        return () => urls.forEach((url) => URL.revokeObjectURL(url));
    }, [productFiles]);

    const templateSuggestions = useMemo(() => getTemplateSuggestions(
        promptBusinessType, form.size, form, generation?.generatedCopy || {}, logoPreview
    ), [promptBusinessType, form, generation?.generatedCopy, logoPreview]);
    const resultVariants = useMemo(() => VARIANTS.map((variant, index) => (
        index < 3 ? variant : { ...variant, template: templateSuggestions[index - 3] }
    )), [templateSuggestions]);
    const selectedDesign = useMemo(
        () => resultVariants.find((item) => item.id === selectedVariant) || resultVariants[0] || VARIANTS[0],
        [resultVariants, selectedVariant]
    );

    const updateField = (event) => {
        const { name, value } = event.target;
        setForm((current) => ({ ...current, [name]: value }));
    };

    const validateFile = (file) => {
        if (!ACCEPTED_TYPES.includes(file.type)) {
            throw new Error("Please upload JPG, PNG or WebP images only.");
        }
        if (file.size > MAX_FILE_SIZE) {
            throw new Error("Each image must be 15 MB or smaller.");
        }
    };

    const handleLogoChange = (event) => {
        const file = event.target.files?.[0];
        event.target.value = "";
        if (!file) return;
        try {
            validateFile(file);
            setLogoFile(file);
            setError("");
        } catch (err) {
            setError(err.message);
        }
    };

    const handleProductImages = (event) => {
        const files = Array.from(event.target.files || []);
        event.target.value = "";
        try {
            if (productFiles.length + files.length > 3) {
                throw new Error("You can upload up to 3 product images.");
            }
            files.forEach(validateFile);
            setProductFiles((current) => [...current, ...files]);
            setError("");
        } catch (err) {
            setError(err.message);
        }
    };

    const handleGenerate = async (event) => {
        event.preventDefault();
        if (!form.prompt.trim() && !form.productName.trim() && !form.businessName.trim() && !form.description.trim()) {
            setError("Please describe the advertisement or enter your business/product details.");
            return;
        }

        setGenerating(true);
        setError("");
        try {
            const result = await generateAIAd({
                form,
                logoFile,
                productFiles,
                token: user?.token || localStorage.getItem("token")
            });
            if (!result?.artworkUrl) {
                throw new Error("The generation service did not return an image. Please try again.");
            }
            setGeneration(result);
            setPaymentRequired(false);
            if (typeof result.freeTrial === "boolean") setTrialAvailable(false);
            setSelectedVariant("original");
            setStep("results");
        } catch (err) {
            if (err?.code === "PAYMENT_REQUIRED" || err?.status === 403) setPaymentRequired(true);
            setError(err?.message || "We couldn't generate your advertisement. Please try again.");
        } finally {
            setGenerating(false);
        }
    };

    const handleUseDesign = async (download = false) => {
        if (!generation?.artworkUrl) return;
        try {
            if (download) {
                await consumeDownloadShareCredit({ generationId: null, token: user?.token || localStorage.getItem("token") });
            }
            const logoDataUrl = logoFile ? await readFileAsDataUrl(logoFile) : "";
            await onUseDesign({
                form,
                artworkUrl: generation.artworkUrl,
                generationId: generation.generationId,
                generatedCopy: generation.generatedCopy || {},
                variant: selectedDesign,
                businessType: promptBusinessType,
                template: selectedDesign.template || null,
                logoDataUrl,
                download
            });
        } catch (err) {
            if (err?.code === "PAYMENT_REQUIRED" || err?.status === 403) setPaymentRequired(true);
            setError(err?.message || "Unable to open this design in the editor.");
        }
    };

    const handleShareGeneratedAd = async () => {
        if (!generation?.artworkUrl) return;
        try {
            const token = user?.token || localStorage.getItem("token");
            await consumeDownloadShareCredit({ generationId: null, token });
            let response;
            try {
                response = await fetch(generation.artworkUrl);
            } catch (fetchError) {
                if (navigator.share && /^https?:\/\//i.test(generation.artworkUrl)) {
                    await navigator.share({ title: form.businessName ? `${form.businessName} advertisement` : "AdStudio AI advertisement", text: "Created with AdStudio AI", url: generation.artworkUrl });
                    return;
                }
                throw new Error("Could not access the generated image for sharing. Please try downloading it instead.");
            }
            if (!response.ok) throw new Error("Could not prepare the generated advertisement for sharing.");
            const blob = await response.blob();
            const mime = blob.type || "image/png";
            const extension = mime.includes("jpeg") ? "jpg" : mime.includes("webp") ? "webp" : "png";
            const file = new File([blob], `adstudio-ai-ad.${extension}`, { type: mime });
            if (navigator.share && navigator.canShare?.({ files: [file] })) {
                await navigator.share({ title: form.businessName ? `${form.businessName} advertisement` : "AdStudio AI advertisement", text: "Created with AdStudio AI", files: [file] });
                return;
            }
            const objectUrl = URL.createObjectURL(blob);
            const anchor = document.createElement("a");
            anchor.href = objectUrl;
            anchor.download = file.name;
            document.body.appendChild(anchor);
            anchor.click();
            anchor.remove();
            window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1500);
            setError("Image sharing is not supported by this browser. Your advertisement has been downloaded so you can attach it to a message or social post.");
        } catch (err) {
            if (err?.name === "AbortError") return;
            if (err?.code === "PAYMENT_REQUIRED" || err?.status === 403) setPaymentRequired(true);
            setError(err?.message || "Unable to share this advertisement.");
        }
    };

    const resetForAnother = () => {
        setGeneration(null);
        setStep("form");
        setError("");
    };

    return (
        <div className="aiad-overlay" style={hidden ? { display: "none" } : undefined} aria-hidden={hidden ? "true" : undefined} role="presentation" onMouseDown={(event) => {
            if (event.target === event.currentTarget && !generating) onClose();
        }}>
            <section className={`aiad-modal ${step === "results" ? "aiad-modal-results" : ""}`} role="dialog" aria-modal="true" aria-labelledby="aiad-title">
                <header className="aiad-header">
                    <div className="aiad-header-icon"><WandSparkles size={23} /></div>
                    <div className="aiad-header-copy">
                        <div className="aiad-header-topline"><span className="aiad-eyebrow">ADSTUDIO AI STUDIO</span>
                        <label className="aiad-language-picker">{tr.language}<select value={uiLanguage} onChange={(e) => { const nextLanguage = e.target.value; setUiLanguage(nextLanguage); if (selectedPromptId) { const nextSample = getPromptSamples(nextLanguage, promptBusinessType).find((item) => item.id === selectedPromptId); if (nextSample) setForm(current => ({ ...current, prompt: nextSample.prompt })); } }}><option value="en">English</option><option value="de">Deutsch</option><option value="fr">Français</option><option value="ru">Русский</option><option value="zh">中文</option><option value="ja">日本語</option><option value="ko">한국어</option><option value="ta">தமிழ்</option><option value="hi">हिन्दी</option><option value="si">සිංහල</option><option value="ar">العربية</option></select></label></div>
                        <h2 id="aiad-title">{step === "form" ? tr.create : tr.results}</h2>
                        <p>{step === "form" ? `${tr.directionHint} Create a complete advertisement using your business details, contact information, logo and uploaded product photos.` : tr.generatedHint}</p>
                    </div>
                    <button className="aiad-close" type="button" onClick={onClose} disabled={generating} aria-label="Close AI generator"><X size={21} /></button>
                </header>

                {step === "form" ? (
                    <form className="aiad-form" onSubmit={handleGenerate}>
                        <div className="aiad-form-scroll">
                            <section className="aiad-section">
                                <div className={`aiad-free-trial-banner ${trialAvailable === false ? "trial-used" : ""}`}>
                                    <span className="aiad-trial-sparkle"><Sparkles size={18} /></span>
                                    <div><strong>{trialAvailable === false ? "Free AI trial used" : "Your first AI ad is FREE"}</strong><small>{trialAvailable === false ? "Choose a plan to create more AI advertisements." : "Try one complete AI generation at no cost. Downloading and sharing require a paid plan."}</small></div>
                                    {trialAvailable === false && <a href="/pricing">View plans <ArrowRight size={14} /></a>}
                                </div>
                                <div className="aiad-section-heading"><span>01</span><div><h3>{tr.describe}</h3><p>{tr.describeHint}</p></div></div>
                                <div className="aiad-prompt-helper aiad-field-full">
                                    <div className="aiad-prompt-helper-heading"><strong>{tr.promptHelpTitle || "Need an idea? Start with a sample prompt"}</strong><span>{tr.promptHelpOptional || "Optional"}</span></div>
                                    <div className="aiad-prompt-helper-controls">
                                        <label className="aiad-field"><span>{tr.businessTypePromptLabel || "Business type"}</span><select value={promptBusinessType} onChange={(e) => { setPromptBusinessType(e.target.value); setSelectedPromptId(""); }}>
                                            {promptBusinessTypes.map((item) => <option key={item.value} value={item.value}>{item.label}</option>)}
                                        </select></label>
                                        <label className="aiad-field"><span>{tr.samplePromptLabel || "Sample advertisement prompt"}</span><select value={selectedPromptId} onChange={(e) => { const id = e.target.value; setSelectedPromptId(id); const sample = promptSamples.find((item) => item.id === id); if (sample) setForm((current) => ({ ...current, prompt: sample.prompt })); }}>
                                            <option value="">{tr.chooseSamplePrompt || "Choose a sample prompt…"}</option>
                                            {promptSamples.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}
                                        </select></label>
                                    </div>
                                    <small>{tr.promptHelpHint || "Choosing a sample fills the prompt box below. You can edit it freely before generating."}</small>
                                    <small className="aiad-template-category-hint">Your selected business type also determines the three existing AdStudio templates in results 4–6.</small>
                                </div>
                                <label className="aiad-field aiad-field-full"><span>{tr.prompt} <i>{tr.optionalWord}</i></span><textarea name="prompt" value={form.prompt} onChange={(e) => { updateField(e); setSelectedPromptId(""); }} placeholder={tr.promptPlaceholder || "Describe the complete advertisement you want: featured product, visual concept, headline, layout, mood and call-to-action. AdStudio will combine this brief with your business details, contacts and uploaded logo/product images."} rows={5} maxLength={1800} /><small className="aiad-field-hint">{tr.hintPrompt || "Describe a finished commercial advertisement, not just a photo. Your business name, tagline, description, offer, contact details and uploaded logo/product images are also sent with this prompt."}</small></label>
                            </section>
                            <section className="aiad-section">
                                <div className="aiad-section-heading"><span>02</span><div><h3>{tr.businessSection}</h3><p>{tr.businessHint}</p></div></div>
                                <div className="aiad-field-grid">
                                    <label className="aiad-field"><span>{tr.businessName} <i>{tr.optionalWord}</i></span><input name="businessName" value={form.businessName} onChange={updateField} placeholder={tr.hintBusiness} maxLength={80} /><small className="aiad-field-hint">{tr.hintBusiness}</small></label>
                                    <label className="aiad-field"><span>{tr.product} <i>{tr.optionalWord}</i></span><input name="productName" value={form.productName} onChange={updateField} placeholder={tr.hintProduct} maxLength={100} /><small className="aiad-field-hint">{tr.hintProduct}</small></label>
                                    <label className="aiad-field aiad-field-full"><span>{tr.tagline} <i>{tr.optionalWord}</i></span><input name="tagline" value={form.tagline} onChange={updateField} placeholder={tr.hintTagline} maxLength={120} /><small className="aiad-field-hint">{tr.hintTagline}</small></label>
                                    <label className="aiad-field aiad-field-full"><span>{tr.description} <i>{tr.optionalWord}</i></span><textarea name="description" value={form.description} onChange={updateField} placeholder={tr.hintDescription} rows={3} maxLength={1000} /><small className="aiad-field-hint">{tr.hintDescription}</small></label>
                                    <label className="aiad-field"><span>{tr.offer} <i>{tr.optionalWord}</i></span><input name="offer" value={form.offer} onChange={updateField} placeholder={tr.hintOffer} maxLength={160} /><small className="aiad-field-hint">{tr.hintOffer}</small></label>
                                    <label className="aiad-field"><span>{tr.adType} <i>{tr.optionalWord}</i></span><select name="adType" value={form.adType} onChange={updateField}>{AD_TYPES.map((type, index) => <option key={type} value={type}>{tr.adTypes?.[index] || type}</option>)}</select><small className="aiad-field-hint">{tr.hintAdType}</small></label>
                                    <label className="aiad-field"><span>{tr.extra} <i>{tr.optionalWord}</i></span><input name="extraInstructions" value={form.extraInstructions} onChange={updateField} placeholder={tr.hintExtra} maxLength={300} /><small className="aiad-field-hint">{tr.hintExtra}</small></label>
                                </div>
                            </section>

                            <section className="aiad-section">
                                <div className="aiad-section-heading"><span>03</span><div><h3>{tr.contactSection}</h3><p>{tr.contactHint}</p></div></div>
                                <div className="aiad-field-grid">
                                    <label className="aiad-field"><span>{tr.phone} <i>{tr.optionalWord}</i></span><input name="phone" value={form.phone} onChange={updateField} placeholder={tr.hintPhone} maxLength={40} /><small className="aiad-field-hint">{tr.hintPhone}</small></label>
                                    <label className="aiad-field"><span>{tr.email} <i>{tr.optionalWord}</i></span><input type="email" name="email" value={form.email} onChange={updateField} placeholder={tr.hintEmail} maxLength={120} /><small className="aiad-field-hint">{tr.hintEmail}</small></label>
                                    <label className="aiad-field"><span>{tr.website} <i>{tr.optionalWord}</i></span><input name="website" value={form.website} onChange={updateField} placeholder={tr.hintWebsite} maxLength={120} /><small className="aiad-field-hint">{tr.hintWebsite}</small></label>
                                    <label className="aiad-field"><span>{tr.address} <i>{tr.optionalWord}</i></span><input name="address" value={form.address} onChange={updateField} placeholder={tr.hintAddress} maxLength={180} /><small className="aiad-field-hint">{tr.hintAddress}</small></label>
                                </div>
                            </section>

                            <section className="aiad-section">
                                <div className="aiad-section-heading"><span>04</span><div><h3>{tr.assets}</h3><p>{tr.logoHint}</p></div></div>
                                <div className="aiad-upload-grid">
                                    <div className="aiad-upload-card">
                                        <label className="aiad-upload-label">
                                            {logoPreview ? <img src={logoPreview} alt="Logo preview" /> : <span className="aiad-upload-icon"><ImagePlus size={23} /></span>}
                                            <strong>{logoFile ? logoFile.name : tr.uploadLogo} <i>{tr.optionalWord}</i></strong>
                                            <small>{tr.fileType}</small><small className="aiad-field-hint">{tr.hintLogo}</small>
                                            <span className="aiad-upload-action"><Upload size={15} /> {logoFile ? tr.replaceLogo : tr.chooseLogo}</span>
                                            <input type="file" accept="image/png,image/jpeg,image/webp" onChange={handleLogoChange} />
                                        </label>
                                        {logoFile && <button className="aiad-remove-file" type="button" onClick={() => setLogoFile(null)}>{tr.removeLogo}</button>}
                                    </div>
                                    <div className="aiad-upload-card">
                                        <label className="aiad-upload-label">
                                            <span className="aiad-upload-icon"><ImagePlus size={23} /></span>
                                            <strong>{tr.productImages} <i>{tr.optionalWord}</i></strong>
                                            <small>{productFiles.length}/3 uploaded · {tr.fileTypeEach}</small><small className="aiad-field-hint">{tr.hintProducts}</small>
                                            <span className="aiad-upload-action"><Upload size={15} /> {tr.addImages}</span>
                                            <input type="file" accept="image/png,image/jpeg,image/webp" multiple onChange={handleProductImages} />
                                        </label>
                                        {productPreviews.length > 0 && <div className="aiad-upload-thumbs">{productPreviews.map((src, index) => <div key={src}><img src={src} alt={`Product reference ${index + 1}`} /><button type="button" onClick={() => setProductFiles((files) => files.filter((_, i) => i !== index))} aria-label="Remove image"><X size={13} /></button></div>)}</div>}
                                    </div>
                                </div>
                            </section>

                            <section className="aiad-section">
                                <div className="aiad-section-heading"><span>05</span><div><h3>{tr.direction}</h3><p>{tr.directionHint}</p></div></div>
                                <div className="aiad-choice-row">
                                    <label className="aiad-field"><span>{tr.size} <i>{tr.optionalWord}</i></span><select name="size" value={form.size} onChange={updateField}>{AD_SIZES.map((size) => <option value={size.value} key={size.value}>{tr.sizes?.[size.value] || size.label} · {size.detail}</option>)}</select><small className="aiad-field-hint">{tr.hintSize}</small></label>
                                    <label className="aiad-field"><span>{tr.style} <i>{tr.optionalWord}</i></span><select name="style" value={form.style} onChange={updateField}>{STYLES.map((style, index) => <option key={style} value={style}>{tr.styles?.[index] || style}</option>)}</select><small className="aiad-field-hint">{tr.hintStyle}</small></label>
                                </div>
                                <div className="aiad-credit-note"><Sparkles size={17} /><span><strong>{tr.credit}</strong> {tr.creditTail}</span></div>
                            </section>
                            {error && <div className="aiad-error" role="alert">{error}{paymentRequired && <a className="aiad-payment-link" href="/pricing">Choose a plan <ArrowRight size={15} /></a>}</div>}
                        </div>
                        <footer className="aiad-footer">
                            <span className="aiad-secure-note"><Sparkles size={15} /> {tr.powered}</span>
                            {trialAvailable === false ? (
                                <a className="aiad-primary-button aiad-pricing-cta" href="/pricing">Choose a plan to generate <ArrowRight size={17} /></a>
                            ) : (
                                <button className="aiad-primary-button" type="submit" disabled={generating}>
                                    {generating ? <><LoaderCircle className="aiad-spin" size={18} /> {tr.generating}</> : <><WandSparkles size={18} /> {trialAvailable === true ? "Use my free AI generation" : tr.generate} <ArrowRight size={17} /></>}
                                </button>
                            )}
                        </footer>
                    </form>
                ) : (
                    <div className="aiad-results-body">
                        <div className="aiad-results-summary"><div><span className="aiad-success-icon"><Check size={17} /></span><div><strong>{tr.generated}</strong><p>{tr.generatedHint}</p>{String(generation?.model || "").toLowerCase().includes("mock") && <p className="aiad-mock-note">{tr.mockNotice}</p>}</div></div><div className="aiad-results-summary-actions"><button type="button" className="aiad-share-generated-button" onClick={handleShareGeneratedAd}><Share2 size={15} /> Share AI image</button><button type="button" className="aiad-text-button" onClick={resetForAnother}><RefreshCw size={15} /> {tr.again}</button></div></div>
                        <div className="aiad-results-grid">
                            {resultVariants.map((variant) => <PreviewCard key={variant.id} variant={variant} artworkUrl={generation.artworkUrl} form={{ ...form, ...(generation.generatedCopy || {}) }} selected={selectedVariant === variant.id} onSelect={() => setSelectedVariant(variant.id)} onDownload={() => handleUseDesign(true)} onEdit={() => handleUseDesign(false)} />)}
                        </div>
                        {error && <div className="aiad-error" role="alert">{error}{paymentRequired && <a className="aiad-payment-link" href="/pricing">Choose a plan <ArrowRight size={15} /></a>}</div>}
                        <footer className="aiad-footer aiad-results-footer">
                            <button type="button" className="aiad-secondary-button" onClick={() => setStep("form")}><ArrowLeft size={16} /> {tr.back}</button>
                        </footer>
                    </div>
                )}
            </section>
        </div>
    );
}
