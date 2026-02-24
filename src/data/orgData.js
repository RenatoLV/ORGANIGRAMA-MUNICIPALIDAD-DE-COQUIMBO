export const orgData = {
    id: 'direccion-rrhh',
    title: 'Dirección de Recursos Humanos',
    role: 'Dirección',
    description: 'Planificar, gestionar y optimizar la administración del capital humano municipal.',
    children: [
        {
            id: 'asesoria-juridica',
            title: 'Asesor Jurídico',
            role: 'Asesoría',
            description: 'Proveer asistencia y apoyo jurídico especializado.',
            position: 'left',
            children: []
        },
        {
            id: 'gestion-control',
            title: 'Gestión y Control Interno',
            role: 'Control',
            description: 'Supervisar y controlar los procesos internos.',
            layout: 'right',
            position: 'right',
            children: [
                {
                    id: 'unidad-seguimiento',
                    title: 'Unidad de Seguimiento procesos internos',
                    role: 'Unidad',
                },
                {
                    id: 'unidad-transparencia',
                    title: 'Transparencia Activa y Pasiva',
                    role: 'Unidad',
                },
                {
                    id: 'unidad-analisis',
                    title: 'Unidad de Análisis de Datos',
                    role: 'Unidad',
                },
                {
                    id: 'unidad-organizacion',
                    title: 'Unidad de Organización Interna',
                    role: 'Unidad',
                }
            ]
        },
        {
            id: 'unidad-documentacion',
            title: 'Unidad Central de Documentación Digital',
            role: 'Unidad',
            description: 'Gestión centralizada de documentación digital.',
            position: 'left',
            children: [
                {
                    id: 'siaper',
                    title: 'SIAPER',
                    role: 'Sistema',
                    description: 'Sistema de Información y Administración del Personal del Estado',
                    position: 'left'
                }
            ]
        },
        {
            id: 'depto-remuneraciones',
            title: 'Departamento de Remuneraciones',
            role: 'Departamento',
            description: 'Gestión de remuneraciones y beneficios.',
            children: [
                {
                    id: 'of-licencias',
                    title: 'Of. De Licencias Médicas, Control y Gestión de SIL',
                    role: 'Oficina',
                    layout: 'vertical',
                    children: [
                        { id: 'tramitacion-lm', title: 'Unidad de Tramitación LM', role: 'Unidad' },
                        { id: 'recuperacion-subsidios', title: 'Gestión recuperación Subsidios', role: 'Unidad' },
                        { id: 'licencias-honorarios', title: 'Gestión Licencias Honorarios', role: 'Unidad' }
                    ]
                },
                {
                    id: 'of-remuneraciones',
                    title: 'Oficina de Remuneraciones',
                    role: 'Oficina',
                    layout: 'vertical',
                    children: [
                        { id: 'gestion-plantas', title: 'U. Gestión Trabajadores Plantas', role: 'Unidad' },
                        { id: 'gestion-honorarios', title: 'U. Gestión Trabajadores Honorarios', role: 'Unidad' },
                        { id: 'adm-fondos', title: 'U. Gestión de Adm. De Fondos', role: 'Unidad' }
                    ]
                },
                {
                    id: 'of-retiro',
                    title: 'Oficina de Retiro Laboral',
                    role: 'Oficina',
                    layout: 'vertical',
                    children: []
                }
            ]
        },
        {
            id: 'depto-desarrollo',
            title: 'Depto. de Desarrollo de Personas',
            role: 'Departamento',
            description: 'Coordinar procesos de Gestión de Personas y Capacitación.',
            children: [
                {
                    id: 'apoyo-admin-desarrollo',
                    title: 'Apoyo Administrativo',
                    role: 'Apoyo',
                    vacant: true,
                    position: 'right'
                },
                {
                    id: 'oficina-gestion-personas',
                    title: 'Oficina de Gestión de Personas',
                    role: 'Oficina',
                    layout: 'vertical',
                    children: [
                        {
                            id: 'encargado-gestion-personas',
                            title: 'Encargado/a de Oficina',
                            role: 'Encargado',
                            vacant: true,
                            layout: 'vertical',
                            children: [
                                { id: 'apoyo-prof-gestion-1', title: 'Apoyo Profesional (2)', role: 'Profesional', isStaff: true },
                                { id: 'alexia-flores', title: 'Alexia Flores', role: 'Apoyo Profesional', isStaff: true },
                                { id: 'alexander-lopez', title: 'Alexander López', role: 'Apoyo Técnico', isStaff: true },
                                { id: 'sylvia-tello', title: 'Sylvia Tello', role: 'Apoyo Administrativo', isStaff: true }
                            ]
                        }
                    ]
                },
                {
                    id: 'oficina-capacitacion',
                    title: 'Oficina de Capacitación',
                    role: 'Oficina',
                    layout: 'vertical',
                    children: [
                        {
                            id: 'encargado-capacitacion',
                            title: 'Encargado/a de Oficina',
                            role: 'Encargado',
                            vacant: true,
                            layout: 'vertical',
                            children: [
                                { id: 'claudia-cortes', title: 'Claudia Cortés', role: 'Apoyo Técnico (Temporal)', isStaff: true },
                                { id: 'carolina-urrea', title: 'Carolina Urrea', role: 'Apoyo Profesional', isStaff: true },
                                { id: 'apoyo-prof-capacitacion', title: 'Apoyo Profesional (2)', role: 'Profesional', vacant: true, isStaff: true }
                            ]
                        }
                    ]
                },
                {
                    id: 'oficina-calidad',
                    title: 'Oficina de Calidad de Vida Laboral',
                    role: 'Oficina',
                    layout: 'vertical',
                    children: [
                        {
                            id: 'encargado-calidad',
                            title: 'Encargado/a de Oficina',
                            role: 'Encargado',
                            vacant: true,
                            layout: 'vertical',
                            children: [
                                { id: 'apoyo-tec-admin-calidad', title: 'Apoyo Técnico Administrativo', role: 'Apoyo', vacant: true, isStaff: true },
                                {
                                    id: 'area-riesgos',
                                    title: 'Área de Riesgos Psicosociales',
                                    role: 'Área',
                                    layout: 'horizontal',
                                    children: [
                                        { id: 'karina-duran', title: 'Karina Durán', role: 'Apoyo Profesional', isStaff: true },
                                        { id: 'fernanda-flores', title: 'Fernanda Flores', role: 'Apoyo Profesional', isStaff: true }
                                    ]
                                },
                                {
                                    id: 'area-buen-trato',
                                    title: 'Área de Buen Trato',
                                    role: 'Área',
                                    layout: 'horizontal',
                                    children: [
                                        { id: 'barbara-vargas', title: 'Bárbara Vargas', role: 'Apoyo Profesional', isStaff: true },
                                        { id: 'maria-jose-guzman', title: 'María José Guzmán', role: 'Apoyo Profesional', isStaff: true }
                                    ]
                                }
                            ]
                        }
                    ]
                }
            ]
        },
        {
            id: 'depto-personal',
            title: 'Departamento de Personal',
            role: 'Departamento',
            description: 'Coordinar, supervisar y controlar todos los procesos vinculados al movimiento de personal municipal, gestión de asistencia, administración presupuestaria, actos administrativos y contratación, en conformidad con las directrices de la Dirección de Recursos Humanos y la normativa legal vigente.',
            children: [
                {
                    id: 'oficina-movimiento',
                    title: 'Oficina de Gestión, Control y Movimiento del Personal',
                    role: 'Oficina',
                },
                {
                    id: 'oficina-documentos',
                    title: 'Oficina de Documentos Administrativos del Personal',
                    role: 'Oficina',
                },
                {
                    id: 'oficina-asistencia',
                    title: 'Oficina de Asistencia, Control y Fiscalización',
                    role: 'Oficina',
                }
            ]
        },
        {
            id: 'depto-bienestar',
            title: 'Dpto. de Bienestar Municipal',
            role: 'Departamento',
            description: 'Bienestar y calidad de vida del funcionario.',
            children: [
                {
                    id: 'comite-bienestar',
                    title: 'Comité de Bienestar',
                    role: 'Comité',
                    position: 'left'
                },
                {
                    id: 'secretario-ejecutivo',
                    title: 'Secretaria Depto. Servicio de Bienestar',
                    role: 'Secretaría',
                    position: 'left'
                },
                {
                    id: 'oficina-control-finanzas',
                    title: 'Oficina de Control y Finanzas',
                    role: 'Oficina',
                    position: 'right',
                    children: [
                        { id: 'area-contabilidad', title: 'Área de Contabilidad y Auditoría', role: 'Área' }
                    ]
                },
                {
                    id: 'oficina-gestion-admin',
                    title: 'Oficina Gestión Administrativa',
                    role: 'Oficina',
                },
                {
                    id: 'oficina-area-social',
                    title: 'Oficina Social',
                    role: 'Oficina',
                },
                {
                    id: 'mejora-continua',
                    title: 'Mejora Continua (Psicólogo Laboral)',
                    role: 'Oficina',
                }
            ]
        }
    ]
};
