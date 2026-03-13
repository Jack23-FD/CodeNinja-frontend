import React from 'react';
import { HelpCircle, Book, MessageSquare, Shield, Zap, Globe } from 'lucide-react';

const Help = () => {
    const helpSections = [
        {
            title: "Getting Started",
            icon: <Zap className="w-6 h-6 text-indigo-500" />,
            description: "Learn how to upload and manage your first static project.",
            steps: [
                "Navigate to the Upload page from the sidebar.",
                "Zip your static files (HTML, CSS, JS).",
                "Ensure index.html is in the root of your zip.",
                "Give your project a name and click Upload."
            ]
        },
        {
            title: "Project Management",
            icon: <Book className="w-6 h-6 text-blue-500" />,
            description: "Manage your deployed projects efficiently.",
            steps: [
                "View all projects on your Dashboard.",
                "Click a project to see detailed file structures.",
                "Delete projects you no longer need.",
                "Preview your site directly from the dashboard."
            ]
        },
        {
            title: "Security & Privacy",
            icon: <Shield className="w-6 h-6 text-green-500" />,
            description: "We take your data security seriously.",
            steps: [
                "All uploads are stored securely.",
                "Only you can access your project files.",
                "We use industry-standard encryption.",
                "Regular backups ensure your data is safe."
            ]
        }
    ];

    return (
        <div className="p-8 max-w-6xl mx-auto animate-in">
            <header className="mb-12">
                <h1 className="text-4xl font-bold text-slate-900 mb-4 flex items-center gap-3">
                    <HelpCircle className="w-10 h-10 text-indigo-600" />
                    Help & Instructions
                </h1>
                <p className="text-lg text-slate-600">
                    Everything you need to know about using Zeno Deployment Platform.
                </p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {helpSections.map((section, idx) => (
                    <div key={idx} className="glass-card p-6 flex flex-col h-full bg-white transition-all hover:shadow-2xl">
                        <div className="mb-4 bg-slate-50 w-12 h-12 rounded-xl flex items-center justify-center">
                            {section.icon}
                        </div>
                        <h2 className="text-xl font-semibold text-slate-900 mb-2">{section.title}</h2>
                        <p className="text-slate-600 mb-6 flex-grow">{section.description}</p>
                        <ul className="space-y-3">
                            {section.steps.map((step, sIdx) => (
                                <li key={sIdx} className="flex gap-2 text-sm text-slate-500">
                                    <span className="text-indigo-500 font-bold">•</span>
                                    {step}
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>

            <section className="mt-16 glass-card p-8 bg-indigo-600 text-white flex flex-col md:flex-row items-center justify-between gap-8">
                <div>
                    <h2 className="text-2xl font-bold mb-2">Still need help?</h2>
                    <p className="text-indigo-100 italic">Our support team is here to help you 24/7.</p>
                </div>
                <button className="px-8 py-3 bg-white text-indigo-600 rounded-xl font-bold hover:bg-slate-100 transition-colors flex items-center gap-2">
                    <MessageSquare className="w-5 h-5" />
                    Contact Support
                </button>
            </section>
        </div>
    );
};

export default Help;
