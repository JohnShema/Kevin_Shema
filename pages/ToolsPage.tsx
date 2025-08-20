
import React, { useState, useEffect } from 'react';
import PageShell from '../components/PageShell';
import type { Skill } from 'react';

// Skills carousel data
const SKILLS_CAROUSEL = [
    {
        title: "Full Stack Development",
        description: "Building modern web applications with cutting-edge technologies",
        skills: [
            { name: "MongoDB", icon: "🗄️" },
            { name: "Express", icon: "⚡" },
            { name: "React", icon: "⚛️" },
            { name: "Node.js", icon: "🟢" },
            { name: "Flask", icon: "🐍" },
            { name: "CSS", icon: "🎨" },
            { name: "Framer Motion", icon: "✨" },
            { name: "AngularJS", icon: "🅰️" }
        ]
    },
    {
        title: "Tools & Platforms",
        description: "Mastering essential tools for productivity and development",
        skills: [
            { name: "Power BI", icon: "📊" },
            { name: "Windows", icon: "🪟" },
            { name: "MacOS", icon: "🍎" },
            { name: "MS Office", icon: "📝" },
            { name: "LabView", icon: "🔬" },
            { name: "Tableau", icon: "📈" },
            { name: "Unity", icon: "🎮" },
            { name: "Kali Systems", icon: "🔒" },
            { name: "Linux", icon: "🐧" }
        ]
    },
    {
        title: "Data Analyst",
        description: "Transforming raw data into actionable insights",
        skills: [
            { name: "SQL", icon: "🗃️" },
            { name: "Python", icon: "🐍" },
            { name: "Pandas", icon: "🐼" },
            { name: "NumPy", icon: "🔢" },
            { name: "Statistical Analysis", icon: "📊" },
            { name: "ETL Processes", icon: "🔄" }
        ]
    },
    {
        title: "Project Manager",
        description: "Leading teams and delivering successful projects",
        skills: [
            { name: "Agile & Scrum", icon: "🔄" },
            { name: "Jira & Confluence", icon: "📋" },
            { name: "Risk Management", icon: "⚠️" },
            { name: "Stakeholder Communication", icon: "💬" },
            { name: "Budgeting & Forecasting", icon: "💰" }
        ]
    },
    {
        title: "Process Automation Specialist",
        description: "Streamlining workflows for maximum efficiency",
        skills: [
            { name: "Zapier & Make", icon: "🔗" },
            { name: "APIs & Webhooks", icon: "🔌" },
            { name: "Python Scripting", icon: "🤖" },
            { name: "RPA Concepts", icon: "⚙️" },
            { name: "Process Optimization", icon: "📈" }
        ]
    },
    {
        title: "Entrepreneur",
        description: "Building businesses from concept to profitability",
        skills: [
            { name: "Business Strategy", icon: "🎯" },
            { name: "Lean Startup", icon: "🚀" },
            { name: "Market Research", icon: "🔍" },
            { name: "Product Development", icon: "🛠️" },
            { name: "Fundraising", icon: "💎" }
        ]
    }
];

// Radar chart data for different skill areas
const RADAR_CHARTS = [
    {
        title: "Soft Skills & Leadership",
        description: "Communication, teamwork, and leadership capabilities",
        data: {
            labels: ["Communication", "Leadership", "Teamwork", "Problem Solving", "Adaptability", "Time Management"],
            values: [90, 85, 88, 92, 87, 89]
        }
    },
    {
        title: "Machine Learning",
        description: "AI and machine learning expertise",
        data: {
            labels: ["Python", "TensorFlow", "Scikit-learn", "Deep Learning", "NLP", "Computer Vision"],
            values: [85, 80, 88, 75, 82, 78]
        }
    },
    {
        title: "Data Visualization",
        description: "Creating compelling and insightful data stories",
        data: {
            labels: ["Tableau", "Power BI", "D3.js", "Matplotlib", "Storytelling", "Dashboard Design"],
            values: [88, 85, 75, 82, 90, 87]
        }
    },
    {
        title: "Cloud Computing",
        description: "Cloud infrastructure and deployment expertise",
        data: {
            labels: ["AWS", "Azure", "Google Cloud", "Docker", "Kubernetes", "Serverless"],
            values: [80, 75, 70, 85, 78, 82]
        }
    },
    {
        title: "Artificial Intelligence",
        description: "Advanced AI and automation solutions",
        data: {
            labels: ["Neural Networks", "Computer Vision", "NLP", "Robotics", "Expert Systems", "AI Ethics"],
            values: [82, 78, 80, 75, 85, 88]
        }
    },
    {
        title: "Cloud & DevOps",
        description: "Modern development and deployment practices",
        data: {
            labels: ["CI/CD", "Infrastructure as Code", "Monitoring", "Security", "Scalability", "Performance"],
            values: [85, 80, 88, 82, 85, 87]
        }
    }
];

