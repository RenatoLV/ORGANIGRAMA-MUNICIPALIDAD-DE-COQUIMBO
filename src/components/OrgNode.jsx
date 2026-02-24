import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Users, FileText, Shield, BarChart, Eye, ChevronDown, ChevronRight, Briefcase, LayoutGrid, HeartHandshake, Info, Hammer } from 'lucide-react';
import { cn } from '../lib/utils';
import { justificationData } from '../data/justificationData';

const nodeVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
        opacity: 1,
        scale: 1,
        transition: { duration: 0.5, type: "spring", stiffness: 80, damping: 15 }
    },
    exit: { opacity: 0, scale: 0.9, transition: { duration: 0.3 } }
};

const getIcon = (role) => {
    switch (role?.toLowerCase()) {
        case 'dirección': return <Shield className="w-6 h-6" />;
        case 'asesoría': return <FileText className="w-5 h-5" />;
        case 'control': return <Eye className="w-5 h-5" />;
        case 'departamento': return <Users className="w-6 h-6" />;
        case 'oficina': return <Briefcase className="w-5 h-5" />;
        case 'unidad': return <BarChart className="w-4 h-4" />;
        case 'comité': return <Users className="w-5 h-5" />;
        case 'secretaría': return <FileText className="w-5 h-5" />;
        case 'administrativo': return <FileText className="w-5 h-5" />;
        case 'apoyo': return <HeartHandshake className="w-5 h-5" />;
        case 'área': return <LayoutGrid className="w-5 h-5" />;
        default: return <User className="w-5 h-5" />;
    }
};

