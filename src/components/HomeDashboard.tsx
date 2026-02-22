import { Play, TrendingUp, Zap, Server } from 'lucide-react';

export function HomeDashboard({ onNavigate }: { onNavigate: (app: string) => void }) {
    return (
        <div className="h-full flex flex-col gap-8 animate-fade-in p-8 pt-12 overflow-y-auto">

            {/* Welcome Banner */}
            <div className="relative overflow-hidden rounded-2xl border border-neonCyan/30 bg-gradient-to-r from-panelBg to-[#060B14] p-8">
                <div className="absolute top-0 right-0 w-64 h-64 bg-neonCyan/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                <div className="relative z-10 flex items-center justify-between">
                    <div>
                        <h1 className="text-4xl font-light font-mono mb-2">Automaton <span className="font-bold text-neonCyan">Core</span></h1>
                        <p className="text-gray-400 max-w-xl">
                            Enterprise-grade autonomous agent orchestration platform. 14 agents online. Systems nominal.
                        </p>
                    </div>
                    <button
                        onClick={() => onNavigate('MISSION_CONTROL')}
                        className="flex items-center gap-2 bg-neonCyan/10 hover:bg-neonCyan/20 text-neonCyan border border-neonCyan/50 px-6 py-3 rounded-lg font-mono font-bold transition-all group"
                    >
                        <Play className="w-5 h-5 fill-neonCyan group-hover:scale-110 transition-transform" />
                        ENTER MISSION CONTROL
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {/* Quick Stats */}
                <div className="bg-panelBg border border-panelBorder rounded-xl p-6 group hover:border-gray-600 transition-colors">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-sm font-mono tracking-widest text-gray-500">OPERATING EFFICIENCY</h3>
                        <Zap className="w-5 h-5 text-yellow-400/80" />
                    </div>
                    <div className="text-3xl font-mono font-light text-white mb-2">98.4%</div>
                    <div className="flex items-center gap-2 text-xs text-green-400">
                        <TrendingUp className="w-3 h-3" />
                        <span>+2.1% from last week</span>
                    </div>
                </div>

                <div className="bg-panelBg border border-panelBorder rounded-xl p-6 group hover:border-gray-600 transition-colors">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-sm font-mono tracking-widest text-gray-500">ACTIVE TASKS</h3>
                        <Server className="w-5 h-5 text-deptDev/80" />
                    </div>
                    <div className="text-3xl font-mono font-light text-white mb-2">12</div>
                    <p className="text-xs text-gray-500">Across 3 departments</p>
                </div>

                <div className="bg-panelBg border border-panelBorder rounded-xl p-6 group hover:border-gray-600 transition-colors cursor-pointer" onClick={() => onNavigate('PROJECTS')}>
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-sm font-mono tracking-widest text-gray-500">OPEN PROJECTS</h3>
                        <span className="w-2 h-2 rounded-full bg-deptCreative animate-pulse"></span>
                    </div>
                    <div className="text-3xl font-mono font-light text-white mb-2">4</div>
                    <p className="text-xs text-gray-400 group-hover:text-white transition-colors">View Kanban Board &rarr;</p>
                </div>

                <div className="bg-panelBg border border-panelBorder rounded-xl p-6 group hover:border-gray-600 transition-colors cursor-pointer" onClick={() => onNavigate('MONITORING')}>
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-sm font-mono tracking-widest text-gray-500">API USAGE</h3>
                        <span className="text-[10px] bg-red-500/10 text-red-400 border border-red-500/30 px-2 py-0.5 rounded uppercase font-bold">High Load</span>
                    </div>
                    <div className="text-3xl font-mono font-light text-white mb-2">4.2M</div>
                    <p className="text-xs text-gray-500 font-mono">Requests this billing cycle</p>
                </div>
            </div>

            {/* Recent Activity Feed */}
            <div className="border border-panelBorder bg-panelBg rounded-xl p-6 flex-1 min-h-[300px]">
                <h3 className="font-mono tracking-widest text-gray-400 mb-6 pb-4 border-b border-gray-800">SYSTEM EVENT LOG</h3>
                <div className="space-y-4">
                    {/* Mock Events */}
                    <div className="flex gap-4 items-start">
                        <div className="mt-1 w-2 h-2 rounded-full bg-green-500"></div>
                        <div>
                            <p className="text-sm text-gray-300">System boot sequence completed successfully. All 14 agents initialized.</p>
                            <p className="text-xs font-mono text-gray-600 mt-1">08:00:01 AM • CORE</p>
                        </div>
                    </div>
                    <div className="flex gap-4 items-start">
                        <div className="mt-1 w-2 h-2 rounded-full bg-deptResearch"></div>
                        <div>
                            <p className="text-sm text-gray-300">Atlas compiled daily competitive analysis report.</p>
                            <p className="text-xs font-mono text-gray-600 mt-1">08:30:15 AM • RESEARCH DEPT</p>
                        </div>
                    </div>
                    <div className="flex gap-4 items-start">
                        <div className="mt-1 w-2 h-2 rounded-full bg-deptCreative"></div>
                        <div>
                            <p className="text-sm text-gray-300">Pixel uploaded 5 new design assets to Project [Alpha].</p>
                            <p className="text-xs font-mono text-gray-600 mt-1">09:15:42 AM • CREATIVE DEPT</p>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    );
}