// Carousel Arrow Component
const CarouselArrow: React.FC<{ direction: 'left' | 'right'; onClick: () => void; disabled?: boolean }> = ({ 
    direction, 
    onClick, 
    disabled = false 
}) => (
    <button
        onClick={onClick}
        disabled={disabled}
        className={`absolute top-1/2 -translate-y-1/2 z-10 p-2 rounded-full bg-gray-800/80 text-white hover:bg-gray-700/90 transition-all duration-200 ${
            direction === 'left' ? 'left-2' : 'right-2'
        } ${disabled ? 'opacity-50 cursor-not-allowed' : 'hover:scale-110'}`}
        aria-label={`${direction === 'left' ? 'Previous' : 'Next'} slide`}
    >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {direction === 'left' ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            )}
        </svg>
    </button>
);

// Skills Carousel Component - Compact version
const SkillsCarousel: React.FC = () => {
    const [currentSlide, setCurrentSlide] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % SKILLS_CAROUSEL.length);
        }, 4000);

        return () => clearInterval(timer);
    }, []);

    const nextSlide = () => {
        setCurrentSlide((prev) => (prev + 1) % SKILLS_CAROUSEL.length);
    };

    const prevSlide = () => {
        setCurrentSlide((prev) => (prev - 1 + SKILLS_CAROUSEL.length) % SKILLS_CAROUSEL.length);
    };

    return (
        <div className="rounded-xl p-4 sm:p-6 border border-white/15 overflow-hidden">
            <div className="text-center mb-4">
                <h2 className="text-xl sm:text-2xl font-bold text-white mb-2">Technical Skills & Expertise</h2>
                <p className="text-gray-300 text-xs sm:text-sm">Comprehensive toolkit for modern development and business solutions</p>
            </div>
            
            <div className="relative">
                <CarouselArrow direction="left" onClick={prevSlide} />
                <CarouselArrow direction="right" onClick={nextSlide} />
                
                <div className="overflow-hidden">
                    <div 
                        className="flex transition-transform duration-500 ease-in-out"
                        style={{ transform: `translateX(-${currentSlide * 100}%)` }}
                    >
                        {SKILLS_CAROUSEL.map((slide, index) => (
                            <div key={index} className="w-full flex-shrink-0 px-2">
                                <div className="text-center mb-3">
                                    <h3 className="text-base sm:text-lg font-bold text-accent mb-1">{slide.title}</h3>
                                    <p className="text-gray-300 text-xs">{slide.description}</p>
                                </div>
                                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-3">
                                    {slide.skills.map((skill, skillIndex) => (
                                        <div 
                                            key={skillIndex} 
                                            className="flex flex-col items-center p-2 rounded-lg border border-gray-600 transition-all duration-300 hover:bg-gray-600/60 hover:scale-105 hover:shadow-lg hover:shadow-accent/20 group"
                                        >
                                            <div className="text-xl sm:text-2xl mb-1 group-hover:scale-110 transition-transform duration-300">
                                                {skill.icon}
                                            </div>
                                            <span className="text-white text-xs font-medium text-center leading-tight">
                                                {skill.name}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
                
                <div className="flex justify-center mt-3 space-x-1">
                    {SKILLS_CAROUSEL.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => setCurrentSlide(index)}
                            className={`w-2 h-2 rounded-full transition-all duration-300 ${
                                index === currentSlide 
                                    ? 'bg-accent scale-125' 
                                    : 'bg-gray-500 hover:bg-gray-400'
                            }`}
                            aria-label={`Go to slide ${index + 1}`}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
};

// Compact Radar Chart Component
const RadarChart: React.FC<{ data: { labels: string[]; values: number[] } }> = ({ data }) => {
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

    const maxValue = Math.max(...data.values);
    const centerX = 100;
    const centerY = 100;
    const radius = 70;

    const points = data.labels.map((_, index) => {
        const angle = (index * 2 * Math.PI) / data.labels.length - Math.PI / 2;
        const normalized = data.values[index] / maxValue;
        const x = centerX + radius * normalized * Math.cos(angle);
        const y = centerY + radius * normalized * Math.sin(angle);
        return { x, y, angle, label: data.labels[index], value: data.values[index] };
    });

    const polygonPoints = points.map(p => `${p.x},${p.y}`).join(' ');

    // Tooltip positioning relative to the SVG viewBox (0..200)
    const tooltipPoint = hoveredIndex !== null ? points[hoveredIndex] : null;
    const tooltipLeftPct = tooltipPoint ? (tooltipPoint.x / 200) * 100 : 0;
    const tooltipTopPct = tooltipPoint ? (tooltipPoint.y / 200) * 100 : 0;

    return (
        <div className="relative w-48 h-48 mx-auto">
            <svg width="200" height="200" className="w-full h-full">
                {/* Background circles */}
                {[0.2, 0.4, 0.6, 0.8, 1].map((scale, index) => (
                    <circle
                        key={index}
                        cx={centerX}
                        cy={centerY}
                        r={radius * scale}
                        fill="none"
                        stroke="rgba(255, 255, 255, 0.1)"
                        strokeWidth="1"
                    />
                ))}

                {/* Radar lines */}
                {data.labels.map((_, index) => {
                    const angle = (index * 2 * Math.PI) / data.labels.length - Math.PI / 2;
                    const x = centerX + radius * Math.cos(angle);
                    const y = centerY + radius * Math.sin(angle);
                    return (
                        <line
                            key={index}
                            x1={centerX}
                            y1={centerY}
                            x2={x}
                            y2={y}
                            stroke="rgba(255, 255, 255, 0.1)"
                            strokeWidth="1"
                        />
                    );
                })}

                {/* Data polygon */}
                <polygon
                    points={polygonPoints}
                    fill="rgba(59, 130, 246, 0.2)"
                    stroke="rgb(59, 130, 246)"
                    strokeWidth="2"
                />

                {/* Data points and static labels */}
                {points.map((point, index) => {
                    const labelOffset = 10; // push labels slightly away from the point for clarity
                    const labelX = point.x + labelOffset * Math.cos(point.angle);
                    const labelY = point.y + labelOffset * Math.sin(point.angle);
                    const cosA = Math.cos(point.angle);
                    const sinA = Math.sin(point.angle);
                    const anchor = cosA > 0.3 ? 'start' : cosA < -0.3 ? 'end' : 'middle';
                    const baseline = Math.abs(sinA) > 0.3 ? 'central' : 'middle';
                    return (
                        <g key={index}>
                            <circle
                                cx={point.x}
                                cy={point.y}
                                r="3"
                                fill="rgb(59, 130, 246)"
                                className="hover:r-4 transition-all duration-200 cursor-pointer"
                                onMouseEnter={() => setHoveredIndex(index)}
                                onMouseLeave={() => setHoveredIndex(null)}
                                onFocus={() => setHoveredIndex(index)}
                                onBlur={() => setHoveredIndex(null)}
                                tabIndex={0}
                                aria-label={`${point.label} score ${point.value}`}
                            />
                            {/* Static label for each point */}
                            <text
                                x={labelX}
                                y={labelY}
                                textAnchor={anchor as any}
                                dominantBaseline={baseline as any}
                                className="text-[10px] font-medium select-none"
                                style={{ fill: 'rgb(229, 231, 235)', pointerEvents: 'none', paintOrder: 'stroke', stroke: 'rgba(0,0,0,0.4)', strokeWidth: 2 }}
                            >
                                {point.label}
                            </text>
                        </g>
                    );
                })}
            </svg>

            {/* Hover tooltip */}
            <div
                className={`pointer-events-none absolute z-20 transform -translate-x-1/2 -translate-y-3 transition-opacity duration-200 ease-out ${hoveredIndex !== null ? 'opacity-100' : 'opacity-0'}`}
                style={{ left: `${tooltipLeftPct}%`, top: `${tooltipTopPct}%` }}
                role="tooltip"
                aria-hidden={hoveredIndex === null}
            >
                {tooltipPoint && (
                    <div className="rounded-md bg-gray-900/90 border border-white/10 shadow-lg px-2 py-1">
                        <div className="text-xs text-white font-semibold leading-tight">{tooltipPoint.label}</div>
                        <div className="text-[11px] text-gray-300 leading-tight">Score: {tooltipPoint.value}</div>
                    </div>
                )}
            </div>
        </div>
    );
};

// Radar Chart Carousel Component - Compact version
const RadarChartCarousel: React.FC = () => {
    const [currentChart, setCurrentChart] = useState(0);

    const nextChart = () => {
        setCurrentChart((prev) => (prev + 1) % RADAR_CHARTS.length);
    };

    const prevChart = () => {
        setCurrentChart((prev) => (prev - 1 + RADAR_CHARTS.length) % RADAR_CHARTS.length);
    };

    return (
        <div className="rounded-xl p-4 sm:p-6 border border-white/15 overflow-hidden">
            <div className="text-center mb-4">
                <h2 className="text-xl sm:text-2xl font-bold text-white mb-2">Skill Proficiency Analysis</h2>
                <p className="text-gray-300 text-xs sm:text-sm">Detailed breakdown of expertise across different domains</p>
            </div>
            
            <div className="relative">
                <CarouselArrow direction="left" onClick={prevChart} />
                <CarouselArrow direction="right" onClick={nextChart} />
                
                <div className="overflow-hidden">
                    <div 
                        className="flex transition-transform duration-500 ease-in-out"
                        style={{ transform: `translateX(-${currentChart * 100}%)` }}
                    >
                        {RADAR_CHARTS.map((chart, index) => (
                            <div key={index} className="w-full flex-shrink-0 px-2">
                                <div className="text-center mb-3">
                                    <h3 className="text-base sm:text-lg font-bold text-accent mb-1">{chart.title}</h3>
                                    <p className="text-gray-300 text-xs mb-3">{chart.description}</p>
                                </div>
                                <div className="flex items-center justify-center">
                                    <RadarChart data={chart.data} />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
                
                <div className="flex justify-center mt-3 space-x-1">
                    {RADAR_CHARTS.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => setCurrentChart(index)}
                            className={`w-2 h-2 rounded-full transition-all duration-300 ${
                                index === currentChart 
                                    ? 'bg-accent scale-125' 
                                    : 'bg-gray-500 hover:bg-gray-400'
                            }`}
                            aria-label={`Go to chart ${index + 1}`}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
};

// ---------------------------------------------
// Certifications Section
// ---------------------------------------------

import type { ReactNode } from 'react';

type Certification = {
    title: string;
    subtitle: string;
    date: string;
    topics: string[];
    url?: string;
    icon: ReactNode;
};

// Inline SVG Icons (crisp, colored)
const GoogleIcon: React.FC<{ className?: string }> = ({ className = 'w-8 h-8' }) => (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
        <path fill="#FFC107" d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12c0-6.627,5.373-12,12-12 c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C33.949,6.053,29.216,4,24,4C12.955,4,4,12.955,4,24s8.955,20,20,20 s20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z"/>
        <path fill="#FF3D00" d="M6.306,14.691l6.571,4.818C14.655,16.239,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657 C33.949,6.053,29.216,4,24,4C16.318,4,9.656,8.337,6.306,14.691z"/>
        <path fill="#4CAF50" d="M24,44c5.166,0,9.843-1.977,13.409-5.197l-6.191-5.238C29.137,35.091,26.715,36,24,36 c-5.202,0-9.619-3.317-11.278-7.946l-6.552,5.047C9.485,39.556,16.227,44,24,44z"/>
        <path fill="#1976D2" d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-3.994,5.565 c0.001-0.001,0.002-0.001,0.003-0.002l6.191,5.238C35.159,39.127,44,32,44,24C44,22.659,43.862,21.35,43.611,20.083z"/>
    </svg>
);

const WarningIcon: React.FC<{ className?: string }> = ({ className = 'w-8 h-8' }) => (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <path fill="#F59E0B" d="M12 2c.35 0 .69.18.88.5l9 15.59c.37.64-.09 1.41-.88 1.41H3c-.79 0-1.25-.77-.88-1.41l9-15.59c.19-.32.53-.5.88-.5z"/>
        <path fill="#1F2937" d="M11 9h2v5h-2zm0 6h2v2h-2z"/>
    </svg>
);

const MongoIcon: React.FC<{ className?: string }> = ({ className = 'w-8 h-8' }) => (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <path fill="#10B981" d="M12.004 0s-.757 4.22-3.07 6.066C6.62 7.705 6.21 9.23 6.21 10.62c0 3.316 2.28 5.868 5.793 6.69V24l.787-1.52.787 1.52v-6.69c3.51-.822 5.792-3.374 5.792-6.69 0-1.39-.41-2.915-2.724-4.553C12.761 4.22 12.004 0 12.004 0z"/>
    </svg>
);

const CloudIcon: React.FC<{ className?: string }> = ({ className = 'w-8 h-8' }) => (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <path fill="#FF9900" d="M6 18c-2.761 0-5-2.239-5-5 0-2.487 1.824-4.553 4.206-4.93C6.08 5.323 8.391 4 11 4c3.866 0 7 3.134 7 7 0 .339-.024.672-.071 1h.071c2.209 0 4 1.791 4 4s-1.791 4-4 4H6z"/>
    </svg>
);

const CERTIFICATIONS: Certification[] = [
    {
        title: 'Google IT Automation With Python',
        subtitle: 'Professional Certificate',
        date: 'Mar 2023',
        topics: [
            'Configuration Management',
            'Automation',
            'Google Cloud Platform (GCP)',
            "Cloud Servers and VM's",
            'Version Control Tools',
            'Automation',
        ],
        url: '#',
        icon: <GoogleIcon />
    },
    {
        title: 'WHMIS (Worker Health and Safety)',
        subtitle: 'Government Workforce Requirement',
        date: 'Sep 2020',
        topics: [
            'Hazard Awareness',
            'Legal Compliance',
            'Personal Protection',
            'Accident Prevention',
        ],
        url: '#',
        icon: <WarningIcon />
    },
    {
        title: 'MongoDB Python Developer Path',
        subtitle: 'Proof of Completion',
        date: 'Feb 2025',
        topics: [
            'PyMongo',
            'NoSQL Schema Design',
            'Data Aggregation',
            'MongoDB Query Optimization',
        ],
        url: '#',
        icon: <MongoIcon />
    },
    {
        title: 'AWS Cloud Practitioner (Foundational)',
        subtitle: 'Certification',
        date: 'Jan 2024',
        topics: [
            'Cloud Concepts',
            'AWS Core Services',
            'Security & Compliance',
            'Billing & Pricing',
            'Well-Architected Framework',
        ],
        url: '#',
        icon: <CloudIcon />
    },
];

const CertificationCard: React.FC<{ cert: Certification; position: 'left2' | 'left1' | 'center' | 'right1'; isActive: boolean; hiddenOn?: 'sm' | 'md' | 'lg' | 'none' }> = ({ 
    cert, 
    position, 
    isActive,
    hiddenOn = 'none'
}) => {
    const base = 'absolute inset-y-0 my-auto transition-all duration-500 ease-in-out';
    const getPositionStyles = () => {
        switch (position) {
            case 'left2':
                return {
                    transform: 'translateX(-320px) scale(0.75) rotateY(-10deg)',
                    opacity: 0.4,
                    zIndex: 5,
                } as React.CSSProperties;
            case 'left1':
                return {
                    transform: 'translateX(-160px) scale(0.9) rotateY(-5deg)',
                    opacity: 0.7,
                    zIndex: 10,
                } as React.CSSProperties;
            case 'center':
                return {
                    transform: 'translateX(0) scale(1) rotateY(0deg)',
                    opacity: 1,
                    zIndex: 20,
                } as React.CSSProperties;
            case 'right1':
                return {
                    transform: 'translateX(160px) scale(0.9) rotateY(5deg)',
                    opacity: 0.7,
                    zIndex: 10,
                } as React.CSSProperties;
            default:
                return {} as React.CSSProperties;
        }
    };

    const hiddenClass = hiddenOn === 'sm' ? 'hidden sm:block' : hiddenOn === 'md' ? 'hidden md:block' : hiddenOn === 'lg' ? 'hidden lg:block' : '';

    return (
        <div 
            className={`${base} ${hiddenClass}`}
            style={getPositionStyles()}
            aria-label={`${cert.title} ${cert.subtitle}`}
            tabIndex={isActive ? 0 : -1}
        >
            <div className="bg-black border border-gray-700 rounded-xl shadow-xl hover:shadow-accent/20 transition-transform duration-300 hover:scale-[1.02] w-[280px] sm:w-[320px] h-[400px] flex flex-col">
                <div className="p-5 flex-1 flex flex-col">
                    {/* Icon and Header */}
                    <div className="flex items-start gap-4 mb-4">
                        <div className="shrink-0" aria-hidden="true">{cert.icon}</div>
                        <div className="flex-1">
                            <div className="flex flex-wrap items-center gap-2 mb-1">
                                <h3 className="text-lg sm:text-xl font-bold text-white">{cert.title}</h3>
                                <span className="ml-1 inline-flex items-center rounded-full bg-accent/20 text-accent text-[10px] sm:text-xs font-semibold px-2 py-0.5">
                                    {cert.date}
                                </span>
                            </div>
                            <p className="text-gray-300 text-xs sm:text-sm">{cert.subtitle}</p>
                        </div>
                    </div>
                    
                    {/* Topics List */}
                    <ul className="list-disc list-inside space-y-1 text-gray-200 text-xs sm:text-sm mb-5 flex-1">
                        {cert.topics.map((topic, i) => (
                            <li key={i}>{topic}</li>
                        ))}
                    </ul>
                    
                    {/* View Credential Button */}
                    <div className="flex justify-end mt-auto">
                        <a
                            href={cert.url || '#'}
                            target={cert.url ? '_blank' : undefined}
                            rel={cert.url ? 'noopener noreferrer' : undefined}
                            className="inline-flex items-center gap-2 px-3 py-2 rounded-md bg-accent/20 text-accent font-semibold hover:bg-accent/30 focus-visible:ring-2 focus-visible:ring-accent/60 transition-colors duration-200"
                            aria-label={`View credential for ${cert.title}`}
                        >
                            View Credential
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                            </svg>
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
};

const CertificationsCarousel: React.FC = () => {
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % CERTIFICATIONS.length);
        }, 4000);
        return () => clearInterval(timer);
    }, []);

    // Compute visible indices for 4-card layout: left2, left1, center, right1
    const getVisible = () => {
        const len = CERTIFICATIONS.length;
        const center = currentIndex % len;
        const left1 = (center - 1 + len) % len;
        const left2 = (center - 2 + len) % len;
        const right1 = (center + 1) % len;
        return { left2, left1, center, right1 };
    };

    const { left2, left1, center, right1 } = getVisible();

    const handleDotClick = (index: number) => {
        setCurrentIndex(index);
    };

    return (
        <section aria-labelledby="certifications-heading" className="w-full relative z-0">
            <h2 id="certifications-heading" className="text-center text-2xl sm:text-3xl font-bold text-white mb-6">
                Continuous Learning Certifications
            </h2>
            
            <div className="relative rounded-xl p-4 sm:p-6 overflow-hidden w-[90%] max-w-[1200px] mx-auto">
                {/* 3D Carousel Container */}
                <div className="relative h-[420px] sm:h-[440px] flex items-center justify-center [perspective:1000px]">
                    {/* Render in stacking order to ensure proper z-index layering */}
                    <CertificationCard cert={CERTIFICATIONS[left2]} position="left2" isActive={false} hiddenOn="lg" />
                    <CertificationCard cert={CERTIFICATIONS[left1]} position="left1" isActive={false} hiddenOn="md" />
                    <CertificationCard cert={CERTIFICATIONS[center]} position="center" isActive={true} hiddenOn="none" />
                    <CertificationCard cert={CERTIFICATIONS[right1]} position="right1" isActive={false} hiddenOn="md" />
                </div>
                
                {/* Navigation Dots - Moved closer to cards */}
                <div className="flex justify-center mt-4 space-x-2">
                    {CERTIFICATIONS.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => handleDotClick(index)}
                            className={`w-3 h-3 rounded-full transition-all duration-300 ${
                                index === currentIndex 
                                    ? 'bg-accent scale-125' 
                                    : 'bg-gray-500 hover:bg-gray-400'
                            }`}
                            aria-label={`Go to certification ${index + 1}`}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

const ToolsPage: React.FC = () => {
    return (
        <PageShell title="Skills">
            {/* Main Container - Responsive and centered */}
            <div className="w-[90%] max-w-7xl mx-auto">
                {/* Main Layout Container - Responsive grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 mb-8">
                    
                    {/* Technical Skills & Expertise Container */}
                    <div className="w-full">
                        <SkillsCarousel />
                    </div>
                    
                    {/* Skill Proficiency Analysis Container */}
                    <div className="w-full">
                        <RadarChartCarousel />
                    </div>
                    
                </div>
                
                {/* Certifications Section */}
                <div className="w-full">
                    <CertificationsCarousel />
                </div>
            </div>
        </PageShell>
    );
};

export default ToolsPage;
