"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { FaArrowRight, FaGooglePlay, FaApple } from "react-icons/fa";
import { gsap } from "../../lib/gsap";
import { useTilt } from "../../hooks/useTilt";
import { portfolioData } from "../../data/portfolio";
import "./Portfolio.css";

const featured = portfolioData.filter((p) => p.mobileImage);
const others = portfolioData.filter((p) => !p.mobileImage);

/** Real desktop + mobile screenshots in device frames; apps get the phone alone. */
function Showcase({ item }) {
    const isApp = item.category === "Mobile App";
    const zoneRef = useRef(null);
    const devicesRef = useTilt(10, zoneRef);
    const host = item.link.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

    return (
        <article className={`pshow ${isApp ? "pshow--app" : ""}`} ref={zoneRef}>
            <div className="pshow__stage">
                <div className="pshow__devices" ref={devicesRef}>
                    {!isApp && (
                        <div className="pshow__browser">
                            <div className="pshow__bar">
                                <i /><i /><i />
                                <span>{host}</span>
                            </div>
                            <div className="pshow__screen">
                                <Image src={item.image} alt={`${item.title} website on desktop`} fill quality={90} sizes="(max-width: 900px) 90vw, 600px" />
                            </div>
                        </div>
                    )}
                    <div className="pshow__phone">
                        <span className="pshow__notch" />
                        <div className="pshow__screen">
                            <Image
                                src={item.mobileImage}
                                alt={`${item.title} on mobile`}
                                fill
                                quality={90}
                                sizes={isApp ? "280px" : "180px"}
                            />
                        </div>
                    </div>
                    {isApp && (
                        <div className="pshow__phone pshow__phone--ghost" aria-hidden="true">
                            <div className="pshow__screen">
                                <Image src={item.mobileImage} alt="" fill quality={90} sizes="200px" />
                            </div>
                        </div>
                    )}
                </div>
            </div>

            <div className="pshow__info">
                <span className="pshow__tag">{item.category}</span>
                <h3 className="pshow__title">{item.title}</h3>
                <p className="pshow__desc">{item.description}</p>
                {isApp && (
                    <div className="pshow__stores">
                        <span><FaGooglePlay /> Android</span>
                        <span><FaApple /> iOS</span>
                    </div>
                )}
                <a className="pshow__link" href={item.link} target="_blank" rel="noopener noreferrer">
                    View Project <FaArrowRight />
                </a>
            </div>
        </article>
    );
}

export default function Portfolio() {
    const sectionRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(".portfolio-header > *", {
                y: 24,
                opacity: 0,
                duration: 0.7,
                ease: "power3.out",
                stagger: 0.1,
                scrollTrigger: { trigger: sectionRef.current, start: "top 78%" },
            });
            gsap.from(".pshow", {
                y: 60,
                rotationX: 12,
                opacity: 0,
                transformPerspective: 1200,
                duration: 1,
                ease: "power3.out",
                stagger: 0.15,
                scrollTrigger: { trigger: ".pshow-grid", start: "top 80%" },
            });
        }, sectionRef);
        return () => ctx.revert();
    }, []);

    useEffect(() => {
        gsap.from(".uiverse-parent", {
            y: 24,
            opacity: 0,
            duration: 0.5,
            ease: "power3.out",
            stagger: 0.08,
        });
    }, []);

    const openProjectLink = (e, link) => {
        e.stopPropagation();
        window.open(link, "_blank", "noopener,noreferrer");
    };

    return (
        <section id="portfolio" className="section" ref={sectionRef}>
            <div className="container">
                <div className="portfolio-header">
                    <h2 className="portfolio-title">Our Projects</h2>
                    <p className="portfolio-subtitle">
                        Showcasing our best work across web development and
                        mobile app development projects
                    </p>
                </div>

                <div className="pshow-grid">
                    {featured.map((item) => (
                        <Showcase key={item.id} item={item} />
                    ))}
                </div>

                <div className="portfolio-grid">
                    {others.map((item) => (
                        <div key={item.id} className="uiverse-parent">
                            <div className="uiverse-card">
                                <div className="uiverse-logo">
                                    <span className="uiverse-circle uiverse-circle1"></span>
                                    <span className="uiverse-circle uiverse-circle2"></span>
                                    <span className="uiverse-circle uiverse-circle3"></span>
                                    <span className="uiverse-circle uiverse-circle4"></span>
                                    <span className="uiverse-circle uiverse-circle5">
                                        <svg
                                            width="24"
                                            height="24"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="2"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            className="uiverse-svg"
                                        >
                                            <rect width="20" height="14" x="2" y="3" rx="2" />
                                            <line x1="8" x2="16" y1="21" y2="21" />
                                            <line x1="12" x2="12" y1="17" y2="21" />
                                        </svg>
                                    </span>
                                </div>
                                <div className="uiverse-content">
                                    <span className="uiverse-title">{item.title}</span>
                                    <span className="uiverse-text">{item.description}</span>
                                </div>
                                <div className="uiverse-bottom">
                                    <div className="uiverse-view-more">
                                        <button
                                            className="uiverse-view-more-button"
                                            onClick={(e) => openProjectLink(e, item.link)}
                                        >
                                            View Project
                                        </button>
                                    </div>
                                </div>
                                <div className="uiverse-image-wrap">
                                    <Image
                                        src={item.image}
                                        alt={item.title}
                                        fill
                                        sizes="(max-width: 768px) 100vw, 50vw"
                                        style={{ objectFit: "cover" }}
                                        loading="lazy"
                                    />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
