"use client";

import React, { useState, useEffect, useRef } from 'react';
import { 
  Camera, FileText, CheckCircle, AlertTriangle, XCircle, 
  Download, Zap, Wand2, Moon, Sun, User, MapPin, Building, 
  Calendar, Image as ImageIcon, Trash2, FileSpreadsheet, Upload, 
  ShieldAlert, Thermometer, Activity, Sliders, CheckSquare, MinusCircle, RefreshCw,
  Search, Filter, CheckCheck
} from 'lucide-react';

interface ChecklistItem {
  id: number;
  category: string;
  description: string;
  status: string | null;
  comment: string;
  images: string[];
}

const initialChecklist: ChecklistItem[] = [
  // --- CATEGORÍA 1: GABINETE, ESTRUCTURA Y ENVOLVENTE (1 - 12) ---
  { id: 1, category: '1. Gabinete y Envolvente', description: 'Estado general de la pintura exterior e interior del gabinete', status: null, comment: '', images: [] },
  { id: 2, category: '1. Gabinete y Envolvente', description: 'Ausencia de corrosión, óxido o ampollas en la lámina metálica', status: null, comment: '', images: [] },
  { id: 3, category: '1. Gabinete y Envolvente', description: 'Fijación y anclaje del gabinete a la pared, suelo o estructura base', status: null, comment: '', images: [] },
  { id: 4, category: '1. Gabinete y Envolvente', description: 'Nivelación y alineación mecánica general del gabinete', status: null, comment: '', images: [] },
  { id: 5, category: '1. Gabinete y Envolvente', description: 'Inexistencia de deformaciones, abolladuras o golpes en la estructura', status: null, comment: '', images: [] },
  { id: 6, category: '1. Gabinete y Envolvente', description: 'Limpieza exterior del gabinete (libre de polvo, grasa y contaminantes)', status: null, comment: '', images: [] },
  { id: 7, category: '1. Gabinete y Envolvente', description: 'Limpieza interior del gabinete y eliminación de residuos conductores', status: null, comment: '', images: [] },
  { id: 8, category: '1. Gabinete y Envolvente', description: 'Estado del zócalo o canaleta base de soporte del tablero', status: null, comment: '', images: [] },
  { id: 9, category: '1. Gabinete y Envolvente', description: 'Inspección de platabandas y tapas cubre-equipos frontales', status: null, comment: '', images: [] },
  { id: 10, category: '1. Gabinete y Envolvente', description: 'Presencia y estado de tornillería de fijación de tapas frontales', status: null, comment: '', images: [] },
  { id: 11, category: '1. Gabinete y Envolvente', description: 'Verificación del grado de protección IP indicado contra agua y polvo', status: null, comment: '', images: [] },
  { id: 12, category: '1. Gabinete y Envolvente', description: 'Ausencia de plagas, insectos o roedores en el interior del gabinete', status: null, comment: '', images: [] },

  // --- CATEGORÍA 2: PUERTAS, CERRADURAS Y HERMETICIDAD (13 - 22) ---
  { id: 13, category: '2. Puertas y Hermeticidad', description: 'Estado de bisagras de puertas (alineación y suavidad de giro)', status: null, comment: '', images: [] },
  { id: 14, category: '2. Puertas y Hermeticidad', description: 'Funcionamiento de chapas, manillas, llaves y mecanismos de cierre', status: null, comment: '', images: [] },
  { id: 15, category: '2. Puertas y Hermeticidad', description: 'Estado y continuidad de la empaquetadura o caucho de hermeticidad', status: null, comment: '', images: [] },
  { id: 16, category: '2. Puertas y Hermeticidad', description: 'Ajuste y cierre hermético de las puertas principales y secundarias', status: null, comment: '', images: [] },
  { id: 17, category: '2. Puertas y Hermeticidad', description: 'Funcionamiento del tope o retenedor mecánico de apertura de puerta', status: null, comment: '', images: [] },
  { id: 18, category: '2. Puertas y Hermeticidad', description: 'Estado de la ventana visor / policarbonato de inspección exterior', status: null, comment: '', images: [] },
  { id: 19, category: '2. Puertas y Hermeticidad', description: 'Puesta a tierra flexible (trencilla/cable PE) entre puerta y gabinete', status: null, comment: '', images: [] },
  { id: 20, category: '2. Puertas y Hermeticidad', description: 'Estado y sellado de prensaestopas en entrada y salida de cables', status: null, comment: '', images: [] },
  { id: 21, category: '2. Puertas y Hermeticidad', description: 'Sellado de perforaciones en reserva o no utilizadas con tapones IP', status: null, comment: '', images: [] },
  { id: 22, category: '2. Puertas y Hermeticidad', description: 'Estado de bolsillos portaplanos situados en el interior de la puerta', status: null, comment: '', images: [] },

  // --- CATEGORÍA 3: BARRAS PRINCIPALES, SECUNDARIAS Y AISLADORES (23 - 33) ---
  { id: 23, category: '3. Barras y Conexiones', description: 'Limpieza de barras de cobre / aluminio distribuidoras de fase', status: null, comment: '', images: [] },
  { id: 24, category: '3. Barras y Conexiones', description: 'Verificación visual de corrosión, sulfatación o degradación en barras', status: null, comment: '', images: [] },
  { id: 25, category: '3. Barras y Conexiones', description: 'Apriete y torque de uniones de barras con llave dinamométrica', status: null, comment: '', images: [] },
  { id: 26, category: '3. Barras y Conexiones', description: 'Marcación / sellado con pintura o torque seal en pernos de barra', status: null, comment: '', images: [] },
  { id: 27, category: '3. Barras y Conexiones', description: 'Estado térmico visual (ausencia de decoloración por sobrecalentamiento)', status: null, comment: '', images: [] },
  { id: 28, category: '3. Barras y Conexiones', description: 'Estado de aisladores soporte de barras (ausencia de grietas o arcos)', status: null, comment: '', images: [] },
  { id: 29, category: '3. Barras y Conexiones', description: 'Distancias de aislamiento eléctrico entre fases (L1, L2, L3)', status: null, comment: '', images: [] },
  { id: 30, category: '3. Barras y Conexiones', description: 'Distancia de aislamiento entre barras de fase y la estructura a tierra', status: null, comment: '', images: [] },
  { id: 31, category: '3. Barras y Conexiones', description: 'Identificación y código de colores normativo de fases en barras', status: null, comment: '', images: [] },
  { id: 32, category: '3. Barras y Conexiones', description: 'Estado y fijación de barreras aislantes transparentes cubre-barras', status: null, comment: '', images: [] },
  { id: 33, category: '3. Barras y Conexiones', description: 'Estado de la barra de neutro aislada y sus bornes de derivación', status: null, comment: '', images: [] },

  // --- CATEGORÍA 4: CABLEADO, CONEXIONES Y REGLETAS (34 - 44) ---
  { id: 34, category: '4. Cableado y Regletas', description: 'Orden, peinado y zunchado con amarras plásticas del cableado de fuerza', status: null, comment: '', images: [] },
  { id: 35, category: '4. Cableado y Regletas', description: 'Ordenamiento y canalización del cableado de control y señales', status: null, comment: '', images: [] },
  { id: 36, category: '4. Cableado y Regletas', description: 'Estado del aislamiento de conductores (ausencia de cristalización o cortes)', status: null, comment: '', images: [] },
  { id: 37, category: '4. Cableado y Regletas', description: 'Radio de curvatura adecuado en la acometida de cables principales', status: null, comment: '', images: [] },
  { id: 38, category: '4. Cableado y Regletas', description: 'Rotulación e identificación clara de cables según plano unifilar', status: null, comment: '', images: [] },
  { id: 39, category: '4. Cableado y Regletas', description: 'Estado y apriete de terminales / punteras de compresión en cables', status: null, comment: '', images: [] },
  { id: 40, category: '4. Cableado y Regletas', description: 'Fijación y estado de regletas / bornas de conexión en riel DIN', status: null, comment: '', images: [] },
  { id: 41, category: '4. Cableado y Regletas', description: 'Identificación y numeración de regletas de bornes de control', status: null, comment: '', images: [] },
  { id: 42, category: '4. Cableado y Regletas', description: 'Estado de canaletas plásticas de distribución (ranuradas y con tapa)', status: null, comment: '', images: [] },
  { id: 43, category: '4. Cableado y Regletas', description: 'Holgura y reserva de longitud de cables para mantenimiento', status: null, comment: '', images: [] },
  { id: 44, category: '4. Cableado y Regletas', description: 'Verificación de no coexistencia de cables de potencia con señales débiles', status: null, comment: '', images: [] },

  // --- CATEGORÍA 5: INTERRUPTORES Y PROTECCIONES ELÉCTRICAS (45 - 55) ---
  { id: 45, category: '5. Protecciones y Disyuntores', description: 'Estado del interruptor general de cabecera / caja moldeada', status: null, comment: '', images: [] },
  { id: 46, category: '5. Protecciones y Disyuntores', description: 'Apriete de terminales de entrada y salida del alimentador general', status: null, comment: '', images: [] },
  { id: 47, category: '5. Protecciones y Disyuntores', description: 'Funcionamiento mecánico del mando manual (ON / OFF / TRIP)', status: null, comment: '', images: [] },
  { id: 48, category: '5. Protecciones y Disyuntores', description: 'Ajuste de disparadores térmicos y magnéticos del interruptor general', status: null, comment: '', images: [] },
  { id: 49, category: '5. Protecciones y Disyuntores', description: 'Estado de interruptores termomagnéticos derivados (MCB / MCCB)', status: null, comment: '', images: [] },
  { id: 50, category: '5. Protecciones y Disyuntores', description: 'Apriete de conexiones en bornes de interruptores derivados', status: null, comment: '', images: [] },
  { id: 51, category: '5. Protecciones y Disyuntores', description: 'Marcación de capacidad nominal (Ampere y kAIC) visible en protecciones', status: null, comment: '', images: [] },
  { id: 52, category: '5. Protecciones y Disyuntores', description: 'Ausencia de ruidos, chisporroteos o humos en interruptores energizados', status: null, comment: '', images: [] },
  { id: 53, category: '5. Protecciones y Disyuntores', description: 'Verificación de cámara apagachispas y contactos en interruptores', status: null, comment: '', images: [] },
  { id: 54, category: '5. Protecciones y Disyuntores', description: 'Bloqueo de seguridad LOTO (Lockout/Tagout) operable en interruptores', status: null, comment: '', images: [] },
  { id: 55, category: '5. Protecciones y Disyuntores', description: 'Coordinación y selectividad visible de protecciones derivadas', status: null, comment: '', images: [] },

  // --- CATEGORÍA 6: PROTECCIONES DIFERENCIALES Y TIERRA (56 - 65) ---
  { id: 56, category: '6. Diferenciales y Tierra PE', description: 'Prueba de funcionamiento mecánico de diferenciales mediante botón TEST', status: null, comment: '', images: [] },
  { id: 57, category: '6. Diferenciales y Tierra PE', description: 'Verificación de sensibilidad mA e intensidad nominal de diferenciales', status: null, comment: '', images: [] },
  { id: 58, category: '6. Diferenciales y Tierra PE', description: 'Estado y apriete de conexiones en protectores diferenciales', status: null, comment: '', images: [] },
  { id: 59, category: '6. Diferenciales y Tierra PE', description: 'Conexión de la barra principal de puesta a tierra (PE) al gabinete', status: null, comment: '', images: [] },
  { id: 60, category: '6. Diferenciales y Tierra PE', description: 'Continuidad eléctrica entre estructura metálica y barra PE', status: null, comment: '', images: [] },
  { id: 61, category: '6. Diferenciales y Tierra PE', description: 'Identificación y etiquetado normativo de la barra PE (verde/amarillo)', status: null, comment: '', images: [] },
  { id: 62, category: '6. Diferenciales y Tierra PE', description: 'Apriete de conductores de tierra de protección derivados', status: null, comment: '', images: [] },
  { id: 63, category: '6. Diferenciales y Tierra PE', description: 'Estado de protectores de sobretensión transitoria (DPS / SPD)', status: null, comment: '', images: [] },
  { id: 64, category: '6. Diferenciales y Tierra PE', description: 'Verificación del indicador de estado del DPS (Verde: OK / Rojo: Falla)', status: null, comment: '', images: [] },
  { id: 65, category: '6. Diferenciales y Tierra PE', description: 'Medición / registro de la resistencia de la malla de tierra local', status: null, comment: '', images: [] },

  // --- CATEGORÍA 7: CONTACTORES, RELÉS Y ARRANCADORES (66 - 74) ---
  { id: 66, category: '7. Control y Arrancadores', description: 'Estado de bobinas y núcleo magnético de contactores (sin zumbidos)', status: null, comment: '', images: [] },
  { id: 67, category: '7. Control y Arrancadores', description: 'Inspección visual del estado de contactos principales (desgaste / picaduras)', status: null, comment: '', images: [] },
  { id: 68, category: '7. Control y Arrancadores', description: 'Funcionamiento de contactos auxiliares NA/NC', status: null, comment: '', images: [] },
  { id: 69, category: '7. Control y Arrancadores', description: 'Regulación del relé térmico de sobrecarga según corriente nominal', status: null, comment: '', images: [] },
  { id: 70, category: '7. Control y Arrancadores', description: 'Prueba de disparo manual del relé térmico de sobrecarga', status: null, comment: '', images: [] },
  { id: 71, category: '7. Control y Arrancadores', description: 'Estado de variadores de frecuencia (VFD) y arrancadores suaves', status: null, comment: '', images: [] },
  { id: 72, category: '7. Control y Arrancadores', description: 'Limpieza de disipadores de calor y ventiladores propios del VFD', status: null, comment: '', images: [] },
  { id: 73, category: '7. Control y Arrancadores', description: 'Verificación de parámetros básicos y códigos de alarma en pantallas VFD', status: null, comment: '', images: [] },
  { id: 74, category: '7. Control y Arrancadores', description: 'Operación de transformadores de control o de aislamiento (24V/110V/220V)', status: null, comment: '', images: [] },

  // --- CATEGORÍA 8: INSTRUMENTACIÓN, MEDICIÓN Y MANDO (75 - 80) ---
  { id: 75, category: '8. Instrumentación y Mando', description: 'Operación y lectura de voltímetros y amperímetros análogos/digitales', status: null, comment: '', images: [] },
  { id: 76, category: '8. Instrumentación y Mando', description: 'Estado de selectores voltimétricos y amperimétricos de carátula', status: null, comment: '', images: [] },
  { id: 77, category: '8. Instrumentación y Mando', description: 'Estado de luces piloto indicadoras de presencia de fase (L1-L2-L3)', status: null, comment: '', images: [] },
  { id: 78, category: '8. Instrumentación y Mando', description: 'Estado de pulsadores de marcha, parada y parada de emergencia (Seta)', status: null, comment: '', images: [] },
  { id: 79, category: '8. Instrumentación y Mando', description: 'Estado y cableado de transformadores de corriente (TCs) de medición', status: null, comment: '', images: [] },
  { id: 80, category: '8. Instrumentación y Mando', description: 'Funcionamiento de medidores multifunción y comunicación de red', status: null, comment: '', images: [] },

  // --- CATEGORÍA 9: VENTILACIÓN, CLIMATIZACIÓN Y SEGURIDAD (81 - 87) ---
  { id: 81, category: '9. Climatización y Seguridad', description: 'Funcionamiento de extractores de aire y ventiladores del gabinete', status: null, comment: '', images: [] },
  { id: 82, category: '9. Climatización y Seguridad', description: 'Estado y limpieza de filtros de aire en rejillas de ventilación', status: null, comment: '', images: [] },
  { id: 83, category: '9. Climatización y Seguridad', description: 'Funcionamiento de termostatos e higrostatos de control térmico', status: null, comment: '', images: [] },
  { id: 84, category: '9. Climatización y Seguridad', description: 'Operación de la resistencia calefactora anticondensación', status: null, comment: '', images: [] },
  { id: 85, category: '9. Climatización y Seguridad', description: 'Presencia y legibilidad del diagrama unifilar y esquemas dentro del tablero', status: null, comment: '', images: [] },
  { id: 86, category: '9. Climatización y Seguridad', description: 'Carteles de advertencia de riesgo eléctrico, Arc Flash y tensión presente', status: null, comment: '', images: [] },
  { id: 87, category: '9. Climatización y Seguridad', description: 'Acrílicos de protección / policarbonato contra contactos directos', status: null, comment: '', images: [] }
];

