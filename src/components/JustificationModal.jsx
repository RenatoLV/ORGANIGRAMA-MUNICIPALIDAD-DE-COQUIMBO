import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, FileText } from 'lucide-react';
import ComplianceChart from './ComplianceChart';

const JustificationModal = ({ isOpen, onClose, nodeData }) => {
    if (!isOpen || !nodeData) return null;

    // Helper to process text into paragraphs and lists
    const renderContent = (text) => {
        if (!text) return null;
        return text.split('\n').map((line, index) => {
            const trimmed = line.trim();
            if (!trimmed) return <br key={index} />;

            if (trimmed.startsWith('**') && trimmed.endsWith('**')) {
                return <h3 key={index} className="text-lg font-bold text-coquimbo-navy dark:text-coquimbo-gold mt-6 mb-3 border-b border-slate-200 dark:border-slate-700 pb-1">{trimmed.replace(/\*\*/g, '')}</h3>;
            }
            if (trimmed.startsWith('##')) {
                return <h2 key={index} className="text-xl font-bold text-coquimbo-blue dark:text-white mt-8 mb-4">{trimmed.replace(/##/g, '')}</h2>;
            }
            if (trimmed.startsWith('* ')) {
                return (
                    <li key={index} className="ml-4 pl-2 text-slate-700 dark:text-slate-300 mb-2 list-disc marker:text-coquimbo-gold">
                        {trimmed.substring(2)}
                    </li>
                );
            }
            // Handle "NO CUBIERTO" highlighting
            if (trimmed.includes('NO CUBIERTO')) {
                const parts = trimmed.split('NO CUBIERTO');
                return (
                    <p key={index} className="mb-3 text-slate-700 dark:text-slate-300 leading-relaxed">
                        {parts[0]}
                        <span className="inline-block px-2 py-0.5 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 font-bold rounded text-sm border border-red-200 dark:border-red-800">
                            NO CUBIERTO
                        </span>
                        {parts[1]}
                    </p>
                );
            }

            return <p key={index} className="mb-3 text-slate-700 dark:text-slate-300 leading-relaxed text-justify">{trimmed}</p>;
        });
    };

    return (
        <AnimatePresence>
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={onClose}
                    className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
                />
                <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: 20 }}
                    className="relative w-full max-w-4xl max-h-[90vh] bg-white dark:bg-slate-900 rounded-2xl shadow-2xl overflow-hidden flex flex-col border border-slate-200 dark:border-slate-700"
                >
                    {/* Header */}
                    <div className="flex items-center justify-between p-6 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
                        <div className="flex items-center gap-4">
                            <div className="p-3 bg-coquimbo-navy/10 dark:bg-coquimbo-gold/10 rounded-xl text-coquimbo-navy dark:text-coquimbo-gold">
                                <FileText size={28} />
                            </div>
                            <div>
                                <h2 className="text-2xl font-bold text-coquimbo-navy dark:text-white leading-tight">
                                    {nodeData.title}
                                </h2>
                                {nodeData.role && (
                                    <span className="inline-block mt-1 px-3 py-0.5 bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300 text-[10px] font-bold uppercase tracking-wider rounded-full">
                                        {nodeData.role}
                                    </span>
                                )}
                            </div>
                        </div>
                        <button
                            onClick={onClose}
                            className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors"
                        >
                            <X size={24} />
                        </button>
                    </div>

                    {/* Content */}
                    <div className="flex-1 overflow-y-auto p-6 sm:p-8 custom-scrollbar">
                        <div className="prose prose-slate dark:prose-invert max-w-none">
                            {renderContent(nodeData.content)}
                        </div>

                        {/* Chart Section */}
                        {nodeData.chartData && (
                            <div className="mt-8 pt-8 border-t border-slate-200 dark:border-slate-700">
                                <ComplianceChart
                                    data={nodeData.chartData}
                                    title={nodeData.chartTitle || "Cumplimiento de Funciones (Reglamento Vigente)"}
                                />
                            </div>
                        )}
                    </div>
                </motion.div>
            </div>
        </AnimatePresence>
    );
};

export default JustificationModal;
