import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import {
    FaImage,
    FaBuilding,
    FaPhone,
    FaShapes,
    FaPalette,
    FaShareAlt,
    FaSquare,
    FaRegSquare,
    FaLayerGroup
} from "react-icons/fa";
import { FaCircle, FaPlay, FaFacebookF, FaInstagram, FaWhatsapp, FaYoutube, FaTiktok, FaLinkedinIn } from "react-icons/fa";

import { TbRectangleVertical } from "react-icons/tb";
import { FaDrawPolygon } from "react-icons/fa";
import { TbDiamond } from "react-icons/tb";
import { iconToSvgDataUrl } from "../data/iconLibrary";
import translations from "../data/translations";
import Tippy from "@tippyjs/react";
import "tippy.js/dist/tippy.css";


export default function LeftPanel({
    t,
    onOpenTemplates,
    texts,
    setTexts,
    templateData,
    images,
    setImages,
    setBackground,
    blocks,
    setBlocks,
    selectedId,
    language,
    canvasWidth,
    canvasHeight,
    editingBackground,
    setEditingBackground,


}) {

    const [activeSection, setActiveSection] = useState(null);
    const [showSocialBarPicker, setShowSocialBarPicker] = useState(false);
    const [socialBarLayout, setSocialBarLayout] = useState("horizontal");
    const [socialBarColor, setSocialBarColor] = useState("#101010");
    const [socialIconChip, setSocialIconChip] = useState("#ffffff");
    const [socialBarRadius, setSocialBarRadius] = useState("rounded");
    const [socialBarOpacity, setSocialBarOpacity] = useState(72);
    const [socialChipShape, setSocialChipShape] = useState("circle");
    const [showBlockShadePicker, setShowBlockShadePicker] = useState(false);
    const [shadeShape, setShadeShape] = useState("diagonal");
    const [shadeColor, setShadeColor] = useState("#ec4899");
    const [shadeOpacity, setShadeOpacity] = useState(72);

    const shadeShapes = [
        { id: "left", name: "Left panel", clip: "polygon(0 0,68% 0,48% 100%,0 100%)", points: [0,0,68,0,48,100,0,100] },
        { id: "right", name: "Right panel", clip: "polygon(32% 0,100% 0,100% 100%,52% 100%)", points: [32,0,100,0,100,100,52,100] },
        { id: "diagonal", name: "Diagonal", clip: "polygon(0 0,76% 0,52% 100%,0 100%)", points: [0,0,76,0,52,100,0,100] },
        { id: "reverse-diagonal", name: "Reverse diagonal", clip: "polygon(24% 0,100% 0,100% 100%,48% 100%)", points: [24,0,100,0,100,100,48,100] },
        { id: "curve", name: "Curve", clip: "ellipse(78% 100% at 0% 50%)", points: [0,0,45,0,65,12,78,30,82,50,78,70,65,88,45,100,0,100] },
        { id: "circle", name: "Circle", clip: "circle(64% at 0% 50%)", points: [0,0,35,4,58,20,64,50,58,80,35,96,0,100] },
        { id: "bottom", name: "Bottom fade", clip: "polygon(0 48%,100% 22%,100% 100%,0 100%)", points: [0,48,100,22,100,100,0,100] },
        { id: "top", name: "Top panel", clip: "polygon(0 0,100% 0,100% 52%,0 72%)", points: [0,0,100,0,100,52,0,72] },
        { id: "split", name: "Split panels", clip: "polygon(0 0,40% 0,32% 100%,0 100%,68% 0,100% 0,100% 100%,60% 100%)", points: [0,0,40,0,32,100,0,100,68,0,100,0,100,100,60,100] },
        { id: "corner", name: "Corner", clip: "polygon(0 0,62% 0,0 72%)", points: [0,0,62,0,0,72] },
        { id: "wave", name: "Wave", clip: "polygon(0 0,66% 0,60% 18%,49% 36%,45% 56%,35% 77%,25% 100%,0 100%)", points: [0,0,66,0,60,18,49,36,45,56,35,77,25,100,0,100] },
        { id: "full", name: "Full tint", clip: "none", points: [0,0,100,0,100,100,0,100] },
        { id: "minimal", name: "Minimal", clip: "polygon(0 0,42% 0,30% 100%,0 100%)", points: [0,0,42,0,30,100,0,100] },
        { id: "slant-top", name: "Slant top", clip: "polygon(0 0,100% 0,82% 38%,0 24%)", points: [0,0,100,0,82,38,0,24] },
        { id: "slant-bottom", name: "Slant bottom", clip: "polygon(0 76%,100% 58%,100% 100%,0 100%)", points: [0,76,100,58,100,100,0,100] },
        { id: "chevron", name: "Chevron", clip: "polygon(0 0,72% 0,100% 50%,72% 100%,0 100%,28% 50%)", points: [0,0,72,0,100,50,72,100,0,100,28,50] },
        { id: "diamond", name: "Diamond", clip: "polygon(50% 0,100% 50%,50% 100%,0 50%)", points: [50,0,100,50,50,100,0,50] },
        { id: "triangle", name: "Triangle", clip: "polygon(50% 0,100% 100%,0 100%)", points: [50,0,100,100,0,100] },
        { id: "hexagon", name: "Hexagon", clip: "polygon(25% 0,75% 0,100% 50%,75% 100%,25% 100%,0 50%)", points: [25,0,75,0,100,50,75,100,25,100,0,50] },
        { id: "arch", name: "Arch", clip: "polygon(0 18%,15% 0,85% 0,100% 18%,100% 100%,0 100%)", points: [0,18,15,0,85,0,100,18,100,100,0,100] },
    ];

    const inputClass =
        "w-full px-3 py-2 rounded-md bg-white text-[#0b1f33] border border-[#0b1f33]/40 shadow focus:outline-none focus:ring-2 focus:ring-[#0b1f33]";

    const label = key => translations[language]?.[key] || key;

    const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

    useEffect(() => {
        const resize = () => setIsMobile(window.innerWidth < 768);
        window.addEventListener("resize", resize);
        return () => window.removeEventListener("resize", resize);
    }, []);

    const toggleSection = section => {
        setActiveSection(prev => prev === section ? null : section);
    };

    const show = section => !isMobile || activeSection === section;

    /* ---------------- TEXT UPDATE ---------------- */

    const updateText = (id, value) =>
        setTexts(texts.map(t => (t.id === id ? { ...t, text: value } : t)));

    // const updateContact = (prefix, value) =>
    //     setTexts(
    //         texts.map(t =>
    //             t.type === "contact" && t.text.startsWith(prefix)
    //                 ? { ...t, text: `${prefix} ${value}` }
    //                 : t
    //         )
    //     );
    const updateContact = (id, prefix, value) => {
        setTexts(prev =>
            prev.map(item =>
                item.id === id
                    ? {
                        ...item,
                        text: `${prefix} ${value}`
                    }
                    : item
            )
        );
    };

    /* ---------------- IMAGE ---------------- */

    const addImage = e => {
        const file = e.target.files[0];
        if (!file) return;

        const img = new Image();
        img.src = URL.createObjectURL(file);

        img.onload = () =>
            setImages(prev => [
                ...prev,
                {
                    id: Date.now(),
                    type: "image",
                    image: img,
                    x: 200,
                    y: 200,
                    width: 180,
                    height: 180,
                    rotation: 0
                }
            ]);
    };

    const addSocial = src => {
        const img = new Image();
        img.src = src;

        img.onload = () =>
            setImages(prev => [
                ...prev,
                {
                    id: Date.now(),
                    type: "image",
                    image: img,
                    x: 120,
                    y: 120,
                    width: 48,
                    height: 48,
                    rotation: 0
                }
            ]);
    };

    const addSocialBar = async () => {
        const metrics = {
            vertical: { width: 78, height: 330 },
            scattered: { width: 360, height: 112 },
            horizontal: { width: 360, height: 76 },
            compact: { width: 310, height: 64 }
        }[socialBarLayout];
        const fitScale = Math.min(1, (canvasWidth - 16) / metrics.width, (canvasHeight - 16) / metrics.height);
        const width = metrics.width * fitScale;
        const height = metrics.height * fitScale;
        const barId = `social-bar-${Date.now()}`;
        const positions = {
            vertical: Array.from({ length: 6 }, (_, i) => [metrics.width / 2 - 22, 8 + i * 53]),
            scattered: [[8, 19], [67, 7], [126, 22], [185, 5], [244, 19], [303, 8]],
            horizontal: [[8, 8], [67, 8], [126, 8], [185, 8], [244, 8], [303, 8]],
            compact: [[8, 7], [58, 7], [108, 7], [158, 7], [208, 7], [258, 7]]
        }[socialBarLayout];
        const platforms = [
            { id: "facebook", icon: "FaFacebook", brand: "#1877F2" },
            { id: "instagram", icon: "FaInstagram", brand: "#E4405F" },
            { id: "whatsapp", icon: "FaWhatsapp", brand: "#25D366" },
            { id: "youtube", icon: "FaYoutube", brand: "#FF0033" },
            { id: "tiktok", icon: "FaTiktok", brand: "#000000" },
            { id: "linkedin", icon: "FaLinkedin", brand: "#0A66C2" }
        ];
        const bar = {
            id: barId, type: "socialBar", assetType: "socialBar", layout: socialBarLayout,
            x: Math.max(8, (canvasWidth - width) / 2), y: Math.max(8, (canvasHeight - height) / 2),
            width, height, rotation: 0, bgColor: socialBarColor, bgOpacity: socialBarOpacity / 100, radiusStyle: socialBarRadius,
            platforms: []
        };
        const iconObjects = await Promise.all(platforms.map(async (platform, index) => {
            const src = iconToSvgDataUrl(platform.icon, platform.brand);
            if (!src) throw new Error(`Social icon ${platform.id} is unavailable.`);
            const image = new Image();
            await new Promise((resolve, reject) => {
                image.onload = resolve;
                image.onerror = () => reject(new Error(`Could not load ${platform.id} icon.`));
                image.src = src;
            });
            const [rawOffsetX, rawOffsetY] = positions[index];
            const offsetX = rawOffsetX * fitScale;
            const offsetY = rawOffsetY * fitScale;
            const iconSize = (socialBarLayout === "compact" ? 40 : 44) * fitScale;
            return {
                id: `social-icon-${Date.now()}-${platform.id}`, type: "socialIcon", assetType: "socialIcon", socialParentId: barId,
                platform: platform.id, image, src, x: bar.x + offsetX, y: bar.y + offsetY,
                width: iconSize, height: iconSize, rotation: 0,
                chipColor: socialIconChip, chipShape: socialChipShape, brandColor: platform.brand, baseIconSize: 44
            };
        }));
        setImages(prev => [...prev, bar, ...iconObjects]);
        setShowSocialBarPicker(false);
        setActiveSection(null);
    };

    /* ---------------- BLOCKS ---------------- */

    const addBlock = shape => {
        setBlocks(prev => [
            ...prev,
            {
                id: Date.now(),
                shape,
                x: shape === "circle" || shape === "triangle" ? 200 : 100,
                y: shape === "circle" || shape === "triangle" ? 200 : 100,
                width: 200,
                height: 150,
                rotation: 0,
                fill: "rgba(0,0,0,0.5)"
            }
        ]);
    };

    const addShadeBlock = () => {
        const chosen = shadeShapes.find(item => item.id === shadeShape) || shadeShapes[2];
        const width = Math.min(canvasWidth * 0.72, 300);
        const height = Math.min(canvasHeight * 0.62, 220);
        const rgb = shadeColor.match(/[0-9a-f]{2}/gi)?.map(v => parseInt(v, 16)) || [17,24,39];
        const fill = `rgba(${rgb[0]},${rgb[1]},${rgb[2]},${shadeOpacity / 100})`;
        setBlocks(prev => [...prev, { id: `shade-${Date.now()}`, shape: "shade", shadeShape: chosen.id, shadePoints: chosen.points, x: Math.max(0, (canvasWidth-width)/2), y: Math.max(0, (canvasHeight-height)/2), width, height, rotation: 0, fill }]);
        setShowBlockShadePicker(false);
    };

    /* ---------------- COLOR ---------------- */

    const lastBlock = blocks[blocks.length - 1];
    const selectedBlock = blocks.find(block => String(block.id) === String(selectedId)) || lastBlock;

    const parseBlockColor = (value) => {
        if (!value) return { hex: "#000000", alpha: 0.5 };
        if (value.startsWith("#")) return { hex: value.slice(0, 7), alpha: 1 };
        const parts = value.match(/[0-9.]+/g);
        if (!parts || parts.length < 3) return { hex: "#000000", alpha: 0.5 };
        const hex = `#${parts.slice(0, 3).map(part => Math.max(0, Math.min(255, Number(part))).toString(16).padStart(2, "0")).join("")}`;
        return { hex, alpha: parts.length > 3 ? Number(parts[3]) : 1 };
    };

    const updateSelectedBlockFill = (hex, alpha = parseBlockColor(selectedBlock?.fill).alpha) => {
        if (!selectedBlock) return;
        const normalized = hex.replace("#", "");
        const r = parseInt(normalized.slice(0, 2), 16);
        const g = parseInt(normalized.slice(2, 4), 16);
        const b = parseInt(normalized.slice(4, 6), 16);
        const fill = `rgba(${r},${g},${b},${alpha})`;
        setBlocks(prev => prev.map(block => String(block.id) === String(selectedBlock.id) ? { ...block, fill } : block));
    };

    const changeColor = color => updateSelectedBlockFill(color);
    const changeAlpha = alpha => updateSelectedBlockFill(parseBlockColor(selectedBlock?.fill).hex, Number(alpha));
    const hexFromRGBA = value => parseBlockColor(value).hex;
    const alphaFromRGBA = value => parseBlockColor(value).alpha;
    const toRgba = (hex, alpha) => {
        const value = hex.replace("#", "");
        const rgb = [0, 2, 4].map(index => parseInt(value.slice(index, index + 2), 16));
        return `rgba(${rgb[0]},${rgb[1]},${rgb[2]},${alpha})`;
    };

    return (
        <div className="leftpanel-container">

            <div className="leftpanel-icons">

                <div className="icon-item">
                    <button className="icon-btn" onClick={() => toggleSection("business")}>
                        <FaBuilding />
                    </button>
                    {isMobile && <span className="icon-label">{t.business || "Business"}</span>}
                </div>

                <div className="icon-item">
                    <button className="icon-btn" onClick={() => toggleSection("contact")}>
                        <FaPhone />
                    </button>
                    {isMobile && <span className="icon-label">{t.contact || "Contact"}</span>}
                </div>

                <div className="icon-item">
                    <button className="icon-btn" onClick={() => toggleSection("images")}>
                        <FaImage />
                    </button>
                    {isMobile && <span className="icon-label">{t.backgroundImage || "Background - Images"}</span>}
                </div>

                <div className="icon-item">
                    <button className="icon-btn" onClick={() => toggleSection("blocks")}>
                        <FaShapes />
                    </button>
                    {isMobile && <span className="icon-label">{t.blockShapes || "Blocks shapes"}</span>}
                </div>

                <div className="icon-item">
                    <button className="icon-btn" onClick={() => toggleSection("social")}>
                        <FaShareAlt />
                    </button>
                    {isMobile && <span className="icon-label">{t.socialMedia || "Social Icons"}</span>}
                </div>

                <div className="icon-item">
                    <button
                        className="icon-btn"
                        onClick={onOpenTemplates}
                    >
                        <FaLayerGroup />
                    </button>
                    {isMobile && <span className="icon-label">Templates</span>}
                </div>

            </div>

            <div className={`leftpanel-full ${activeSection ? "active" : ""}`}>

                {show("business") && (
                    <>
                        <h3 className="font-semibold">{t.business || "Business"}</h3>

                        <input
                            className={inputClass}
                            value={texts.find(t => t.id === 1)?.text || ""}
                            onChange={e => updateText(1, e.target.value)}
                        />

                        <input
                            className={inputClass}
                            value={texts.find(t => t.id === 2)?.text || ""}
                            onChange={e => updateText(2, e.target.value)}
                        />

                        <textarea
                            className={inputClass + " h-24 resize-none"}
                            value={texts.find(t => t.id === 3)?.text || ""}
                            onChange={e => updateText(3, e.target.value)}
                        />
                    </>
                )}

                {show("contact") && (
                    <>
                        <h3 className="font-semibold pt-2">{t.contact || "Contact"}</h3>

                        {/* <input
                            className={inputClass}
                            value={texts.find(t => t.id === 4)?.text.replace("📞 ", "") || ""}
                            onChange={e => updateContact("📞", e.target.value)}
                        /> */}
                        <input
                            className={inputClass}
                            value={texts.find(item => item.id === 4)?.text.replace("📞 ", "") || ""}
                            onChange={e => updateContact(4, "📞", e.target.value)}
                        />


                        <input
                            className={inputClass}
                            value={texts.find(item => item.id === 5)?.text.replace("✉ ", "") || ""}
                            onChange={e => updateContact(5, "✉", e.target.value)}
                        />


                        <input
                            className={inputClass}
                            value={texts.find(item => item.id === 6)?.text.replace("📍 ", "") || ""}
                            onChange={e => updateContact(6, "📍", e.target.value)}
                        />
                    </>
                )}

                {show("images") && (
                    <>
                        <h3 className="font-semibold pt-2">{t.backgroundImage || "Background Image"} </h3>

                        <label className="flex items-center gap-2 py-2 px-3 bg-[#0b1f33] text-white rounded cursor-pointer shadow">
                            <FaImage /> Upload Background
                            <input
                                type="file"
                                accept="image/*"
                                hidden
                                onChange={e => {
                                    const file = e.target.files?.[0];
                                    if (!file) return;

                                    const reader = new FileReader();

                                    reader.onload = () => {
                                        const img = new window.Image();

                                        img.onload = () => {
                                            const imageRatio = img.width / img.height;
                                            const canvasRatio = canvasWidth / canvasHeight;

                                            let drawWidth;
                                            let drawHeight;
                                            let x = 0;
                                            let y = 0;

                                            if (imageRatio > canvasRatio) {
                                                drawHeight = canvasHeight;
                                                drawWidth = canvasHeight * imageRatio;
                                                x = -(drawWidth - canvasWidth) / 2;
                                            } else {
                                                drawWidth = canvasWidth;
                                                drawHeight = canvasWidth / imageRatio;
                                                y = -(drawHeight - canvasHeight) / 2;
                                            }

                                            setBackground({
                                                type: "image",
                                                image: img,
                                                src: reader.result,
                                                x,
                                                y,
                                                width: drawWidth,
                                                height: drawHeight,
                                                rotation: 0
                                            });
                                        };

                                        img.src = reader.result;
                                    };

                                    reader.readAsDataURL(file);

                                    // Allows uploading the same image again
                                    e.target.value = "";
                                }}
                            />
                        </label>

                        <h3 className="font-semibold pt-3">{t.extraImages || "Extra Images"}</h3>

                        <label className="flex items-center gap-2 bg-[#0b1f33] text-white px-3 py-2 rounded cursor-pointer shadow">
                            <FaImage /> Upload
                            <input type="file" hidden onChange={addImage} />
                        </label>
                    </>
                )}


                {show("blocks") && (
                    <>
                        <h3 className="font-semibold pt-2">{t.blockShapes || "Shape Blocks"}</h3>

                        <div className="block-shape-icon-grid">
                            {[
                                ["rectangle", <FaSquare />], ["rhombus", <TbDiamond />],
                                ["parallelogram", <TbRectangleVertical />], ["trapezoid", <FaDrawPolygon />],
                                ["triangle", <FaPlay />], ["circle", <FaCircle />], ["heptagon", <FaShapes />]
                            ].map(([shape, Icon]) => (
                                <Tippy key={shape} content={shape.charAt(0).toUpperCase() + shape.slice(1)} placement="top">
                                    <button type="button" aria-label={`Add ${shape}`} onClick={() => addBlock(shape)} className="block-shape-icon-button">{Icon}</button>
                                </Tippy>
                            ))}
                        </div>

                        <button type="button" className="block-shade-open-button" onClick={() => setShowBlockShadePicker(true)}><FaPalette /> Browse background shade shapes <small>20 shapes · live preview</small></button>

                        {selectedBlock && (
                            <>
                                <h3 className="font-semibold pt-3">{t.blockColor || "Block Color"}</h3>

                                <input
                                    type="color"
                                    value={hexFromRGBA(selectedBlock.fill)}
                                    onChange={e => changeColor(e.target.value)}
                                    className="w-full h-10"
                                />

                                <input
                                    type="range"
                                    min="0"
                                    max="1"
                                    step="0.05"
                                    value={alphaFromRGBA(selectedBlock.fill)}
                                    onChange={e => changeAlpha(e.target.value)}
                                    className="w-full"
                                />
                            </>
                        )}

                    </>
                )}



                {show("social") && (
                    <>
                        <h3 className="font-semibold pt-2">{t.socialMedia || "Social Media"} </h3>

                        <div className="grid grid-cols-5 gap-2">
                            {["facebook", "instagram", "whatsapp", "youtube", "twitter"].map(name => (
                                <button
                                    key={name}
                                    type="button"
                                    onClick={() => addSocial(`/social/${name}.png`)}
                                    className="p-2 bg-white rounded-lg shadow"
                                    title={`Add ${name} icon`}
                                >
                                    <img src={`/social/${name}.png`} alt={name} />
                                </button>
                            ))}
                        </div>
                        <button type="button" className="social-bar-open-button" onClick={() => setShowSocialBarPicker(true)}>
                            <FaShareAlt /> <span>Add Social Bar</span> <small>4 layouts · editable as one object</small>
                        </button>
                    </>
                )}

                <div className="panel-actions">
                    <button
                        className="btn-close"
                        onClick={() => setActiveSection(null)}
                    >
                        Close
                    </button>

                    <button
                        className="btn-set"
                        onClick={() => setActiveSection(null)} // 🔥 auto close after action
                    >
                        Set
                    </button>
                </div>

            </div>
            {showBlockShadePicker && createPortal(
                <div className="social-bar-modal-backdrop" role="presentation" onMouseDown={event => { if (event.target === event.currentTarget) setShowBlockShadePicker(false); }}>
                    <section className="block-shade-modal" role="dialog" aria-modal="true" aria-label="Background shade shape browser">
                        <header><div><strong>Background shade shapes</strong><p>Choose a shape and preview its color and transparency before adding it.</p></div><button type="button" onClick={() => setShowBlockShadePicker(false)} aria-label="Close">×</button></header>
                        <div className="block-shade-browser-body">
                            <div className="block-shade-shape-grid">
                                {shadeShapes.map(item => <button type="button" key={item.id} className={shadeShape === item.id ? "selected" : ""} onClick={() => setShadeShape(item.id)} title={item.name}><span style={{ clipPath: item.clip, background: shadeColor, opacity: shadeOpacity / 100 }} /><small>{item.name}</small></button>)}
                            </div>
                            <aside className="block-shade-preview-panel">
                                <strong>Live preview</strong>
                                <div className="block-shade-preview" style={{ background: "linear-gradient(135deg,#dbeafe,#f8fafc 48%,#cbd5e1)" }}><div style={{ clipPath: shadeShapes.find(item => item.id === shadeShape)?.clip || "none", background: shadeColor, opacity: shadeOpacity / 100 }} /></div>
                                <label>Shade color <input type="color" value={shadeColor} onChange={e => setShadeColor(e.target.value)} /></label>
                                <label>Transparency <b>{shadeOpacity}%</b><input type="range" min="0" max="100" step="1" value={shadeOpacity} onChange={e => setShadeOpacity(Number(e.target.value))} /></label>
                            </aside>
                        </div>
                        <footer><button type="button" className="social-bar-cancel" onClick={() => setShowBlockShadePicker(false)}>Cancel</button><button type="button" className="social-bar-add" onClick={addShadeBlock}>Add shade to canvas</button></footer>
                    </section>
                </div>, document.body
            )}

            {showSocialBarPicker && createPortal(
                <div className="social-bar-modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setShowSocialBarPicker(false); }}>
                    <section className="social-bar-modal" role="dialog" aria-modal="true" aria-label="Social bar builder">
                        <header><div><strong>Social media bars</strong><p>Choose a layout and customize its colors</p></div><button type="button" onClick={() => setShowSocialBarPicker(false)} aria-label="Close">×</button></header>
                        <div className="social-bar-layout-grid">
                            {[
                                ["vertical", "Vertical rail"], ["scattered", "Offset row"],
                                ["horizontal", "Classic horizontal"], ["compact", "Compact strip"]
                            ].map(([value, labelText]) => (
                                <button type="button" key={value} className={socialBarLayout === value ? "selected" : ""} onClick={() => setSocialBarLayout(value)}>
                                    <span className={`social-bar-mini social-bar-mini-${value}`} style={{ "--social-bg": toRgba(socialBarColor, socialBarOpacity / 100), "--social-chip": socialIconChip, "--social-chip-radius": socialChipShape === "circle" ? "50%" : socialChipShape === "pill" ? "999px" : socialChipShape === "square" ? "0" : "8px" }}>
                                        {[FaFacebookF, FaInstagram, FaWhatsapp, FaYoutube, FaTiktok, FaLinkedinIn].map((Icon, index) => <i key={index}><Icon /></i>)}
                                    </span>
                                    <b>{labelText}</b>
                                </button>
                            ))}
                        </div>
                        <div className="social-bar-controls">
                            <label>Bar background <input type="color" value={socialBarColor} onChange={e => setSocialBarColor(e.target.value)} /></label>
                            <label>Icon backing color <input type="color" value={socialIconChip} onChange={e => setSocialIconChip(e.target.value)} /></label>
                            <label>Icon shape <select value={socialChipShape} onChange={e => setSocialChipShape(e.target.value)}><option value="circle">Circle</option><option value="rounded">Rounded square</option><option value="square">Square</option><option value="pill">Pill</option></select></label>
                            <label className="social-opacity-control">Bar transparency <input type="range" min="10" max="100" value={socialBarOpacity} onChange={e => setSocialBarOpacity(Number(e.target.value))} /><span>{socialBarOpacity}% opacity</span></label>
                            <label>Bar corners <select value={socialBarRadius} onChange={e => setSocialBarRadius(e.target.value)}><option value="rounded">Rounded</option><option value="pill">Pill</option><option value="square">Square</option></select></label>
                        </div>
                        <footer><button type="button" className="social-bar-cancel" onClick={() => setShowSocialBarPicker(false)}>Cancel</button><button type="button" className="social-bar-add" onClick={addSocialBar}>Add to canvas</button></footer>
                    </section>
                </div>, document.body
            )}
        </div>
    );
}

