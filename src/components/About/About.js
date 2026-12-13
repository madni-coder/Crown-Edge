"use client";

import { useEffect, useRef } from "react";
import {
    FaRocket, FaBullseye, FaHandshake, FaBolt,
    FaCode, FaMobileAlt, FaSearch, FaPaintBrush, FaShieldAlt, FaSeedling, FaLayerGroup, FaFlag,
} from "react-icons/fa";
import { gsap } from "../../lib/gsap";
import { useTilt } from "../../hooks/useTilt";
import "./About.css";

const features = [
    {
        id: 1,
        icon: <FaRocket />,
        title: "Innovation First",
        description:
            "We leverage cutting-edge technologies to create solutions that push boundaries and drive innovation.",
    },
    {
        id: 2,
        icon: <FaBullseye />,
        title: "Results Driven",
        description:
            "Every project is focused on delivering measurable results that contribute to your business growth.",
    },
    {
        id: 3,
        icon: <FaHandshake />,
        title: "Client Partnership",
        description:
            "We believe in building long-term partnerships, working closely with clients throughout the journey.",
    },
    {
        id: 4,
        icon: <FaBolt />,
        title: "Fast Delivery",
        description:
            "Efficient workflows and agile methodologies ensure timely delivery without compromising quality.",
    },
];

const storySteps = [
    {
        icon: <FaSeedling />,
        label: "The Beginning",
        text: "Founded with a vision to bridge the gap between technology and business success, we grew from a small team of passionate developers into a web and mobile app development company trusted by businesses.",
    },
    {
        icon: <FaLayerGroup />,
        label: "What We Build",
        text: "Custom websites, web applications, ecommerce stores and Android/iOS apps that deliver real business value — with a focus on performance, security and measurable results.",
    },
    {
        icon: <FaFlag />,
        label: "Our Mission",
        text: "To empower businesses with innovative web and mobile development that drives growth, improves performance and creates a lasting competitive advantage.",
        mission: true,
    },
];

const cubeFaces = [<FaCode key="1" />, <FaMobileAlt key="2" />, <FaSearch key="3" />, <FaRocket key="4" />, <FaPaintBrush key="5" />, <FaShieldAlt key="6" />];

const About = () => {
    const sectionRef = useRef(null);
    const storyRef = useRef(null);
    const cardRef = useTilt(8, storyRef);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(".about__header-content", {
                y: 40,
                opacity: 0,
                duration: 0.9,
                ease: "power3.out",
                scrollTrigger: { trigger: ".about__header-content", start: "top 80%" },
            });
            gsap.from(".about__story", {
                rotationY: -18,
                x: -60,
                opacity: 0,
                transformPerspective: 1200,
                duration: 1.1,
                ease: "power3.out",
                scrollTrigger: { trigger: ".about__story", start: "top 80%" },
            });
            gsap.from(".about__step", {
                x: -24,
                opacity: 0,
                duration: 0.7,
                ease: "power3.out",
                stagger: 0.18,
                scrollTrigger: { trigger: ".about__timeline", start: "top 78%" },
            });
            gsap.fromTo(
                ".about__timeline-fill",
                { scaleY: 0 },
                {
                    scaleY: 1,
                    ease: "none",
                    scrollTrigger: { trigger: ".about__timeline", start: "top 75%", end: "bottom 55%", scrub: true },
                }
            );
            gsap.from(".about__feature", {
                rotationX: -70,
                y: 40,
                opacity: 0,
                transformOrigin: "50% 0%",
                transformPerspective: 900,
                duration: 0.9,
                ease: "power3.out",
                stagger: 0.12,
                clearProps: "transform",
                scrollTrigger: { trigger: ".about__features", start: "top 85%" },
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section id="about" className="section about" ref={sectionRef}>
            <div className="container">
                <div className="about__header">
                    <div className="about__header-content">
                        <span className="section-eyebrow">About Our Company</span>
                        <h2 className="about__title">
                            We Build Websites &amp; Mobile Apps
                            <span className="gradient-text"> That Drive Results</span>
                        </h2>
                        <p className="about__subtitle">
                            With years of expertise in website development and mobile app
                            development, we transform ideas into fast, secure digital
                            products that help businesses grow.
                        </p>
                    </div>
                </div>

                <div className="about__content">
                    <div className="about__story" ref={storyRef}>
                        <div className="about__story-card" ref={cardRef}>
                            <div className="about__cube-wrap" aria-hidden="true">
                                <div className="about__cube">
                                    {cubeFaces.map((icon, i) => (
                                        <span key={i} className={`about__cube-face about__cube-face--${i + 1}`}>{icon}</span>
                                    ))}
                                </div>
                            </div>

                            <h3 className="about__story-title">
                                Our <span className="gradient-text">Story</span>
                            </h3>

                            <div className="about__timeline">
                                <span className="about__timeline-line" aria-hidden="true">
                                    <span className="about__timeline-fill" />
                                </span>
                                <ol className="about__steps">
                                {storySteps.map((step) => (
                                    <li key={step.label} className={`about__step ${step.mission ? "about__step--mission" : ""}`}>
                                        <span className="about__step-dot" aria-hidden="true">{step.icon}</span>
                                        <div className="about__step-body">
                                            <h4 className="about__step-label">{step.label}</h4>
                                            <p className="about__step-text">{step.text}</p>
                                        </div>
                                    </li>
                                ))}
                                </ol>
                            </div>
                        </div>
                    </div>

                    <div className="about__features">
                        {features.map((feature) => (
                            <div key={feature.id} className="about__feature glass-panel glow-border">
                                <div className="about__feature-icon">{feature.icon}</div>
                                <div className="about__feature-content">
                                    <h5 className="about__feature-title">{feature.title}</h5>
                                    <p className="about__feature-description">{feature.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
