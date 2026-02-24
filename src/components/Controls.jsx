import React, { useState } from 'react';
import { ZoomIn, ZoomOut, Maximize, RefreshCw, Info, Sun, Moon, Layers } from 'lucide-react';
import { cn } from '../lib/utils';

const Controls = ({ onZoomIn, onZoomOut, onFitView, onRestart, onInfo, isDark, onToggleTheme, viewState, onToggleReglamento, onToggleDireccion, showStaff, onToggleStaff, onExpandAll }) => {
    const [isSpinning, setIsSpinning] = useState(false);

    const handleRestart = () => {
        setIsSpinning(true);
        onRestart();
        setTimeout(() => setIsSpinning(false), 700);
    };

    return (
        <div className="fixed bottom-4 left-1/2 -translate-x-1/2 flex flex-col md:flex-row items-center gap-1.5 md:gap-3 p-1.5 md:p-2 bg-white/90 dark:bg-slate-800/90 backdrop-blur-md rounded-2xl border border-slate-200 dark:border-slate-700 shadow-2xl z-50 transition-colors duration-300 w-[95vw] max-w-fit md:w-auto">

            {/* Top Row: Icons */}
            <div className="flex items-center justify-between w-full md:w-auto gap-1 md:gap-2">
                {/* Zoom Controls */}
                <div className="flex items-center gap-0.5 md:gap-1">
                    <button
                        onClick={onZoomOut}
                        className="p-2 text-slate-500 dark:text-slate-400 hover:text-coquimbo-navy dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
                        title="Alejar"
                    >
                        <ZoomOut size={18} className="md:w-5 md:h-5" />
                    </button>
                    <button
                        onClick={onFitView}
                        className="p-2 text-coquimbo-blue dark:text-coquimbo-gold hover:text-coquimbo-navy dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
                        title="Ver Todo"
                    >
                        <Maximize size={18} className="md:w-5 md:h-5" />
                    </button>
                    <button
                        onClick={onZoomIn}
                        className="p-2 text-slate-500 dark:text-slate-400 hover:text-coquimbo-navy dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
                        title="Acercar"
                    >
                        <ZoomIn size={18} className="md:w-5 md:h-5" />
                    </button>
                </div>

                {/* Divider */}
                <div className="w-px h-6 bg-slate-200 dark:bg-slate-700 mx-0.5 md:mx-1" />

                {/* Action Icons */}
                <div className="flex items-center gap-1">
                    <button
                        onClick={handleRestart}
                        className="p-2 text-slate-500 dark:text-slate-400 hover:text-coquimbo-navy dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
                        title="Reiniciar Cascada"
                    >
                        <RefreshCw size={18} className={cn("md:w-5 md:h-5 transition-transform duration-700 ease-in-out", isSpinning && "rotate-[360deg]")} />
                    </button>

                    <button
                        onClick={onExpandAll}
                        className="p-2 text-slate-500 dark:text-slate-400 hover:text-coquimbo-navy dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
                        title="Desplegar Todo"
                    >
                        <Layers size={18} className="md:w-5 md:h-5" />
                    </button>

                    <button
                        onClick={onToggleTheme}
                        className="p-2 text-slate-500 dark:text-slate-400 hover:text-coquimbo-navy dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
                        title={isDark ? "Modo Claro" : "Modo Oscuro"}
                    >
                        {isDark ? <Sun size={18} className="md:w-5 md:h-5" /> : <Moon size={18} className="md:w-5 md:h-5" />}
                    </button>
                </div>
            </div>

            {/* Bottom Row: Toggles */}
            <div className="flex items-center gap-2 w-full md:w-auto justify-center">
                <button
                    onClick={onToggleReglamento}
                    className={cn(
                        "flex-1 md:flex-none flex items-center justify-center gap-2 px-3 py-1.5 rounded-lg transition-colors font-bold text-[10px] md:text-xs whitespace-nowrap",
                        viewState === 'vigente'
                            ? "bg-coquimbo-gold text-coquimbo-navy hover:bg-yellow-500"
                            : "bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-300 dark:hover:bg-slate-600"
                    )}
                >
                    {viewState === 'vigente' ? 'Ver Propuesta' : 'Ver Reglamento'}
                </button>

                <button
                    onClick={onToggleDireccion}
                    className={cn(
                        "flex-1 md:flex-none flex items-center justify-center gap-2 px-3 py-1.5 rounded-lg transition-colors font-bold text-[10px] md:text-xs whitespace-nowrap",
                        viewState === 'direccion'
                            ? "bg-coquimbo-gold text-coquimbo-navy hover:bg-yellow-500"
                            : "bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-300 dark:hover:bg-slate-600"
                    )}
                >
                    {viewState === 'direccion' ? 'Ver Propuesta' : 'Ver Prop. Dirección'}
                </button>

                <button
                    onClick={onToggleStaff}
                    className={cn(
                        "flex-1 md:flex-none flex items-center justify-center gap-2 px-3 py-1.5 rounded-lg transition-colors font-bold text-[10px] md:text-xs whitespace-nowrap",
                        showStaff
                            ? "bg-coquimbo-gold text-coquimbo-navy hover:bg-yellow-500"
                            : "bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-300 dark:hover:bg-slate-600"
                    )}
                    title={showStaff ? "Ocultar personas de la vista" : "Mostrar personas en el organigrama"}
                >
                    {showStaff ? "Ocultar Personal" : "Ver Personal"}
                </button>
            </div>
        </div>
    );
};

export default Controls;
