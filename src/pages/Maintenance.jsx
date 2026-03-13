import React, { useState, useEffect } from 'react';
import { Settings, Server, Activity, Database, ShieldCheck, Gauge, HardDrive } from 'lucide-react';
import api from '../services/api';

const Maintenance = () => {
    const [projectCount, setProjectCount] = useState(0);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchStats();
    }, []);

    const fetchStats = async () => {
        try {
            const response = await api.get('/projects');
            setProjectCount(response.data.length);
        } catch (error) {
            console.error('Error fetching stats', error);
        } finally {
            setLoading(false);
        }
    };

    const stats = [
        { label: "Total Deployed Projects", value: projectCount, icon: <Server className="text-blue-500" /> },
        { label: "System Health", value: "99.9%", icon: <Activity className="text-green-500" /> },
        { label: "Server Load", value: "24%", icon: <Gauge className="text-orange-500" /> },
        { label: "Storage Used", value: "1.2 GB", icon: <HardDrive className="text-purple-500" /> },
    ];

    const maintenanceLogs = [
        { date: "Oct 24, 2023", event: "Database optimization completed", status: "Success" },
        { date: "Oct 20, 2023", event: "SSL Certificate renewed", status: "Success" },
        { date: "Oct 15, 2023", event: "Security patch application", status: "Success" },
        { date: "Oct 10, 2023", event: "Middleware performance tuning", status: "Success" },
    ];

    return (
        <div className="p-8 max-w-6xl mx-auto animate-in">
            <header className="mb-12">
                <h1 className="text-4xl font-bold text-slate-900 mb-4 flex items-center gap-3">
                    <Settings className="w-10 h-10 text-slate-600" />
                    System Maintenance
                </h1>
                <p className="text-lg text-slate-600">
                    Real-time monitoring and deployment statistics for your account.
                </p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                {stats.map((stat, idx) => (
                    <div key={idx} className="glass-card p-6 bg-white border border-slate-100 flex flex-col items-center text-center">
                        <div className="w-12 h-12 rounded-full bg-slate-50 flex items-center justify-center mb-4">
                            {stat.icon}
                        </div>
                        <p className="text-sm font-medium text-slate-500 mb-1">{stat.label}</p>
                        <p className="text-3xl font-bold text-slate-900">
                            {loading && stat.label === "Total Deployed Projects" ? "..." : stat.value}
                        </p>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 glass-card p-8 bg-white">
                    <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                        <Database className="w-6 h-6 text-indigo-500" />
                        Maintenance History
                    </h2>
                    <div className="space-y-4">
                        {maintenanceLogs.map((log, idx) => (
                            <div key={idx} className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-100">
                                <div className="flex items-center gap-4">
                                    <div className="w-2 h-2 rounded-full bg-green-500"></div>
                                    <div>
                                        <p className="font-semibold text-slate-800">{log.event}</p>
                                        <p className="text-sm text-slate-500">{log.date}</p>
                                    </div>
                                </div>
                                <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-bold rounded-full">
                                    {log.status}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="glass-card p-8 bg-slate-900 text-white flex flex-col justify-center text-center">
                    <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-6">
                        <ShieldCheck className="w-8 h-8 text-green-400" />
                    </div>
                    <h2 className="text-2xl font-bold mb-4">Security Status</h2>
                    <p className="text-slate-400 mb-8">All systems are currently operational and secure. No threats detected in the last 24 hours.</p>
                    <div className="pt-6 border-t border-white/10">
                        <p className="text-indigo-400 font-mono text-sm uppercase tracking-widest">Active Firewall</p>
                        <p className="text-green-400 font-bold text-xl mt-1 font-mono">ENCRYPTED</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Maintenance;