export default function App() {
  const [theme, setTheme] = useState('light');
  
  // Project Info
  const [projectData, setProjectData] = useState({
    otNumber: 'OT-2026-001',
    proyecto: 'Planta Industrial Central',
    location: 'Subestación Principal - Sala Eléctrica 2',
    client: 'Minera / Industria S.A.',
    date: new Date().toISOString().split('T')[0],
    technician: 'Ing. Carlos Mendoza',
    supervisor: 'Ing. Roberto Silva',
    boardTag: 'TDF-MAIN-01',
    boardType: 'Fuerza y Distribución',
    voltage: '380 V',
    currentRating: '630 A',
    brandModel: 'Schneider Electric / PrismaSeT',
    ipRating: 'IP-54',
    overallStatus: 'OPERATIVO'
  });

  // Electrical Measurements
  const [measurements, setMeasurements] = useState({
    vL1L2: '382', vL2L3: '381', vL3L1: '383',
    vL1N: '221', vL2N: '220', vL3N: '221',
    vNPE: '1.2',
    iL1: '145', iL2: '150', iL3: '142', iN: '12',
    tempMax: '34.5',
    ambientTemp: '22.0'
  });

  const [logo, setLogo] = useState<string | null>(null);
  const [checklist, setChecklist] = useState<ChecklistItem[]>(initialChecklist);
  const [aiConclusions, setAiConclusions] = useState<{ diagnosis: string; risks: string; recommendations: string }>({ diagnosis: '', risks: '', recommendations: '' });
  const [isGeneratingPDF, setIsGeneratingPDF] = useState(false);
  const [showPreview, setShowPreview] = useState(false);

  // Filters for handling 87 items cleanly
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState('ALL');
  const [searchTerm, setSearchTerm] = useState('');

  const printRef = useRef(null);

  useEffect(() => {
    const script = document.createElement('script');
    script.src = "https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js";
    script.async = true;
    document.body.appendChild(script);
  }, []);

  useEffect(() => {
    if (theme === 'dark') document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
  }, [theme]);

  const handleProjectDataChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setProjectData(prev => ({ ...prev, [name]: value }));
  };

  const handleMeasurementChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setMeasurements(prev => ({ ...prev, [name]: value }));
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setLogo(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleStatusChange = (id: number, status: string | null) => {
    setChecklist(prev => prev.map(item => item.id === id ? { ...item, status } : item));
  };

  const handleCommentChange = (id: number, comment: string) => {
    setChecklist(prev => prev.map(item => item.id === id ? { ...item, comment } : item));
  };

  const handleImageUpload = (id: number, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setChecklist(prev => prev.map(item => {
          if (item.id === id) {
            return { ...item, images: [...item.images, reader.result as string] };
          }
          return item;
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const removeImage = (itemId: number, indexToRemove: number) => {
    setChecklist(prev => prev.map(item => {
      if (item.id === itemId) {
        return { ...item, images: item.images.filter((_, idx) => idx !== indexToRemove) };
      }
      return item;
    }));
  };

  // Helper to mark visible items as OK quickly
  const markVisibleAsOK = () => {
    const visibleIds = filteredChecklist.map(i => i.id);
    setChecklist(prev => prev.map(item => visibleIds.includes(item.id) ? { ...item, status: 'OK' } : item));
  };

  const exportToCSV = () => {
    const headers = [
      "OT", "Fecha", "Cliente", "Ubicación", "Tag Tablero", "Tipo Tablero", "Voltaje", "Corriente Nominal",
      "Técnico", "Estado General", "Ítem ID", "Categoría", "Descripción Ítem", "Estado Ítem", "Observación Ítem"
    ];

    const rows = checklist.map(item => [
      `"${projectData.otNumber}"`,
      `"${projectData.date}"`,
      `"${projectData.client}"`,
      `"${projectData.location}"`,
      `"${projectData.boardTag}"`,
      `"${projectData.boardType}"`,
      `"${projectData.voltage}"`,
      `"${projectData.currentRating}"`,
      `"${projectData.technician}"`,
      `"${projectData.overallStatus}"`,
      item.id,
      `"${item.category}"`,
      `"${item.description}"`,
      `"${item.status || 'N/E'}"`,
      `"${item.comment.replace(/"/g, '""')}"`
    ]);

    const csvContent = "data:text/csv;charset=utf-8,\uFEFF" 
      + [headers.join(","), ...rows.map(e => e.join(","))].join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `BaseDatos_MP_87Puntos_${projectData.boardTag}_${projectData.date}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const generateAIReport = () => {
    const criticalItems = checklist.filter(i => i.status === 'CRIT');
    const obsItems = checklist.filter(i => i.status === 'OBS');
    const okItems = checklist.filter(i => i.status === 'OK');

    let diagnosis = '';
    let risks = '';
    let recommendations = '';

    const tempVal = parseFloat(measurements.tempMax || '0');
    const tempAlert = tempVal > 60 ? ` Se registra temperatura elevada en termografía (${tempVal}°C).` : '';

    if (criticalItems.length > 0) {
      diagnosis = `El tablero ${projectData.boardTag} presenta un estado CRÍTICO DE OPERACIÓN tras la evaluación de los 87 puntos normativos MP. Se detectan ${criticalItems.length} punto(s) en falla crítica.${tempAlert}`;
      risks = `Riesgo alto de arco eléctrico (Arc Flash), cortocircuito o falla mayor por: ${criticalItems.map(i => `#${i.id} ${i.description}`).slice(0, 4).join('; ')}.`;
      recommendations = `1. Programar libranza de emergencia para desenergizar e intervenir el tablero.\n2. Ejecutar torque con torquímetro y reemplazar componentes defectuosos en ítems: ${criticalItems.map(i => `#${i.id}`).join(', ')}.\n3. Efectuar pruebas de aislamiento (Megger) a 1000V en barras y circuitos derivados antes de energizar.`;
      setProjectData(prev => ({ ...prev, overallStatus: 'FUERA DE SERVICIO / CRÍTICO' }));
    } else if (obsItems.length > 0 || tempVal > 45) {
      diagnosis = `El tablero ${projectData.boardTag} se encuentra OPERATIVO CON OBSERVACIONES PREVENTIVAS. Se registraron ${obsItems.length} observaciones técnicas en la pauta de 87 puntos.${tempAlert}`;
      risks = `Riesgo de falla no programada a mediano plazo y degradación de componentes por acumulación de puntos observados.`;
      recommendations = `1. Programar mantenimiento correctivo menor en la próxima ventana técnica.\n2. Efectuar ajuste de conexiones, limpieza de filtros y reapriete en los ítems: ${obsItems.map(i => `#${i.id}`).slice(0, 6).join(', ')}.\n3. Reinspeccionar en un plazo de 30 a 60 días.`;
      setProjectData(prev => ({ ...prev, overallStatus: 'OPERATIVO CON OBS.' }));
    } else {
      diagnosis = `El tablero ${projectData.boardTag} se encuentra en ÓPTIMAS CONDICIONES OPERATIVAS (${okItems.length}/87 puntos conformes). Mediciones térmicas y eléctricas dentro de parámetros nominales.`;
      risks = `Riesgo operacional mínimo trabajando bajo parámetros de diseño nominales.`;
      recommendations = `1. Mantener programa de mantenimiento preventivo (MP) periódico anual.\n2. Conservar el hermetismo del gabinete ${projectData.ipRating} y mantención de registros en hoja de vida.`;
      setProjectData(prev => ({ ...prev, overallStatus: 'OPERATIVO' }));
    }

    setAiConclusions({ diagnosis, risks, recommendations });
  };

  const handleExportPDF = () => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    if (!(window as any).html2pdf) return;
    setIsGeneratingPDF(true);
    
    const element = printRef.current;
    const opt = {
      margin:       [8, 8, 8, 8],
      filename:     `Informe_MP_87Puntos_${projectData.boardTag}_${projectData.date}.pdf`,
      image:        { type: 'jpeg', quality: 0.98 },
      html2canvas:  { scale: 2, useCORS: true, logging: false },
      jsPDF:        { unit: 'mm', format: 'a4', orientation: 'portrait' },
      pagebreak:    { mode: ['avoid-all', 'css', 'legacy'] }
    };

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (window as any).html2pdf().set(opt).from(element).save().then(() => {
      setIsGeneratingPDF(false);
      setShowPreview(false);
    });
  };

  // Filtered Checklist Calculation
  const categoriesList = ['ALL', ...Array.from(new Set(initialChecklist.map(i => i.category)))];

  const filteredChecklist = checklist.filter(item => {
    const matchesCategory = selectedCategoryFilter === 'ALL' || item.category === selectedCategoryFilter;
    const matchesSearch = item.description.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          item.comment.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          item.id.toString().includes(searchTerm);
    return matchesCategory && matchesSearch;
  });

  const StatusButton = ({ item, statusType, icon: Icon, colorClass, label }: { item: ChecklistItem; statusType: string; icon: React.ElementType; colorClass: string; label: string }) => (
    <button
      onClick={() => handleStatusChange(item.id, statusType)}
      className={`flex flex-col items-center justify-center p-2 rounded-lg border transition-all flex-1 text-xs font-semibold
        ${item.status === statusType 
          ? `${colorClass} shadow-md scale-105 border-2` 
          : 'border-slate-200 dark:border-slate-700 text-slate-400 dark:text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-700/50'
        }`}
    >
      <Icon className="w-4 h-4 mb-0.5" />
      <span className="text-[10px]">{label}</span>
    </button>
  );

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-900 text-slate-800 dark:text-slate-100 transition-colors duration-300">
      
      {/* HEADER / NAVBAR */}
      <header className="sticky top-0 z-50 bg-slate-900 text-white shadow-md px-4 py-3 flex justify-between items-center border-b border-slate-700">
        <div className="flex items-center gap-3">
          <div className="bg-blue-600 p-2 rounded-lg">
            <Zap className="w-6 h-6 text-yellow-300" />
          </div>
          <div>
            <h1 className="font-bold text-base sm:text-lg leading-tight">MP Tableros Eléctricos (87 Puntos)</h1>
            <p className="text-xs text-slate-400 hidden sm:block">Base de Datos & Reportes Preventivos Oficiales</p>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <button 
            onClick={exportToCSV}
            title="Exportar a CSV / Excel"
            className="flex items-center gap-1.5 bg-emerald-700 hover:bg-emerald-600 text-white px-3 py-2 rounded-lg text-xs font-semibold transition-colors"
          >
            <FileSpreadsheet className="w-4 h-4" />
            <span className="hidden md:inline">Exportar Excel (87)</span>
          </button>

          <button onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')} className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300">
            {theme === 'light' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5 text-yellow-400" />}
          </button>

          <button 
            onClick={() => setShowPreview(true)}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-3.5 py-2 rounded-lg text-xs md:text-sm font-medium shadow-md transition-all active:scale-95"
          >
            <FileText className="w-4 h-4" />
            <span>Vista PDF A4</span>
          </button>
        </div>
      </header>

      <main className="max-w-5xl mx-auto p-4 md:p-6 space-y-6 pb-24">
        
        {/* SECCIÓN 1: DATOS GENERALES */}
        {}
        <section className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-5">
          <div className="flex justify-between items-center border-b border-slate-200 dark:border-slate-700 pb-3 mb-4">
            <h2 className="font-bold text-base md:text-lg flex items-center gap-2 text-blue-600 dark:text-blue-400">
              <Building className="w-5 h-5" /> 1. Ficha Técnica y Orden de Trabajo
            </h2>
            <span className="text-xs bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300 font-mono px-2.5 py-1 rounded-md font-bold">
              {projectData.otNumber}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div>
              <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">N° Orden de Trabajo (OT)</label>
              <input type="text" name="otNumber" value={projectData.otNumber} onChange={handleProjectDataChange} className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-blue-500" />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">TAG / Código de Tablero</label>
              <input type="text" name="boardTag" value={projectData.boardTag} onChange={handleProjectDataChange} className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg p-2.5 font-mono font-bold text-blue-600 dark:text-blue-400 outline-none focus:ring-2 focus:ring-blue-500" />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">Tipo de Tablero</label>
              <input type="text" name="boardType" value={projectData.boardType} onChange={handleProjectDataChange} placeholder="Fuerza, Control, CCM..." className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-blue-500" />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">Proyecto / Planta</label>
              <input type="text" name="proyecto" value={projectData.proyecto} onChange={handleProjectDataChange} className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-blue-500" />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">Ubicación / Sala Eléctrica</label>
              <input type="text" name="location" value={projectData.location} onChange={handleProjectDataChange} className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-blue-500" />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">Cliente / Empresa</label>
              <input type="text" name="client" value={projectData.client} onChange={handleProjectDataChange} className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-blue-500" />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">Tensión Nominal (V)</label>
              <input type="text" name="voltage" value={projectData.voltage} onChange={handleProjectDataChange} placeholder="380V / 220V" className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-blue-500" />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">Corriente Nominal (A)</label>
              <input type="text" name="currentRating" value={projectData.currentRating} onChange={handleProjectDataChange} placeholder="630 A" className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-blue-500" />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">Marca / Modelo / Grado IP</label>
              <input type="text" name="brandModel" value={projectData.brandModel} onChange={handleProjectDataChange} placeholder="Marca y modelo gabinete" className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-blue-500" />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">Fecha Inspección</label>
              <input type="date" name="date" value={projectData.date} onChange={handleProjectDataChange} className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-blue-500" />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">Técnico Inspector</label>
              <input type="text" name="technician" value={projectData.technician} onChange={handleProjectDataChange} className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-blue-500" />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">Supervisor Responsable</label>
              <input type="text" name="supervisor" value={projectData.supervisor} onChange={handleProjectDataChange} className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-200 dark:border-slate-700 flex flex-col sm:flex-row justify-between items-center gap-3">
            <div className="w-full sm:w-1/2">
              <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">Logo Empresa / Cliente</label>
              <input type="file" accept="image/*" onChange={handleLogoUpload} className="w-full text-xs text-slate-500 file:mr-3 file:py-1.5 file:px-3 file:rounded-md file:border-0 file:bg-blue-50 dark:file:bg-blue-950 file:text-blue-700 dark:file:text-blue-300 hover:file:bg-blue-100 cursor-pointer" />
            </div>

            <div className="w-full sm:w-1/2">
              <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">Estado Operativo Diagnóstico</label>
              <select name="overallStatus" value={projectData.overallStatus} onChange={handleProjectDataChange} className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg p-2 text-sm font-bold text-slate-700 dark:text-slate-200">
                <option value="OPERATIVO">OPERATIVO (OK)</option>
                <option value="OPERATIVO CON OBS.">OPERATIVO CON OBSERVACIONES</option>
                <option value="FUERA DE SERVICIO / CRÍTICO">FUERA DE SERVICIO / CRÍTICO</option>
              </select>
            </div>
          </div>
        </section>

        {/* SECCIÓN 2: MEDICIONES ELÉCTRICAS Y TERMOGRAFÍA */}
        {}
        <section className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-5">
          <h2 className="font-bold text-base md:text-lg mb-4 flex items-center gap-2 text-amber-600 dark:text-amber-400 border-b border-slate-200 dark:border-slate-700 pb-3">
            <Activity className="w-5 h-5" /> 2. Registro de Mediciones Eléctricas y Termografía
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
            {/* Tensión */}
            <div className="bg-slate-50 dark:bg-slate-900/60 p-4 rounded-xl border border-slate-200 dark:border-slate-700 space-y-3">
              <h3 className="font-bold text-xs uppercase text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                <Zap className="w-4 h-4 text-yellow-500" /> Voltajes (V)
              </h3>
              <div className="grid grid-cols-3 gap-2">
                <div>
                  <span className="text-[10px] text-slate-400">L1-L2</span>
                  <input type="text" name="vL1L2" value={measurements.vL1L2} onChange={handleMeasurementChange} className="w-full p-1.5 border rounded bg-white dark:bg-slate-800 text-center font-mono text-xs" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-400">L2-L3</span>
                  <input type="text" name="vL2L3" value={measurements.vL2L3} onChange={handleMeasurementChange} className="w-full p-1.5 border rounded bg-white dark:bg-slate-800 text-center font-mono text-xs" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-400">L3-L1</span>
                  <input type="text" name="vL3L1" value={measurements.vL3L1} onChange={handleMeasurementChange} className="w-full p-1.5 border rounded bg-white dark:bg-slate-800 text-center font-mono text-xs" />
                </div>
              </div>
              <div className="grid grid-cols-3 gap-2 pt-1">
                <div>
                  <span className="text-[10px] text-slate-400">L1-N</span>
                  <input type="text" name="vL1N" value={measurements.vL1N} onChange={handleMeasurementChange} className="w-full p-1.5 border rounded bg-white dark:bg-slate-800 text-center font-mono text-xs" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-400">L2-N</span>
                  <input type="text" name="vL2N" value={measurements.vL2N} onChange={handleMeasurementChange} className="w-full p-1.5 border rounded bg-white dark:bg-slate-800 text-center font-mono text-xs" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-400">L3-N</span>
                  <input type="text" name="vL3N" value={measurements.vL3N} onChange={handleMeasurementChange} className="w-full p-1.5 border rounded bg-white dark:bg-slate-800 text-center font-mono text-xs" />
                </div>
              </div>
              <div>
                <span className="text-[10px] text-slate-400">Tensión Neutro-Tierra (N-PE)</span>
                <input type="text" name="vNPE" value={measurements.vNPE} onChange={handleMeasurementChange} className="w-full p-1.5 border rounded bg-white dark:bg-slate-800 text-center font-mono text-xs" />
              </div>
            </div>

            {/* Corriente */}
            <div className="bg-slate-50 dark:bg-slate-900/60 p-4 rounded-xl border border-slate-200 dark:border-slate-700 space-y-3">
              <h3 className="font-bold text-xs uppercase text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                <Sliders className="w-4 h-4 text-blue-500" /> Corrientes (Amperios)
              </h3>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <span className="text-[10px] text-slate-400">Fase L1</span>
                  <input type="text" name="iL1" value={measurements.iL1} onChange={handleMeasurementChange} className="w-full p-1.5 border rounded bg-white dark:bg-slate-800 text-center font-mono text-xs" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-400">Fase L2</span>
                  <input type="text" name="iL2" value={measurements.iL2} onChange={handleMeasurementChange} className="w-full p-1.5 border rounded bg-white dark:bg-slate-800 text-center font-mono text-xs" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-400">Fase L3</span>
                  <input type="text" name="iL3" value={measurements.iL3} onChange={handleMeasurementChange} className="w-full p-1.5 border rounded bg-white dark:bg-slate-800 text-center font-mono text-xs" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-400">Neutro (N)</span>
                  <input type="text" name="iN" value={measurements.iN} onChange={handleMeasurementChange} className="w-full p-1.5 border rounded bg-white dark:bg-slate-800 text-center font-mono text-xs" />
                </div>
              </div>
            </div>

            {/* Termografía */}
            <div className="bg-slate-50 dark:bg-slate-900/60 p-4 rounded-xl border border-slate-200 dark:border-slate-700 space-y-3">
              <h3 className="font-bold text-xs uppercase text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                <Thermometer className="w-4 h-4 text-red-500" /> Termografía (°C)
              </h3>
              <div>
                <span className="text-[10px] text-slate-400">Temp. Máxima Detectada (°C)</span>
                <input type="text" name="tempMax" value={measurements.tempMax} onChange={handleMeasurementChange} className="w-full p-1.5 border rounded bg-white dark:bg-slate-800 text-center font-mono text-xs font-bold text-red-600 dark:text-red-400" />
              </div>
              <div>
                <span className="text-[10px] text-slate-400">Temp. Ambiente (°C)</span>
                <input type="text" name="ambientTemp" value={measurements.ambientTemp} onChange={handleMeasurementChange} className="w-full p-1.5 border rounded bg-white dark:bg-slate-800 text-center font-mono text-xs" />
              </div>
            </div>
          </div>
        </section>

        {/* SECCIÓN 3: CHECKLIST DE INSPECCIÓN COMPLETO (87 PREGUNTAS) */}
        {}
        <section className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-5">
          
          {/* Header & Overall Metrics */}
          <div className="flex flex-col md:flex-row justify-between md:items-center gap-3 border-b border-slate-200 dark:border-slate-700 pb-4 mb-4">
            <div>
              <h2 className="font-bold text-base md:text-lg flex items-center gap-2 text-emerald-600 dark:text-emerald-400">
                <CheckSquare className="w-5 h-5" /> 3. Pauta de Inspección Mantenimiento Preventivo (87 Ítems)
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">Mostrando {filteredChecklist.length} de {checklist.length} preguntas</p>
            </div>

            <div className="flex flex-wrap gap-2 text-xs">
              <span className="bg-green-100 text-green-800 dark:bg-green-950 dark:text-green-300 px-2.5 py-1 rounded font-semibold">
                OK: {checklist.filter(i => i.status === 'OK').length}
              </span>
              <span className="bg-yellow-100 text-yellow-800 dark:bg-yellow-950 dark:text-yellow-300 px-2.5 py-1 rounded font-semibold">
                OBS: {checklist.filter(i => i.status === 'OBS').length}
              </span>
              <span className="bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-300 px-2.5 py-1 rounded font-semibold">
                CRIT: {checklist.filter(i => i.status === 'CRIT').length}
              </span>
              <span className="bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-300 px-2.5 py-1 rounded font-semibold">
                N/A: {checklist.filter(i => i.status === 'NA').length}
              </span>
              <span className="bg-slate-200 dark:bg-slate-900 text-slate-500 px-2.5 py-1 rounded font-semibold">
                Pendientes: {checklist.filter(i => i.status === null).length}
              </span>
            </div>
          </div>

          {/* Controls Bar: Search, Category Filter, Quick Fill */}
          <div className="flex flex-col md:flex-row gap-3 mb-6 bg-slate-50 dark:bg-slate-900/80 p-3 rounded-xl border border-slate-200 dark:border-slate-700">
            {/* Search Bar */}
            <div className="relative flex-1">
              <Search className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
              <input 
                type="text"
                placeholder="Buscar por pregunta, categoría o número (ej: 45, disyuntor, tierra)..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg pl-9 pr-3 py-2 text-xs outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            {/* Category Select Dropdown */}
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-slate-400 shrink-0" />
              <select 
                value={selectedCategoryFilter}
                onChange={(e) => setSelectedCategoryFilter(e.target.value)}
                className="bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg p-2 text-xs font-semibold outline-none focus:ring-2 focus:ring-emerald-500 max-w-[220px]"
              >
                <option value="ALL">Todas las Categorías (87)</option>
                {categoriesList.filter(c => c !== 'ALL').map((cat, idx) => (
                  <option key={idx} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            {/* Quick Fill Button */}
            <button 
              onClick={markVisibleAsOK}
              title="Marcar todos los ítems visibles actualmente como OK"
              className="flex items-center justify-center gap-1.5 bg-emerald-600 hover:bg-emerald-500 text-white px-3 py-2 rounded-lg text-xs font-semibold transition-colors shrink-0"
            >
              <CheckCheck className="w-4 h-4" />
              <span>Marcar Visibles OK</span>
            </button>
          </div>

          {/* Cards list for questions */}
          <div className="space-y-4">
            {filteredChecklist.length === 0 ? (
              <div className="text-center py-8 text-slate-400 text-xs">
                No se encontraron preguntas que coincidan con la búsqueda.
              </div>
            ) : (
              filteredChecklist.map((item) => (
                <div key={item.id} className="p-4 bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-xl space-y-3">
                  <div className="flex justify-between items-start gap-2">
                    <span className="text-[10px] font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wider bg-blue-50 dark:bg-blue-950/60 px-2 py-0.5 rounded border border-blue-200 dark:border-blue-800">
                      {item.category}
                    </span>
                    <span className="text-xs font-bold text-slate-400 font-mono bg-slate-200 dark:bg-slate-800 px-2 py-0.5 rounded">
                      Pregunta #{item.id}
                    </span>
                  </div>

                  <p className="font-semibold text-xs md:text-sm text-slate-800 dark:text-slate-200">
                    {item.description}
                  </p>

                  <div className="flex gap-2">
                    <StatusButton item={item} statusType="OK" icon={CheckCircle} label="Conforme (OK)" colorClass="bg-green-500 text-white border-green-600" />
                    <StatusButton item={item} statusType="OBS" icon={AlertTriangle} label="Observado" colorClass="bg-amber-500 text-white border-amber-600" />
                    <StatusButton item={item} statusType="CRIT" icon={XCircle} label="Crítico" colorClass="bg-red-600 text-white border-red-700" />
                    <StatusButton item={item} statusType="NA" icon={MinusCircle} label="N/A" colorClass="bg-slate-500 text-white border-slate-600" />
                  </div>

                  <textarea 
                    value={item.comment}
                    onChange={(e) => handleCommentChange(item.id, e.target.value)}
                    placeholder="Observaciones técnicas o acción requerida..."
                    className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg p-2.5 text-xs h-14 outline-none focus:ring-1 focus:ring-blue-500"
                  />

                  {/* Evidencias fotográficas del ítem */}
                  <div className="flex flex-wrap gap-2 items-center pt-1">
                    {item.images.map((img, idx) => (
                      <div key={idx} className="relative w-14 h-14 group rounded-lg overflow-hidden border border-slate-300 dark:border-slate-600">
                        <img src={img} className="w-full h-full object-cover" alt="Fotografía" />
                        <button onClick={() => removeImage(item.id, idx)} className="absolute top-0.5 right-0.5 bg-red-600 text-white rounded-full p-1 opacity-80 hover:opacity-100 transition-opacity">
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>
                    ))}
                    <label className="w-14 h-14 flex flex-col items-center justify-center border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-lg cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
                      <Camera className="w-4 h-4 text-slate-400" />
                      <span className="text-[8px] text-slate-400 font-medium mt-0.5">Foto</span>
                      <input type="file" accept="image/*" capture="environment" className="hidden" onChange={(e) => handleImageUpload(item.id, e)} />
                    </label>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>

        {/* SECCIÓN 4: CONCLUSIONES Y ASISTENTE IA */}
        {}
        <section className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-5">
          <div className="flex justify-between items-center mb-4 border-b border-slate-200 dark:border-slate-700 pb-3">
            <h2 className="font-bold text-base md:text-lg flex items-center gap-2 text-indigo-600 dark:text-indigo-400">
              <Wand2 className="w-5 h-5" /> 4. Diagnóstico Técnico y Recomendaciones
            </h2>
            <button 
              onClick={generateAIReport} 
              className="flex items-center gap-1.5 text-xs bg-indigo-600 hover:bg-indigo-500 text-white px-3 py-1.5 rounded-lg shadow transition-colors font-medium"
            >
              <Zap className="w-3.5 h-3.5 text-yellow-300" />
              <span>Diagnóstico Automático (87 Ítems)</span>
            </button>
          </div>

          <div className="space-y-4 text-sm">
            <div>
              <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">Diagnóstico General de Mantenimiento</label>
              <textarea 
                value={aiConclusions.diagnosis} 
                onChange={(e) => setAiConclusions({...aiConclusions, diagnosis: e.target.value})} 
                placeholder="Resumen del estado general del tablero..." 
                className="w-full border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 rounded-lg p-3 text-xs h-20 outline-none focus:ring-1 focus:ring-indigo-500" 
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">Riesgos Operativos Identificados</label>
              <textarea 
                value={aiConclusions.risks} 
                onChange={(e) => setAiConclusions({...aiConclusions, risks: e.target.value})} 
                placeholder="Riesgos potenciales para la instalación..." 
                className="w-full border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 rounded-lg p-3 text-xs h-16 outline-none focus:ring-1 focus:ring-indigo-500" 
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">Plan de Acciones Correctivas y Recomendaciones</label>
              <textarea 
                value={aiConclusions.recommendations} 
                onChange={(e) => setAiConclusions({...aiConclusions, recommendations: e.target.value})} 
                placeholder="Recomendaciones y repuestos requeridos..." 
                className="w-full border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 rounded-lg p-3 text-xs h-24 outline-none focus:ring-1 focus:ring-indigo-500" 
              />
            </div>
          </div>
        </section>
      </main>

      {/* MODAL PREVIEW Y GENERADOR DE PDF A4 */}
      {}
      {showPreview && (
        <div className="fixed inset-0 z-[100] bg-slate-950/80 backdrop-blur-sm flex flex-col p-2 md:p-6 overflow-y-auto items-center">
          <div className="w-full max-w-4xl bg-slate-800 text-white rounded-t-xl p-4 flex justify-between items-center sticky top-0 shadow-xl border-b border-slate-700 z-10">
            <div className="flex items-center gap-2">
              <FileText className="w-5 h-5 text-blue-400" />
              <h3 className="font-bold text-sm md:text-base">Vista de Impresión / Documento Oficial PDF (87 Puntos A4)</h3>
            </div>
            <div className="flex gap-2">
              <button onClick={() => setShowPreview(false)} className="px-3 py-1.5 bg-slate-700 hover:bg-slate-600 text-slate-200 rounded-lg text-xs font-semibold transition-colors">
                Cerrar
              </button>
              <button 
                onClick={handleExportPDF} 
                disabled={isGeneratingPDF} 
                className="flex items-center gap-1.5 px-4 py-1.5 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-xs font-bold shadow-md disabled:opacity-50 transition-colors"
              >
                <Download className="w-4 h-4" />
                <span>{isGeneratingPDF ? 'Procesando PDF...' : 'Descargar PDF (87 Puntos)'}</span>
              </button>
            </div>
          </div>
          
          <div className="bg-slate-300 w-full max-w-4xl p-4 md:p-8 overflow-x-auto rounded-b-xl">
            {/* HOJA IMPRESA EN FORMATO A4 OFICIAL */}
            <div ref={printRef} className="bg-white p-8 text-slate-900 shadow-2xl mx-auto w-full text-xs" style={{ minHeight: '297mm', width: '210mm', fontFamily: 'Inter, system-ui, Arial, sans-serif' }}>
              
              {/* Encabezado del Reporte */}
              <div className="flex justify-between items-center border-b-4 border-slate-900 pb-4 mb-6">
                <div className="max-w-[65%]">
                  <h1 className="text-xl font-black text-slate-900 uppercase tracking-tight">Informe Mantenimiento Preventivo MP</h1>
                  <p className="text-xs font-bold text-blue-800 uppercase tracking-wide">Pauta Técnica de Inspección (87 Puntos de Control)</p>
                </div>
                <div className="h-16 w-36 flex items-center justify-end">
                  {logo ? <img src={logo} className="max-h-full max-w-full object-contain" alt="Logo" /> : <div className="text-[9px] border p-2 text-slate-400 font-mono text-center">LOGO EMPRESA</div>}
                </div>
              </div>

              {/* Ficha Base de Datos Tablero */}
              <div className="mb-6 bg-slate-50 p-4 rounded-lg border border-slate-300">
                <div className="flex justify-between border-b pb-2 mb-3">
                  <span className="font-black text-slate-800 uppercase">Ficha Técnica del Tablero</span>
                  <span className="font-mono font-bold text-blue-900">OT: {projectData.otNumber || 'N/A'}</span>
                </div>
                <div className="grid grid-cols-3 gap-y-2 gap-x-4 text-[10px]">
                  <p><strong>TAG TABLERO:</strong> <span className="font-mono font-bold">{projectData.boardTag || 'S/N'}</span></p>
                  <p><strong>TIPO:</strong> {projectData.boardType || 'S/N'}</p>
                  <p><strong>ESTADO:</strong> <span className="font-bold text-blue-900">{projectData.overallStatus}</span></p>
                  
                  <p><strong>PROYECTO:</strong> {projectData.proyecto || 'S/N'}</p>
                  <p><strong>UBICACIÓN:</strong> {projectData.location || 'S/N'}</p>
                  <p><strong>CLIENTE:</strong> {projectData.client || 'S/N'}</p>

                  <p><strong>TENSIÓN:</strong> {projectData.voltage || 'N/R'}</p>
                  <p><strong>CORRIENTE NOM.:</strong> {projectData.currentRating || 'N/R'}</p>
                  <p><strong>MARCA/IP:</strong> {projectData.brandModel || 'N/R'}</p>

                  <p><strong>FECHA:</strong> {projectData.date || 'S/N'}</p>
                  <p><strong>INSPECTOR:</strong> {projectData.technician || 'S/N'}</p>
                  <p><strong>SUPERVISOR:</strong> {projectData.supervisor || 'S/N'}</p>
                </div>
              </div>

              {/* Tabla de Mediciones Eléctricas */}
              <div className="mb-6">
                <h2 className="text-xs font-black border-b-2 border-slate-900 pb-1 mb-2 text-slate-900 uppercase">1. Mediciones Eléctricas y Termográficas</h2>
                <div className="grid grid-cols-3 gap-3 text-[9px]">
                  <div className="border rounded p-2 bg-slate-50">
                    <p className="font-bold border-b mb-1 pb-0.5 text-center">VOLTAJES (V)</p>
                    <p>L1-L2: {measurements.vL1L2} V | L2-L3: {measurements.vL2L3} V</p>
                    <p>L3-L1: {measurements.vL3L1} V</p>
                    <p>L1-N: {measurements.vL1N} V | L2-N: {measurements.vL2N} V | L3-N: {measurements.vL3N} V</p>
                    <p>N-PE: {measurements.vNPE} V</p>
                  </div>
                  <div className="border rounded p-2 bg-slate-50">
                    <p className="font-bold border-b mb-1 pb-0.5 text-center">CORRIENTES (A)</p>
                    <p>Fase L1: {measurements.iL1} A</p>
                    <p>Fase L2: {measurements.iL2} A</p>
                    <p>Fase L3: {measurements.iL3} A</p>
                    <p>Neutro (N): {measurements.iN} A</p>
                  </div>
                  <div className="border rounded p-2 bg-slate-50">
                    <p className="font-bold border-b mb-1 pb-0.5 text-center">TERMOGRAFÍA (°C)</p>
                    <p className="font-bold text-red-700">Temp. Máx. Registrada: {measurements.tempMax} °C</p>
                    <p>Temp. Ambiente: {measurements.ambientTemp} °C</p>
                  </div>
                </div>
              </div>

              {/* Matriz de Checklist MP (87 Ítems) */}
              <div className="mb-6">
                <h2 className="text-xs font-black border-b-2 border-slate-900 pb-1 mb-2 text-slate-900 uppercase">2. Matriz Completa de Inspección MP (87 Puntos)</h2>
                <table className="w-full text-[9px] border-collapse border border-slate-300">
                  <thead>
                    <tr className="bg-slate-900 text-white">
                      <th className="p-1 border border-slate-900 text-center w-8">#</th>
                      <th className="p-1 border border-slate-900 text-left">CATEGORÍA / PUNTO DE EVALUACIÓN</th>
                      <th className="p-1 border border-slate-900 text-center w-12">ESTADO</th>
                      <th className="p-1 border border-slate-900 text-left">OBSERVACIÓN TÉCNICA</th>
                    </tr>
                  </thead>
                  <tbody>
                    {checklist.map((item) => (
                      <tr key={item.id} className="break-inside-avoid odd:bg-slate-50">
                        <td className="p-1 border border-slate-300 text-center font-mono font-bold">{item.id}</td>
                        <td className="p-1 border border-slate-300">
                          <span className="block text-[7px] font-bold text-slate-500 uppercase">{item.category}</span>
                          <span className="font-medium text-[8.5px]">{item.description}</span>
                        </td>
                        <td className="p-1 border border-slate-300 text-center font-black">
                          {item.status === 'OK' && <span className="text-green-700">OK</span>}
                          {item.status === 'OBS' && <span className="text-amber-600">OBS</span>}
                          {item.status === 'CRIT' && <span className="text-red-600">CRIT</span>}
                          {item.status === 'NA' && <span className="text-slate-400">N/A</span>}
                          {item.status === null && <span className="text-slate-300">-</span>}
                        </td>
                        <td className="p-1 border border-slate-300 text-slate-700 italic text-[8px]">{item.comment || 'Conforme'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Registro Fotográfico */}
              {checklist.some(i => i.images.length > 0) && (
                <div className="mb-6 break-inside-avoid">
                  <h2 className="text-xs font-black border-b-2 border-slate-900 pb-1 mb-3 text-slate-900 uppercase">3. Registro Fotográfico de Evidencias</h2>
                  <div className="grid grid-cols-2 gap-3">
                    {checklist.filter(i => i.images.length > 0).map((item) => (
                      item.images.map((img, idx) => (
                        <div key={`${item.id}-${idx}`} className="break-inside-avoid border rounded bg-slate-50 p-2">
                          <div className="h-40 w-full flex items-center justify-center bg-black rounded">
                            <img src={img} className="max-h-full max-w-full object-contain" alt="Evidencia" />
                          </div>
                          <div className="mt-1">
                            <p className="text-[8px] font-black text-blue-900 uppercase">Ítem #{item.id} - {item.category}</p>
                            <p className="text-[9px] text-slate-700 leading-tight">{item.description}</p>
                          </div>
                        </div>
                      ))
                    ))}
                  </div>
                </div>
              )}

              {/* Conclusiones y Diagnóstico */}
              <div className="mb-8 break-inside-avoid bg-slate-50 p-4 rounded-lg border border-slate-300 space-y-2">
                <h2 className="text-xs font-black border-b pb-1 text-slate-900 uppercase">4. Conclusiones y Plan de Acción</h2>
                {aiConclusions.diagnosis && (
                  <div>
                    <p className="text-[9px] font-bold uppercase text-blue-900">Diagnóstico Técnico:</p>
                    <p className="text-[10px] text-slate-800">{aiConclusions.diagnosis}</p>
                  </div>
                )}
                {aiConclusions.recommendations && (
                  <div>
                    <p className="text-[9px] font-bold uppercase text-blue-900">Recomendaciones y Acciones Correctivas:</p>
                    <p className="text-[10px] text-slate-800 whitespace-pre-wrap">{aiConclusions.recommendations}</p>
                  </div>
                )}
              </div>

              {/* Firmas */}
              <div className="mt-10 flex justify-between gap-8 break-inside-avoid">
                <div className="flex-1 text-center">
                  <div className="h-14 flex items-end justify-center mb-1">
                    <div className="w-40 border-b border-slate-900"></div>
                  </div>
                  <p className="font-black text-xs uppercase">Técnico Inspector</p>
                  <p className="text-[9px] text-slate-600">{projectData.technician || 'Nombre Inspector'}</p>
                </div>

                <div className="flex-1 text-center">
                  <div className="h-14 flex items-end justify-center mb-1">
                    <div className="w-40 border-b border-slate-900"></div>
                  </div>
                  <p className="font-black text-xs uppercase">Supervisor Eléctrico / Cliente</p>
                  <p className="text-[9px] text-slate-600">{projectData.supervisor || 'Nombre Supervisor'}</p>
                </div>
              </div>

            </div>
          </div>
        </div>
      )}
    </div>
  );
}