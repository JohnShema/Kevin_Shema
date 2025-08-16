import React, { useState } from 'react';
import PageShell from '../components/PageShell';

// Icon components
const GearIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
);

const StarIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
);

const ChevronRightIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
    </svg>
);

const ChevronDownIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
    </svg>
);

type TabType = 'summary' | 'education' | 'achievements';

interface Achievement {
    id: number;
    title: string;
    description: string;
    details: string;
    tags: string[];
    isExpanded: boolean;
}

const AboutPage: React.FC = () => {
    const [activeTab, setActiveTab] = useState<TabType>('summary');
    const [achievements, setAchievements] = useState<Achievement[]>([
        {
            id: 1,
            title: "Innovation Award Winner",
            description: "Recognized for breakthrough contributions in machine learning applications.",
            details: "This prestigious award celebrates individuals who have demonstrated exceptional creativity and technical excellence in developing innovative solutions that address real-world challenges. The recognition highlights the importance of pushing boundaries in technology while maintaining practical applicability.",
            tags: ["Innovation", "Excellence", "Leadership"],
            isExpanded: false
        },
        {
            id: 2,
            title: "Published Research Paper",
            description: "Co-authored a paper on advanced neural network architectures.",
            details: "Our research team successfully developed and validated novel neural network architectures that significantly improve performance on complex pattern recognition tasks. The paper was published in a top-tier conference and has been cited by researchers worldwide.",
            tags: ["Research", "Publication", "Collaboration"],
            isExpanded: false
        },
        {
            id: 3,
            title: "Conference Speaker",
            description: "Presented at international tech conferences on AI and ML topics.",
            details: "Had the privilege of sharing insights and experiences at several prestigious technology conferences, including talks on practical applications of machine learning in production environments and the future of AI-driven automation.",
            tags: ["Speaking", "Knowledge Sharing", "Networking"],
            isExpanded: false
        }
    ]);

    const toggleAchievement = (id: number) => {
        setAchievements(prev => 
            prev.map(achievement => 
                achievement.id === id 
                    ? { ...achievement, isExpanded: !achievement.isExpanded }
                    : achievement
            )
        );
    };

    const renderTabContent = () => {
        switch (activeTab) {
            case 'summary':
                return (
                    <div className="bg-[#161920] p-6 rounded-lg shadow-lg max-w-5xl mx-auto">
                        <div className="flex items-center gap-3 mb-6">
                            <h2 className="text-2xl font-bold text-blue-400">Building with Purpose</h2>
                            <GearIcon className="text-blue-400" />
                        </div>
                        <div className="space-y-4 text-gray-300 leading-relaxed">
                            <p>
                                With over a decade of experience in <span className="text-yellow-400 font-semibold">technical leadership</span> and 
                                <span className="text-yellow-400 font-semibold"> project management</span>, I've dedicated my career to transforming 
                                complex challenges into elegant solutions. My journey began at <span className="text-green-400 font-semibold">Stanford University</span> 
                                where I developed a deep passion for <span className="text-magenta-400 font-semibold">artificial intelligence</span> and 
                                <span className="text-magenta-400 font-semibold"> machine learning</span>.
                            </p>
                            <p>
                                Throughout my career, I've led cross-functional teams at <span className="text-green-400 font-semibold">Fortune 500 companies</span>, 
                                specializing in <span className="text-magenta-400 font-semibold">data science</span> and 
                                <span className="text-magenta-400 font-semibold"> cloud architecture</span>. My approach combines technical expertise with 
                                strategic thinking, ensuring that every project delivers measurable business value while advancing technological innovation.
                            </p>
                            <p>
                                I believe in the power of <span className="text-yellow-400 font-semibold">collaborative problem-solving</span> and 
                                <span className="text-yellow-400 font-semibold"> continuous learning</span>. Whether mentoring junior developers, 
                                architecting scalable systems, or driving digital transformation initiatives, I'm committed to building solutions 
                                that make a lasting impact.
                            </p>
                        </div>
                        <div className="flex flex-wrap gap-3 mt-8">
                            {['AI/ML', 'Cloud Architect', 'Data Science', 'Project Management', 'Team Leadership', 'Innovation'].map((tag, index) => (
                                <span 
                                    key={index}
                                    className={`px-4 py-2 rounded-full text-sm font-medium ${
                                        index % 3 === 0 ? 'bg-blue-600/20 text-blue-300' :
                                        index % 3 === 1 ? 'bg-green-600/20 text-green-300' :
                                        'bg-purple-600/20 text-purple-300'
                                    }`}
                                >
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </div>
                );

            case 'education':
                return (
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-5xl mx-auto">
                        <div className="bg-[#161920] p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-700">
                            <h3 className="text-xl font-bold text-blue-400 mb-3">Stanford University</h3>
                            <p className="text-white text-lg mb-4">Master of Science in Computer Science</p>
                            <ul className="space-y-2 text-gray-300">
                                <li>• Advanced Machine Learning Algorithms</li>
                                <li>• Distributed Systems & Cloud Computing</li>
                                <li>• Research Methods in AI</li>
                            </ul>
                        </div>
                        <div className="bg-[#161920] p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-700">
                            <h3 className="text-xl font-bold text-blue-400 mb-3">University of California, Berkeley</h3>
                            <p className="text-white text-lg mb-4">Bachelor of Science in Engineering</p>
                            <ul className="space-y-2 text-gray-300">
                                <li>• Software Engineering Principles</li>
                                <li>• Data Structures & Algorithms</li>
                                <li>• Computer Architecture</li>
                            </ul>
                        </div>
                    </div>
                );

            case 'achievements':
                return (
                    <div className="space-y-6 max-w-5xl mx-auto">
                        {achievements.map((achievement) => (
                            <div key={achievement.id} className="bg-[#161920] p-6 rounded-lg shadow-lg border border-gray-700">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <StarIcon className="text-yellow-400" />
                                        <h3 className="text-xl font-bold text-blue-400">{achievement.title}</h3>
                                    </div>
                                    <button
                                        onClick={() => toggleAchievement(achievement.id)}
                                        className="text-gray-400 hover:text-white transition-colors duration-200"
                                    >
                                        {achievement.isExpanded ? <ChevronDownIcon /> : <ChevronRightIcon />}
                                    </button>
                                </div>
                                <p className="text-white mt-3">{achievement.description}</p>
                                
                                {achievement.isExpanded && (
                                    <div className="mt-6 animate-fade-in">
                                        <hr className="border-gray-700 mb-4" />
                                        <p className="text-gray-300 mb-4 leading-relaxed">{achievement.details}</p>
                                        <div className="flex flex-wrap gap-2">
                                            {achievement.tags.map((tag, index) => (
                                                <span 
                                                    key={index}
                                                    className="px-3 py-1 bg-blue-600/20 text-blue-300 rounded-full text-sm"
                                                >
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                );

            default:
                return null;
        }
    };

    return (
        <PageShell title="About Me" className="text-center">
            {/* Tabs Section */}
            <div className="flex justify-center mb-8">
                <div className="flex bg-gray-800 rounded-full p-1">
                    {(['summary', 'education', 'achievements'] as TabType[]).map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`px-6 py-3 rounded-full text-sm font-medium transition-all duration-200 ${
                                activeTab === tab
                                    ? 'bg-blue-600 text-white shadow-lg'
                                    : 'text-white hover:bg-gray-700'
                            }`}
                        >
                            {tab.charAt(0).toUpperCase() + tab.slice(1)}
                        </button>
                    ))}
                </div>
            </div>

            {/* Tab Content */}
            <div className="mb-12">
                {renderTabContent()}
            </div>

            {/* Professional Affiliations Section */}
            <section className="text-center">
                <h2 className="text-3xl font-bold text-white mb-8">Professional Affiliations</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
                    {[
                        "Member, American Society of Microbiology",
                        "Fellow, Institute of Electrical and Electronics Engineers",
                        "Member, Association for Computing Machinery",
                        "Advisory Board, Technology Innovation Council"
                    ].map((affiliation, index) => (
                        <div 
                            key={index}
                            className="bg-gray-800/50 p-6 rounded-lg border border-gray-700 hover:scale-105 hover:shadow-lg transition-all duration-300"
                        >
                            <p className="text-white text-lg">{affiliation}</p>
                        </div>
                    ))}
                </div>
            </section>
        </PageShell>
    );
};

export default AboutPage;