const OrgNode = ({ node, level = 0, defaultExpanded = false, onOpenModal, showStaff = false, onCenterNode, expandAllTrigger, collapseAllTrigger }) => {
    const [isExpanded, setIsExpanded] = useState(defaultExpanded || level === 0);
    const hasChildren = node.children && node.children.length > 0;
    const isRoot = level === 0;
    const layout = node.layout || 'horizontal'; // horizontal, vertical, right
    const isRight = layout === 'right';
    const isVertical = layout === 'vertical';
    const hasJustification = justificationData[node.id];

    // Separate children by position
    // Separate children by position and filter staff if needed
    const filterStaff = (children) => {
        if (!children) return [];
        if (showStaff) return children;
        return children.filter(c => !c.isStaff);
    };

    const visibleChildren = filterStaff(node.children);
    const leftNodes = visibleChildren?.filter(c => c.position === 'left') || [];
    const rightNodes = visibleChildren?.filter(c => c.position === 'right') || [];
    const bottomNodes = visibleChildren?.filter(c => !c.position || c.position === 'bottom') || [];
    const hasStaff = leftNodes.length > 0 || rightNodes.length > 0;
    const hasVisibleChildren = visibleChildren.length > 0;

    // Auto-expand root on mount
    useEffect(() => {
        if (level === 0) setIsExpanded(true);
    }, [level]);

    // React to Expand All Trigger
    useEffect(() => {
        if (expandAllTrigger > 0) {
            setIsExpanded(true);
        }
    }, [expandAllTrigger]);

    // React to Collapse All Trigger
    useEffect(() => {
        if (collapseAllTrigger > 0 && level > 0) {
            setIsExpanded(false);
        }
    }, [collapseAllTrigger, level]);

    const handleToggle = (e) => {
        e.stopPropagation();
        const element = e.currentTarget;
        const newExpandedState = !isExpanded;
        setIsExpanded(newExpandedState);

        // Auto-center on expand
        if (newExpandedState && onCenterNode) {
            // Small delay to allow animation to start/layout to update
            setTimeout(() => onCenterNode(element), 300);
        }
    };

    const handleInfoClick = (e) => {
        e.stopPropagation();
        if (hasJustification && onOpenModal) {
            onOpenModal(justificationData[node.id]);
        }
    };

    return (
        <div className={cn(
            "flex items-center",
            isRight ? "flex-row" : "flex-col"
        )}>
            <motion.div
                layout
                variants={nodeVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                onClick={hasVisibleChildren ? handleToggle : undefined}
                className={cn(
                    "relative flex flex-col items-center p-4 rounded-xl border transition-all duration-300 z-10 cursor-pointer group",
                    // Premium Theme Styles (Light/Dark) - LIGHTER BLUE FOR LIGHT MODE
                    isRoot
                        ? "bg-gradient-to-br from-[#4A90E2] to-[#357ABD] dark:from-[#003366] dark:to-[#002244] text-white border-coquimbo-gold shadow-[0_0_20px_rgba(196,154,0,0.4)] w-80"
                        : "bg-white dark:bg-slate-800/90 text-slate-800 dark:text-slate-100 border-slate-200 dark:border-slate-600 hover:border-coquimbo-blue dark:hover:border-coquimbo-gold/50 shadow-sm hover:shadow-md dark:hover:shadow-[0_0_15px_rgba(196,154,0,0.15)] w-64",
                    level === 1 && !isRoot && "bg-slate-50 dark:bg-slate-800/95 border-slate-300 dark:border-slate-500",
                    !isExpanded && hasVisibleChildren && "ring-2 ring-coquimbo-blue/30 dark:ring-coquimbo-gold/30"
                )}
            >
                {/* Vacancy Badge */}
                {node.vacant && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-red-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-sm z-20 whitespace-nowrap border border-white dark:border-slate-800">
                        NO CUBIERTO
                    </div>
                )}

                {/* Info Button */}
                {hasJustification && (
                    <div className="absolute top-2 right-2 flex gap-1 z-20">
                        {node.customAction && node.customAction.icon === 'hammer' && (
                            <button
                                onClick={(e) => {
                                    e.stopPropagation();
                                    if (onOpenModal) {
                                        onOpenModal(justificationData[node.customAction.payload]);
                                    }
                                }}
                                className={cn(
                                    "p-1.5 rounded-full transition-all duration-200",
                                    isRoot
                                        ? "bg-white/20 hover:bg-white/30 text-white"
                                        : "bg-coquimbo-blue/10 hover:bg-coquimbo-blue/20 dark:bg-coquimbo-gold/10 dark:hover:bg-coquimbo-gold/20 text-coquimbo-blue dark:text-coquimbo-gold"
                                )}
                                title={node.customAction.tooltip || "Acción personalizada"}
                            >
                                <Hammer size={14} />
                            </button>
                        )}
                        <button
                            onClick={handleInfoClick}
                            className={cn(
                                "p-1.5 rounded-full transition-all duration-200",
                                isRoot
                                    ? "bg-white/20 hover:bg-white/30 text-white"
                                    : "bg-coquimbo-blue/10 hover:bg-coquimbo-blue/20 dark:bg-coquimbo-gold/10 dark:hover:bg-coquimbo-gold/20 text-coquimbo-blue dark:text-coquimbo-gold"
                            )}
                            title="Ver información"
                        >
                            <Info size={14} />
                        </button>
                    </div>
                )}

                {/* Connection Point Top (for Horizontal/Vertical) */}
                {!isRoot && !isRight && (
                    <div className="absolute -top-3 w-3 h-3 bg-slate-400 rounded-full border-2 border-slate-200 dark:border-slate-900" />
                )}

                {/* Connection Point Left (for Right layout children) */}
                {!isRoot && (node.parentLayout === 'right') && (
                    <div className="absolute -left-3 top-1/2 -translate-y-1/2 w-3 h-3 bg-slate-400 rounded-full border-2 border-slate-200 dark:border-slate-900" />
                )}

                {/* Connection Point Right (for Left layout children) */}
                {!isRoot && (node.parentLayout === 'left') && (
                    <div className="absolute -right-3 top-1/2 -translate-y-1/2 w-3 h-3 bg-slate-400 rounded-full border-2 border-slate-200 dark:border-slate-900" />
                )}

                <div className={cn(
                    "p-3 rounded-full mb-3 transition-colors duration-300",
                    isRoot
                        ? "bg-coquimbo-gold text-coquimbo-navy shadow-lg" // Force Gold Circle for Root
                        : "bg-slate-100 dark:bg-slate-700 text-coquimbo-navy dark:text-coquimbo-gold group-hover:bg-coquimbo-navy dark:group-hover:bg-coquimbo-navy group-hover:text-white dark:group-hover:text-white"
                )}>
                    {getIcon(node.role)}
                </div>

                <h3 className={cn(
                    "text-center font-bold leading-tight",
                    isRoot ? "text-xl" : "text-sm"
                )}>
                    {node.title}
                </h3>

                {node.role && (
                    <span className={cn(
                        "text-xs mt-1 font-medium uppercase tracking-wider",
                        isRoot ? "text-coquimbo-gold" : "text-slate-500 dark:text-slate-400 group-hover:text-coquimbo-blue dark:group-hover:text-coquimbo-gold"
                    )}>
                        {node.role}
                    </span>
                )}

                {/* Modern View Staff/Detail Button */}
                {(hasJustification || node.vacant) && (
                    <button
                        onClick={handleInfoClick}
                        className={cn(
                            "mt-3 flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold tracking-wide transition-all border",
                            isRoot
                                ? "bg-white/10 hover:bg-white/20 text-white border-white/20"
                                : "bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-600 hover:border-coquimbo-blue dark:hover:border-coquimbo-gold hover:text-coquimbo-blue dark:hover:text-coquimbo-gold"
                        )}
                    >
                        {node.vacant ? (
                            <>
                                <Shield size={10} className="stroke-2" />
                                VER VACANTE
                            </>
                        ) : (
                            <>
                                <User size={10} className="stroke-2" />
                                {hasJustification ? "VER FICHA" : "VER PERSONAL"}
                            </>
                        )}
                    </button>
                )}

                {/* Expand/Collapse Indicator */}
                {hasVisibleChildren && (
                    <motion.div
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className={cn(
                            "mt-2 p-1 rounded-full transition-transform duration-300",
                            isExpanded ? (isRight ? "rotate-90" : "rotate-180") : "",
                            isRoot
                                ? "bg-white/20 text-white"
                                : "bg-slate-200 dark:bg-slate-700/50 text-coquimbo-blue dark:text-coquimbo-gold"
                        )}
                    >
                        {isRight ? <ChevronRight size={16} /> : <ChevronDown size={16} />}
                    </motion.div>
                )}

                {/* Connection Point Bottom (for Horizontal/Vertical parents) */}
                {hasVisibleChildren && isExpanded && !isRight && (
                    <div className={cn(
                        "absolute -bottom-3 w-3 h-3 rounded-full border-2 border-slate-200 dark:border-slate-900 z-20",
                        isRoot ? "bg-coquimbo-gold" : "bg-coquimbo-blue dark:bg-coquimbo-gold"
                    )} />
                )}

                {/* Connection Point Right (for Right parents) */}
                {hasVisibleChildren && isExpanded && isRight && (
                    <div className="absolute -right-3 top-1/2 -translate-y-1/2 w-3 h-3 bg-coquimbo-blue dark:bg-coquimbo-gold rounded-full border-2 border-slate-200 dark:border-slate-900 z-20" />
                )}
            </motion.div>

            <AnimatePresence mode="wait">
                {isExpanded && hasVisibleChildren && (
                    <motion.div
                        layout
                        initial={{ opacity: 0, height: 0, scale: 0.95 }}
                        animate={{ opacity: 1, height: 'auto', scale: 1 }}
                        exit={{ opacity: 0, height: 0, scale: 0.95 }}
                        transition={{ duration: 0.4, ease: "easeInOut" }}
                        className={cn(
                            "flex items-center origin-top",
                            isRight ? "flex-row ml-8" : "flex-col"
                        )}
                    >
                        {/* Connecting Lines from Parent */}
                        {!isRight && (
                            <motion.div
                                initial={{ height: 0 }}
                                animate={{ height: hasStaff ? 40 : 40 }}
                                transition={{ duration: 0.3, delay: 0.1 }}
                                className={cn(
                                    "w-0.5 bg-gradient-to-b to-slate-400 dark:to-slate-600",
                                    isRoot ? "from-coquimbo-gold" : "from-coquimbo-blue dark:from-coquimbo-gold"
                                )}
                            />
                        )}
                        {isRight && (
                            <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: 32 }}
                                transition={{ duration: 0.3, delay: 0.1 }}
                                className="h-0.5 bg-gradient-to-r from-coquimbo-blue dark:from-coquimbo-gold to-slate-400 dark:to-slate-600"
                            />
                        )}

                        {/* STAFF SECTION (Left/Right Nodes) */}
                        {hasStaff && !isRight && (
                            <div className="relative grid grid-cols-[1fr_auto_1fr] gap-x-8 w-full mb-8">
                                {/* Left Nodes */}
                                <div className="flex flex-col gap-8 items-end pr-8 border-r-2 border-slate-400 dark:border-slate-600 py-4">
                                    {leftNodes.map(child => (
                                        <div key={child.id} className="relative flex items-center">
                                            <div className="absolute -right-10 top-1/2 -translate-y-1/2 w-10 h-0.5 bg-slate-400 dark:bg-slate-600" />
                                            <OrgNode node={{ ...child, parentLayout: 'left' }} level={level + 1} onOpenModal={onOpenModal} showStaff={showStaff} onCenterNode={onCenterNode} expandAllTrigger={expandAllTrigger} collapseAllTrigger={collapseAllTrigger} />
                                        </div>
                                    ))}
                                </div>

                                {/* Center Stem */}
                                <div className="w-0.5 bg-slate-400 dark:bg-slate-600 h-full mx-auto relative">
                                    {/* Continuation line if there are bottom nodes */}
                                    {bottomNodes.length > 0 && (
                                        <div className="absolute top-full left-1/2 -translate-x-1/2 w-0.5 h-8 bg-slate-400 dark:bg-slate-600" />
                                    )}
                                </div>

                                {/* Right Nodes */}
                                <div className="flex flex-col gap-8 items-start pl-8 border-l-2 border-slate-400 dark:border-slate-600 py-4">
                                    {rightNodes.map(child => (
                                        <div key={child.id} className="relative flex items-center">
                                            <div className="absolute -left-10 top-1/2 -translate-y-1/2 w-10 h-0.5 bg-slate-400 dark:bg-slate-600" />
                                            <OrgNode node={{ ...child, parentLayout: 'right' }} level={level + 1} onOpenModal={onOpenModal} showStaff={showStaff} onCenterNode={onCenterNode} expandAllTrigger={expandAllTrigger} collapseAllTrigger={collapseAllTrigger} />
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* BOTTOM NODES (Standard Children) */}
                        {bottomNodes.length > 0 && (
                            <div className={cn(
                                "relative",
                                isVertical
                                    ? "flex flex-col gap-6 pl-8 border-l-2 border-slate-400 dark:border-slate-600 ml-8 pt-4 rounded-bl-xl"
                                    : isRight
                                        ? "flex flex-col gap-6 pl-8 border-l-2 border-slate-400 dark:border-slate-600 rounded-l-xl"
                                        : "flex items-start justify-center gap-8 pt-4"
                            )}>
                                {/* Horizontal connecting line for Horizontal Layout */}
                                {!isVertical && !isRight && bottomNodes.length > 1 && (
                                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[calc(100%-16rem)] h-0.5 bg-slate-400 dark:bg-slate-600 rounded-full" />
                                )}

                                {bottomNodes.map((child, index) => {
                                    // Pass parent layout to child to know where to put connection point
                                    const childWithParentLayout = { ...child, parentLayout: layout };

                                    return (
                                        <div key={child.id} className={cn(
                                            "flex flex-col items-center relative",
                                            (isVertical || isRight) && "w-full items-start"
                                        )}>
                                            {/* Lines for Horizontal Layout */}
                                            {!isVertical && !isRight && bottomNodes.length > 1 && (
                                                <>
                                                    {index > 0 && <div className="absolute top-0 left-0 w-1/2 h-0.5 bg-slate-400 dark:bg-slate-600" />}
                                                    {index < bottomNodes.length - 1 && <div className="absolute top-0 right-0 w-1/2 h-0.5 bg-slate-400 dark:bg-slate-600" />}
                                                </>
                                            )}

                                            {/* Vertical line to child (Horizontal Layout) */}
                                            {!isVertical && !isRight && <div className="absolute top-0 w-0.5 h-4 bg-slate-400 dark:bg-slate-600" />}

                                            {/* Horizontal line to child (Vertical Layout) */}
                                            {isVertical && (
                                                <div className="absolute top-8 -left-8 w-8 h-0.5 bg-slate-400 dark:bg-slate-600" />
                                            )}

                                            {/* Horizontal line to child (Right Layout) */}
                                            {isRight && (
                                                <div className="absolute top-1/2 -translate-y-1/2 -left-8 w-8 h-0.5 bg-slate-400 dark:bg-slate-600" />
                                            )}

                                            <OrgNode node={childWithParentLayout} level={level + 1} onOpenModal={onOpenModal} showStaff={showStaff} onCenterNode={onCenterNode} expandAllTrigger={expandAllTrigger} collapseAllTrigger={collapseAllTrigger} />
                                        </div>
                                    );
                                })}
                            </div>
                        )}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default OrgNode;
