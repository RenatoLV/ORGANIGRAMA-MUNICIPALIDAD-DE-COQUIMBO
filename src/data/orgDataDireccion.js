export const orgDataDireccion = {
    id: 'direccion-root',
    title: 'Dirección de Prevención de Riesgos y Salud Ocupacional',
    role: 'Director: VACANTE',
    vacant: true,
    description: 'Objetivo General: Planificar, organizar, asesorar, ejecutar, supervisar y promover acciones permanentes para evitar accidentes del trabajo y enfermedades profesionales. Cambio Clave: Generar el proceso de cambio de Departamento a Dirección.',
    customAction: {
        icon: 'hammer',
        payload: 'informe-legal-prevencion',
        tooltip: 'Ver Informe Legal'
    },
    children: [
        {
            id: 'area-administrativa',
            title: 'ÁREA ADMINISTRATIVA',
            role: 'Área',
            description: 'Encargada de realizar las gestiones internas del personal que trabaja dentro de la Dirección. Incluye el ingreso y envío de licencias médicas.',
            children: [
                {
                    id: 'administrativo-1',
                    title: 'Administrativo: Tatiana Milla',
                    role: 'Administrativo',
                    isStaff: true
                },
                {
                    id: 'ayudante-admin',
                    title: 'Ayudante: Luis Fernández Astudillo',
                    role: 'Ayudante Administrativo',
                    isStaff: true
                }
            ]
        },
        {
            id: 'depto-salud-ocupacional',
            title: 'DEPARTAMENTO DE SALUD OCUPACIONAL (DSO)',
            role: 'Departamento',
            description: 'Responsable de toda la gestión administrativa de los procesos de la Dirección. Gestión de control documental y estadísticas.',
            children: [
                {
                    id: 'unidad-licitaciones',
                    title: 'Unidad de Licitaciones y Compras',
                    role: 'Unidad',
                    description: 'Encargada de realizar todas las compras y licitaciones que se generan en el Departamento.',
                    children: [
                        {
                            id: 'encargado-licitaciones',
                            title: 'Charles Méndez Oteiza',
                            role: 'Encargado (Honorarios)',
                            isStaff: true
                        }
                    ]
                },
                {
                    id: 'bodega-epp',
                    title: 'Bodega y Entrega de Elementos de Protección Personal (EPP)',
                    role: 'Unidad',
                    description: 'Controla el stock de EPP y la entrega a los funcionarios.',
                    children: [
                        {
                            id: 'encargada-bodega',
                            title: 'Lorena Martínez Carvajal',
                            role: 'Encargada',
                            isStaff: true
                        },
                        {
                            id: 'ayudante-bodega',
                            title: 'Humberto Toro Rodríguez',
                            role: 'Apoyo',
                            isStaff: true
                        }
                    ]
                },
                {
                    id: 'unidad-higiene',
                    title: 'Unidad de Higiene y Salud en el Trabajo',
                    role: 'Unidad',
                    description: 'Área encargada del movimiento del personal en materias de accidentes y enfermedades profesionales, la prescripción de medidas y el control documental de las licencias médicas.',
                    children: [
                        {
                            id: 'plataforma-achs-licencias',
                            title: 'Plataforma ACHS / Licencias Médicas / Prescripciones y RECA',
                            role: 'Subunidad'
                        },
                        {
                            id: 'salud-psicologo',
                            title: 'Salud Ocupacional / Psicólogo Laboral',
                            role: 'Subunidad'
                        },
                        {
                            id: 'estadisticas-movimiento',
                            title: 'Estadísticas de Accidentes y Enfermedades Profesionales / Movimiento de Personal',
                            role: 'Subunidad'
                        }
                    ]
                },
                {
                    id: 'control-actualizacion-documental',
                    title: 'Control y Actualización Documental / Decretos',
                    role: 'Unidad',
                    description: 'Coordinación para la aplicación del DECRETO SUPREMO 44 y actualización de la MIPER.'
                }
            ]
        },
        {
            id: 'depto-prevencion',
            title: 'DEPARTAMENTO DE PREVENCIÓN DE RIESGOS (DPR)',
            role: 'Departamento',
            description: 'Área encargada de realizar toda la gestión operativa en terreno, inspecciones y asesoramiento.',
            children: [
                {
                    id: 'unidad-protocolos',
                    title: 'Unidad Protocolos MINSAL / Programa Capacitaciones ACHS / ISL',
                    role: 'Unidad',
                    description: 'Enfocada en el cumplimiento normativo de higiene y la coordinación de la formación en SSO. Genera programa de aplicación de Protocolos MINSAL y calendario de capacitaciones.',
                    layout: 'vertical',
                    children: [
                        {
                            id: 'encargado-capacitacion',
                            title: 'Encargado de Programa Anual Capacitación ACHS / ISL',
                            role: 'VACANTE',
                            vacant: true
                        },
                        {
                            id: 'encargado-protocolos-minsal',
                            title: 'Encargado de Protocolos MINSAL',
                            role: 'VACANTE',
                            vacant: true
                        }
                    ]
                },
                {
                    id: 'asesores-dependencias',
                    title: 'Asesores Dependencias Municipales',
                    role: 'Equipo Operativo',
                    description: 'Equipo de expertos en prevención de riesgos encargado de realizar toda la gestión operativa en terreno, inspecciones y asesoramiento.',
                    layout: 'vertical',
                    children: [
                        {
                            id: 'asesor-tongoy',
                            title: 'Tongoy, Guanaqueros, Aseo',
                            role: 'Asesor: Matías Ordenes Pizarro'
                        },
                        {
                            id: 'asesor-cemevet',
                            title: 'CEMEVET, JPL, Medio Amb.',
                            role: 'Asesor: Ignacio Nava Sánchez'
                        },
                        {
                            id: 'asesor-tierras',
                            title: 'Tierras Blancas, Rural, Tránsito',
                            role: 'Asesor: Mauricio Flores García'
                        },
                        {
                            id: 'asesor-dideco',
                            title: 'DIDECO, Maquinarias, Cementerio',
                            role: 'Asesor: Nathalie Souyet Acevedo'
                        },
                        {
                            id: 'asesor-vacante-1',
                            title: 'Asesor en Prevención de Riesgos',
                            role: 'VACANTE',
                            vacant: true
                        },
                        {
                            id: 'asesor-vacante-2',
                            title: 'Asesor en Prevención de Riesgos',
                            role: 'VACANTE',
                            vacant: true
                        },
                        {
                            id: 'asesor-vacante-3',
                            title: 'Asesor en Prevención de Riesgos',
                            role: 'VACANTE',
                            vacant: true
                        },
                        {
                            id: 'asesor-vacante-4',
                            title: 'Asesor en Prevención de Riesgos',
                            role: 'VACANTE',
                            vacant: true
                        },
                        {
                            id: 'asesor-vacante-5',
                            title: 'Asesor en Prevención de Riesgos',
                            role: 'VACANTE',
                            vacant: true
                        }
                    ]
                },
                {
                    id: 'unidad-consistorial',
                    title: 'Unidad Edificio Consistorial / Sala Primeros Auxilios',
                    role: 'Unidad',
                    description: 'Gestión constante en el Edificio Consistorial, brigadas y Sala de Primeros Auxilios.',
                    children: [
                        {
                            id: 'coord-consistorial',
                            title: 'Coord: Bythiare Alday Savé',
                            role: 'Encargada (Honorarios)',
                            isStaff: true
                        },
                        {
                            id: 'sala-primeros-auxilios',
                            title: 'Sala de Primeros Auxilios',
                            role: 'Área de Salud',
                            layout: 'vertical',
                            children: [
                                {
                                    id: 'tens-encargado',
                                    title: 'TENS Encargado Sala: Giovanna Paola Cerda',
                                    role: 'Planta',
                                    isStaff: true
                                },
                                {
                                    id: 'tens-apoyo',
                                    title: 'TENS Apoyo: Javiera Stephanie Domínguez',
                                    role: 'Honorarios',
                                    isStaff: true
                                }
                            ]
                        }
                    ]
                }
            ]
        }
    ]
};
