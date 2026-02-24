import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import OrgNode from './components/OrgNode';
import JustificationModal from './components/JustificationModal';
import Controls from './components/Controls';
import { orgData } from './data/orgData';
import { orgDataVigente } from './data/orgDataVigente';
import { orgDataDireccion } from './data/orgDataDireccion';

function App() {
  const [key, setKey] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalContent, setModalContent] = useState(null);
  const [scale, setScale] = useState(1);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [isDark, setIsDark] = useState(false); // Default to light mode
  const [viewState, setViewState] = useState('propuesta'); // 'propuesta', 'vigente', 'direccion'
  const containerRef = useRef(null);
  const contentRef = useRef(null);
  const dragStartRef = useRef({ x: 0, y: 0 });
  const [showStaff, setShowStaff] = useState(false);
  const [expandAllTrigger, setExpandAllTrigger] = useState(0); // Trigger for expand all
  const [collapseAllTrigger, setCollapseAllTrigger] = useState(0); // Trigger for collapse all

  // Handle theme toggle
  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  const handleToggleTheme = () => setIsDark(!isDark);

  const handleToggleReglamento = () => {
    setViewState(viewState === 'vigente' ? 'propuesta' : 'vigente');
    handleRestart();
  };

  const handleToggleDireccion = () => {
    setViewState(viewState === 'direccion' ? 'propuesta' : 'direccion');
    handleRestart();
  };

  const handleToggleStaff = () => setShowStaff(!showStaff);

  const handleExpandAll = () => {
    setExpandAllTrigger(prev => prev + 1);
    // Optional: Zoom out slightly to see more context when expanding all
    setScale(0.6);
    setPosition({ x: 0, y: 0 });
  };

  const handleCenterNode = (nodeElement) => {
    if (!nodeElement || !containerRef.current) return;

    const containerRect = containerRef.current.getBoundingClientRect();
    const nodeRect = nodeElement.getBoundingClientRect();

    // 1. Calculate current node center relative to the container (visual position)
    const nodeCenterRelativeX = (nodeRect.left - containerRect.left) + nodeRect.width / 2;
    const nodeCenterRelativeY = (nodeRect.top - containerRect.top) + nodeRect.height / 2;

    // 2. Calculate container center
    const containerCenterX = containerRect.width / 2;
    const containerCenterY = containerRect.height / 2;

    // 3. Calculate node position in the "unscaled" coordinate system (relative to content center)
    // Formula: visualPos = center + translate + (local * scale)
    // local = (visualPos - center - translate) / scale
    const nodeLocalX = (nodeCenterRelativeX - containerCenterX - position.x) / scale;
    const nodeLocalY = (nodeCenterRelativeY - containerCenterY - position.y) / scale;

    // 4. Determine target scale
    // On mobile (width < 768px), do NOT auto-zoom (keep current scale) to preserve user context
    // On desktop, zoom in if too far out (scale < 1) for better readability
    const isMobile = window.innerWidth < 768;
    const targetScale = isMobile ? scale : (scale < 1 ? 1 : scale);

    // 5. Calculate new translation to place node at desired screen position
    // Target X: Center of container
    // Target Y: Top 20% of container
    const targetScreenY = containerRect.height * 0.2;

    // Formula: targetScreen = center + newTranslate + (local * targetScale)
    // newTranslate = targetScreen - center - (local * targetScale)

    const newX = containerCenterX - containerCenterX - (nodeLocalX * targetScale); // Simplifies to -nodeLocalX * targetScale
    const newY = targetScreenY - containerCenterY - (nodeLocalY * targetScale);

    // 6. Update state
    setScale(targetScale);
    setPosition({
      x: newX,
      y: newY
    });
  };

  const handleOpenModal = (nodeData) => {
    setModalContent(nodeData);
    setIsModalOpen(true);
  };

  const handleRestart = () => {
    setCollapseAllTrigger(prev => prev + 1);
    setScale(1);
    setPosition({ x: 0, y: 0 });
  };

  const handleZoomIn = () => setScale(prev => Math.min(prev + 0.2, 2));
  const handleZoomOut = () => setScale(prev => Math.max(prev - 0.2, 0.4));

  const handleFitView = () => {
    setScale(0.8);
    setPosition({ x: 0, y: 0 });
  };

  const handleMouseDown = (e) => {
    setIsDragging(true);
    dragStartRef.current = {
      x: e.clientX - position.x,
      y: e.clientY - position.y
    };
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    setPosition({
      x: e.clientX - dragStartRef.current.x,
      y: e.clientY - dragStartRef.current.y
    });
  };

  const handleMouseUp = () => setIsDragging(false);

  // Touch support
  // Touch support
  const lastDistanceRef = useRef(null);

  const handleTouchStart = (e) => {
    if (e.touches.length === 1) {
      setIsDragging(true);
      dragStartRef.current = {
        x: e.touches[0].clientX - position.x,
        y: e.touches[0].clientY - position.y
      };
    } else if (e.touches.length === 2) {
      setIsDragging(false); // Stop dragging when pinching
      const dist = Math.hypot(
        e.touches[0].clientX - e.touches[1].clientX,
        e.touches[0].clientY - e.touches[1].clientY
      );
      lastDistanceRef.current = dist;
    }
  };

  const handleTouchMove = (e) => {
    // Prevent default to stop scrolling the page while dragging/pinching
    // e.preventDefault(); 

    if (e.touches.length === 1 && isDragging) {
      setPosition({
        x: e.touches[0].clientX - dragStartRef.current.x,
        y: e.touches[0].clientY - dragStartRef.current.y
      });
    } else if (e.touches.length === 2 && lastDistanceRef.current) {
      const dist = Math.hypot(
        e.touches[0].clientX - e.touches[1].clientX,
        e.touches[0].clientY - e.touches[1].clientY
      );

      const delta = dist - lastDistanceRef.current;
      // Sensitivity factor
      const zoomFactor = delta * 0.005;

      setScale(prev => Math.min(Math.max(prev + zoomFactor, 0.4), 2));
      lastDistanceRef.current = dist;
    }
  };

  const handleTouchEnd = () => {
    setIsDragging(false);
    lastDistanceRef.current = null;
  };

  // Wheel zoom support
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleWheel = (e) => {
      if (e.ctrlKey || e.metaKey) {
        e.preventDefault();
        const delta = e.deltaY * -0.001;
        setScale(prev => Math.min(Math.max(prev + delta, 0.4), 2));
      } else {
        // Pan with scroll if not zooming
        setPosition(prev => ({
          x: prev.x - e.deltaX,
          y: prev.y - e.deltaY
        }));
      }
    };

    container.addEventListener('wheel', handleWheel, { passive: false });
    return () => container.removeEventListener('wheel', handleWheel);
  }, []);

  return (
    <div className="h-screen w-screen bg-slate-50 dark:bg-slate-900 relative overflow-hidden font-sans select-none transition-colors duration-300">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(#003366_1px,transparent_1px)] dark:bg-[radial-gradient(#C49A00_1px,transparent_1px)] [background-size:24px_24px]" />
      </div>

      {/* Header */}
      <header className="fixed top-0 left-0 p-6 z-40 pointer-events-none">
        <div className="flex items-center gap-4">
          <img
            src="/logo.png"
            alt="Municipalidad de Coquimbo"
            className="h-16 w-auto object-contain drop-shadow-lg"
            onError={(e) => e.target.style.display = 'none'}
          />
          <div>
            <h1 className="text-2xl font-bold text-coquimbo-navy dark:text-white drop-shadow-sm dark:drop-shadow-md">Organigrama Institucional</h1>
            <p className="text-sm text-coquimbo-blue dark:text-coquimbo-gold uppercase tracking-wider font-medium">
              {viewState === 'vigente' ? "Reglamento Vigente (Capítulo XV)"
                : viewState === 'direccion' ? "Propuesta de Dirección - Prevención"
                  : "Propuesta de Rediseño 2025"}
            </p>
            <div className="flex flex-col gap-0.5 mt-1">
              <p className="text-[10px] text-slate-400 dark:text-slate-500 font-medium">
                desarrollada por R.A
              </p>
              {viewState === 'direccion' && (
                <div className="flex flex-wrap gap-x-3 text-[9px] text-slate-500 dark:text-slate-400 border-t border-slate-200 dark:border-slate-700 pt-1 mt-1">
                  <span><strong>Elaboró:</strong> Héctor González Tobar</span>
                  <span><strong>Revisó:</strong> Daniel Argenzio M.</span>
                  <span><strong>Aprobó:</strong> Marcia González Rojo</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Canvas Area */}
      <div
        ref={containerRef}
        className="w-full h-full cursor-grab active:cursor-grabbing flex items-center justify-center touch-none"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        <motion.div
          ref={contentRef}
          animate={{
            x: position.x,
            y: position.y,
            scale: scale,
          }}
          transition={{
            type: "spring",
            stiffness: isDragging ? 800 : 150, // Instant when dragging, smooth when centering
            damping: isDragging ? 50 : 20,
            mass: 0.5
          }}
          className="origin-center will-change-transform"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={`${viewState}-${collapseAllTrigger}`}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.5 }}
            >
              <OrgNode
                node={viewState === 'vigente' ? orgDataVigente : viewState === 'direccion' ? orgDataDireccion : orgData}
                onOpenModal={handleOpenModal}
                showStaff={showStaff}
                onCenterNode={handleCenterNode}
                expandAllTrigger={expandAllTrigger}
                collapseAllTrigger={collapseAllTrigger}
              />
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Controls */}
      <Controls
        onZoomIn={handleZoomIn}
        onZoomOut={handleZoomOut}
        onFitView={handleFitView}
        onRestart={handleRestart}
        onInfo={() => handleOpenModal({ title: "Información General", content: "Organigrama Institucional - Municipalidad de Coquimbo" })}
        isDark={isDark}
        onToggleTheme={handleToggleTheme}
        viewState={viewState}
        onToggleReglamento={handleToggleReglamento}
        onToggleDireccion={handleToggleDireccion}
        showStaff={showStaff}
        onToggleStaff={handleToggleStaff}
        onExpandAll={handleExpandAll}
      />

      {/* Footer */}
      <footer className="fixed bottom-4 right-6 text-xs text-slate-400 dark:text-slate-500 z-30 pointer-events-none">
        Municipalidad de Coquimbo • DIRECCIÓN DE RECURSOS HUMANOS
      </footer>

      {/* Modal */}
      <JustificationModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        nodeData={modalContent}
      />
    </div>
  );
}

export default App;
