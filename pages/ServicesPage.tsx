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
    const tabLabels: Record<TabType, string> = {
        summary: 'Summary',
        education: 'Media',
        achievements: 'My Process'
    };
    const [achievements, setAchievements] = useState<Achievement[]>([
        {
            id: 1,
            title: "1. Discovery & Information Gathering",
            description: "",
            details: "Every project starts with clarity. I gather requirements, understand user needs, and define the problem. Instead of trying to ‘do it all at once,’ I break things down into a backlog of clear, manageable tasks. Each item has a purpose, a priority, and a value.",
            tags: ["Innovation", "Excellence", "Leadership"],
            isExpanded: false
        },
        {
            id: 2,
            title: "2. Sprint Planning & Strategy",
            description: "",
            details: "With the vision set, I organize tasks into sprints, focused periods where progress is made step by step. I map out deliverables, define goals for the sprint, and ensure there’s a shared understanding of what success looks like. Planning is never rigid; it’s a roadmap that adapts as new insights appear.",
            tags: ["Research", "Publication", "Collaboration"],
            isExpanded: false
        },
        {
            id: 3,
            title: "3. Build & Iterate",
            description: "",
            details: "Here’s where ideas turn into reality. I deliver in increments, not in a ‘big reveal’ at the end. This ensures early feedback, fast learning, and continuous refinement. Whether it’s building automation, analyzing data, or managing a project, I focus on creating value quickly and building upon it.",
            tags: ["Speaking", "Knowledge Sharing", "Networking"],
            isExpanded: false
        },
        {
            id: 4,
            title: "4. Feedback & Adaptation",
            description: "",
            details: "Agile is all about listening. After each iteration, I collect feedback from stakeholders, test results, and measure outcomes. What worked? What didn’t? Then I adapt. This feedback loop ensures that solutions evolve with the problem and stay aligned with real needs.",
            tags: ["Speaking", "Knowledge Sharing", "Networking"],
            isExpanded: false
        },
        {
            id: 5,
            title: "5. Review & Retrospective",
            description: "",
            details: "Every sprint ends with reflection. I review the outcomes, celebrate wins, and identify areas for improvement. This isn’t just about the product,  it’s about the process and the team. By continuously learning, I make each cycle smoother, faster, and more impactful.",
            tags: ["Speaking", "Knowledge Sharing", "Networking"],
            isExpanded: false
        },
        {
            id: 6,
            title: "6. Delivery & Continuous Growth",
            description: "",
            details: "Delivery isn’t the finish line, it’s the launch pad. Once a solution is live, I monitor results, track performance, and look for ways to improve. Growth is ongoing, and every delivery sets the stage for the next iteration.",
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
                    <div className="p-6 rounded-lg shadow-lg max-w-5xl mx-auto border border-gray-700">
                        <div className="flex items-center gap-3 mb-6">
                            <h2 className="text-2xl font-bold text-blue-400">A little about me</h2>
                            <GearIcon className="text-blue-400" />
                        </div>
                        <div className="space-y-4 text-gray-300 leading-relaxed">
                            <p>
                            I’ve always had the kind of brain that refuses to sit still, part entrepreneur, part tech nerd, part “let’s see if I can automate my life so I never have to copy paste again.”</p>

<p>My journey started with an entrepreneurial itch: the kind that won’t let you settle for “that’s just how it’s done.” It pushed me to take risks, learn fast, and create solutions that actually matter.</p>

<p>That drive to build and solve problems eventually took me into the <span className="text-yellow-400 font-semibold"> banking world</span>, where I’ve spent the last few years helping incapable clients and families who’ve lost loved ones in the <span className="text-yellow-400 font-semibold"> Estate department.</span> I’m grateful to have made a real contribution even if, as I like to say, it was with my “small fingers.”</p>

<p>But before all that, I had a love affair with <span className="text-green-400 font-semibold"> computer science </span> It taught me logic, algorithms, and that semicolons can ruin your whole night. That background made me dangerous in the best way: I’ve used it to tackle problems in my current role, from building <span className="text-green-400 font-semibold"> Power Automate flows</span> that assign emails faster than you can say “inbox zero,” to taming <span className="text-green-400 font-semibold"> IBM mainframes with VBA</span> so employees spend less time copying data and more time breathing.</p>
                            
<p>Recently, my curiosity has expanded into <span className="text-green-400 font-semibold">data analytics</span>. 
                            I see data not just as numbers, but as stories waiting to be told; stories that guide smarter decisions. To me, numbers are like gossip: they always reveal what’s really happening behind the scenes. Whether it’s tracking employee productivity, spotting workflow trends, or building dashboards that actually make sense, I love turning raw data into “aha!” moments.</p>

<p>To make sure my big ideas didn’t just stay “cool side projects,” I earned my <span className="text-yellow-400 font-semibold"> Project Management Professional (PMP) certification</span>. Now I can officially say I manage projects like a pro, not just scribble to-do lists on sticky notes (though I’ll always love a good sticky note).</p>
 
<p>So here I am: standing at the intersection of<span className="text-green-400 font-semibold"> finance, tech, and data</span>, armed with curiosity, a sense of humor, and just enough automation skills to make coworkers ask, “Wait… how did you do that?”
For me, every project is a chance to push limits, deliver value, and grow stronger as both a professional and an entrepreneur.</p>

                            
                            
                        </div>
                       
                    </div>
                );

            case 'education':
                return (
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-5xl mx-auto">
                        <div className="p-6 rounded-lg border border-gray-700 hover:scale-105 hover:shadow-lg transition-all duration-300">
                            <h3 className="text-xl font-bold text-blue-400 mb-3">Stanford University</h3>
                            <p className="text-white text-lg mb-4">Master of Science in Computer Science</p>
                            <ul className="space-y-2 text-gray-300">
                                <li>• Advanced Machine Learning Algorithms</li>
                                <li>• Distributed Systems & Cloud Computing</li>
                                <li>• Research Methods in AI</li>
                            </ul>
                        </div>
                        <div className="p-6 rounded-lg border border-gray-700 hover:scale-105 hover:shadow-lg transition-all duration-300">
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
                        <div className="text-center">
                            <p className="text-white text-lg leading-relaxed max-w-3xl mx-auto px-4">
                                No matter if I’m analyzing data, automating a workflow, managing a project, or building something new, I approach every challenge with the mindset that progress is best made in iterations, small steps that add up to big impact. My process is rooted in Agile methodology, which means adaptability, collaboration, and continuous improvement are always at the center.
                            </p>
                        </div>
                        {achievements.map((achievement) => (
                            <div key={achievement.id} className="p-6 rounded-lg shadow-lg border border-gray-700">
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
        <div className="bg-black min-h-screen">
        <PageShell title="About Me" className="text-center">
            {/* Tabs Section */}
            <div className="flex justify-center mb-8">
                <div className="flex rounded-full p-1 border border-gray-700">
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
                            {tabLabels[tab]}
                        </button>
                    ))}
                </div>
            </div>

            {/* Tab Content */}
            <div className="mb-12">
                {renderTabContent()}
            </div>

            {activeTab === 'achievements' && (
                <div className="max-w-5xl mx-auto mb-12">
                    <p className="text-white text-lg text-center leading-relaxed max-w-3xl mx-auto px-4">
                        In short: My process is simple: start small, deliver fast, learn often, and grow continuously. Agile isn’t just a methodology I know; it’s how I work, think, and solve problems.
                    </p>
                </div>
            )}

            {/* Professional Affiliations Section */}
            <section className="text-center">
                <h2 className="text-3xl font-bold text-white mb-8">Professional Affiliations</h2>        
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-5xl mx-auto">
                    <div className="p-6 rounded-lg border border-gray-700 hover:scale-105 hover:shadow-lg transition-all duration-300">
                        <h3 className="text-xl font-bold text-blue-400 mb-3">🌟 Current Memberships & Fellowships</h3>
                        
                        <ul className="space-y-2 text-gray-300">
                            <li>• ChangemakerXchange — Global network of social innovators driving impact through collaboration.
                            </li>
                            <li>• Watson Scholar / Incubator — Selected for an international program supporting entrepreneurs tackling the world’s toughest challenges.</li>
                            <li>• Greenpreneurs Program — Part of a community of innovators building sustainable business solutions.
                            </li>
                            <li>• Student Energy — Engaged in global youth-led initiatives for clean energy and sustainability.</li>
                            <li>• PMI Montreal (Project Management Institute) — Member of the world’s leading project management association, local Montreal chapter.
                            </li>
                        </ul>
                    </div>
                    <div className="p-6 rounded-lg border border-gray-700 hover:scale-105 hover:shadow-lg transition-all duration-300">
                        <h3 className="text-xl font-bold text-blue-400 mb-3">🌍 Networks & Communities I’ve Worked With</h3>
                        <p className="text-white text-lg mb-4"></p>
                        <ul className="space-y-2 text-gray-300">
                            <li>• YouthConnekt Africa — Connected youth to opportunities for entrepreneurship and leadership development.</li>
                            <li>• Rotaract (Rotary International) — Contributed to service projects and leadership initiatives.</li>
                            <li>• Business of Conservation Conference & Climate Week NY — Speaker at global platforms for conservation and climate solutions.</li>
                        </ul>
                    </div>
                    <div className="p-6 rounded-lg border border-gray-700 hover:scale-105 hover:shadow-lg transition-all duration-300">
                        <h3 className="text-xl font-bold text-blue-400 mb-3">🚀 Future Affiliations & Aspirations</h3>
                        <p className="text-white text-lg mb-4"></p>
                        <ul className="space-y-2 text-gray-300">
                            <li>• </li>
                           
                        </ul>
                    </div>
                </div>
            </section>
        </PageShell>
        </div>
    );
};

export default AboutPage;