import React from 'react';
import { motion } from 'framer-motion';

const ComplianceChart = ({ data, title }) => {
    if (!data || data.length === 0) return null;

    return (
        <div className="w-full my-8 p-6 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-700">
            <h3 className="text-lg font-bold text-center mb-6 text-coquimbo-navy dark:text-white uppercase tracking-wide">
                {title}
            </h3>

            <div className="relative h-64 flex items-end justify-between gap-2 px-2">
                {/* Y-Axis Grid Lines */}
                <div className="absolute inset-0 flex flex-col justify-between pointer-events-none opacity-30">
                    {[100, 75, 50, 25, 0].map((val) => (
                        <div key={val} className="w-full border-t border-slate-400 dark:border-slate-500 flex items-center">
                            <span className="text-[10px] text-slate-500 dark:text-slate-400 -mt-4 ml-1">{val}%</span>
                        </div>
                    ))}
                </div>

                {/* Bars */}
                {data.map((item, index) => (
                    <div key={index} className="relative flex flex-col items-center justify-end h-full flex-1 group">
                        {/* Tooltip */}
                        <div className="absolute bottom-full mb-2 opacity-0 group-hover:opacity-100 transition-opacity bg-slate-800 text-white text-xs p-2 rounded pointer-events-none z-10 w-32 text-center shadow-lg">
                            <p className="font-bold">{item.value}%</p>
                            <p className="text-[10px] leading-tight mt-1">{item.label}</p>
                        </div>

                        {/* Percentage Label */}
                        <span className="text-[10px] font-bold mb-1 text-slate-600 dark:text-slate-300">
                            {item.value > 0 ? `${item.value}%` : '0%'}
                        </span>

                        {/* Bar */}
                        <motion.div
                            initial={{ height: 0 }}
                            animate={{ height: `${item.value}%` }}
                            transition={{ duration: 0.8, delay: index * 0.05, ease: "easeOut" }}
                            className="w-full max-w-[30px] rounded-t-sm shadow-sm hover:brightness-110 transition-all"
                            style={{ backgroundColor: item.color }}
                        />

                        {/* X-Axis Label */}
                        <div className="mt-2 h-6 flex items-center justify-center">
                            <span className="text-[10px] font-medium text-slate-500 dark:text-slate-400 text-center leading-none">
                                {item.id}
                            </span>
                        </div>
                    </div>
                ))}
            </div>
            <div className="mt-4 text-center">
                <p className="text-xs text-slate-500 dark:text-slate-400 italic">
                    * Pase el cursor sobre las barras para ver el detalle de la función.
                </p>
            </div>
        </div>
    );
};

export default ComplianceChart;
