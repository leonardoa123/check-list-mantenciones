"use client";

import React, { useState, useEffect, useRef } from 'react';
import { 
  Camera, FileText, CheckCircle, AlertTriangle, XCircle, 
  Zap, Wand2, Moon, Sun, User, MapPin, Building, 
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
  // --- 1. DATOS GENERALES DEL TABLERO (1-12) ---
  { id: 1, category: '1. Datos Generales', description: 'Fecha [xx/xx/xxxx]', status: null, comment: '', images: [] },
  { id: 2, category: '1. Datos Generales', description: 'Hora [xx:xx]', status: null, comment: '', images: [] },
  { id: 3, category: '1. Datos Generales', description: 'Nombre tablero [texto libre]', status: null, comment: '', images: [] },
  { id: 4, category: '1. Datos Generales', description: 'Tag [texto libre]', status: null, comment: '', images: [] },
  { id: 5, category: '1. Datos Generales', description: 'N° Activo Fijo [n°]', status: null, comment: '', images: [] },
  { id: 6, category: '1. Datos Generales', description: 'Nombre tablero de alimentación [texto libre]', status: null, comment: '', images: [] },
  { id: 7, category: '1. Datos Generales', description: 'Edificio [texto libre]', status: null, comment: '', images: [] },
  { id: 8, category: '1. Datos Generales', description: 'Piso [n°]', status: null, comment: '', images: [] },
  { id: 9, category: '1. Datos Generales', description: 'Sector [texto libre]', status: null, comment: '', images: [] },
  { id: 10, category: '1. Datos Generales', description: 'Nombre mantenedor responsable del Mantenimiento Preventivo [texto libre]', status: null, comment: '', images: [] },
  { id: 11, category: '1. Datos Generales', description: '¿Cuál es el número de OT del mantenimiento? [1234567]', status: null, comment: '', images: [] },
  { id: 12, category: '1. Datos Generales', description: '¿Estado de cierre? [abierto/cerrado]', status: null, comment: '', images: [] },

  // --- 2. MEDICIONES ELÉCTRICAS (13-28) ---
  { id: 13, category: '2. Mediciones Eléctricas', description: 'Tipo de carga: ¿tiene circuitos trifásicos? [si/no]', status: null, comment: '', images: [] },
  { id: 14, category: '2. Mediciones Eléctricas', description: 'Breaker general: IR [A]', status: null, comment: '', images: [] },
  { id: 15, category: '2. Mediciones Eléctricas', description: 'Breaker general: IS [A]', status: null, comment: '', images: [] },
  { id: 16, category: '2. Mediciones Eléctricas', description: 'Breaker general: IT [A]', status: null, comment: '', images: [] },
  { id: 17, category: '2. Mediciones Eléctricas', description: 'Breaker general: Ineutro [A]', status: null, comment: '', images: [] },
  { id: 18, category: '2. Mediciones Eléctricas', description: 'Alimentador general: Itierra [A]', status: null, comment: '', images: [] },
  { id: 19, category: '2. Mediciones Eléctricas', description: 'Alimentador general: Ifuga (IR+IS+IT+Ineutro+Itierra) (medido con pinza envolvente) [A]', status: null, comment: '', images: [] },
  { id: 20, category: '2. Mediciones Eléctricas', description: 'Breaker general: VR-S [V]', status: null, comment: '', images: [] },
  { id: 21, category: '2. Mediciones Eléctricas', description: 'Breaker general: VS-T [V]', status: null, comment: '', images: [] },
  { id: 22, category: '2. Mediciones Eléctricas', description: 'Breaker general: VR-T [V]', status: null, comment: '', images: [] },
  { id: 23, category: '2. Mediciones Eléctricas', description: 'Breaker general: VR-neutro [V]', status: null, comment: '', images: [] },
  { id: 24, category: '2. Mediciones Eléctricas', description: 'Breaker general: VS-neutro [V]', status: null, comment: '', images: [] },
  { id: 25, category: '2. Mediciones Eléctricas', description: 'Breaker general: VT-neutro [V]', status: null, comment: '', images: [] },
  { id: 26, category: '2. Mediciones Eléctricas', description: 'Breaker general: Vneutro-tierra [V]', status: null, comment: '', images: [] },
  { id: 27, category: '2. Mediciones Eléctricas', description: 'Breaker general: Secuencia de fases [reloj/contrareloj]', status: null, comment: '', images: [] },
  { id: 28, category: '2. Mediciones Eléctricas', description: 'Breaker general: Ajuste [A]', status: null, comment: '', images: [] },

  // --- 3. POWER METER Y CIRCUITOS (29-37) ---
  { id: 29, category: '3. Power Meter y Circuitos', description: 'Cantidad de circuitos [n°]', status: null, comment: '', images: [] },
  { id: 30, category: '3. Power Meter y Circuitos', description: '¿Tiene Power Meter? [si/no]', status: null, comment: '', images: [] },
  { id: 31, category: '3. Power Meter y Circuitos', description: '¿Está el Power Meter conectado a punto de red? [si/no/NA]', status: null, comment: '', images: [] },
  { id: 32, category: '3. Power Meter y Circuitos', description: 'Power Meter: IRmax [A]', status: null, comment: '', images: [] },
  { id: 33, category: '3. Power Meter y Circuitos', description: 'Power Meter: ISmax [A]', status: null, comment: '', images: [] },
  { id: 34, category: '3. Power Meter y Circuitos', description: 'Power Meter: ITmax [A]', status: null, comment: '', images: [] },
  { id: 35, category: '3. Power Meter y Circuitos', description: 'Power Meter: F.Pot. instantáneo [0 a 1]', status: null, comment: '', images: [] },
  { id: 36, category: '3. Power Meter y Circuitos', description: 'Power Meter: THD-V instantáneo [%]', status: null, comment: '', images: [] },
  { id: 37, category: '3. Power Meter y Circuitos', description: 'Power Meter: THD-I instantáneo [%]', status: null, comment: '', images: [] },

  // --- 4. TEMPERATURA (38-40) ---
  { id: 38, category: '4. Temperatura', description: '¿Posee puntos calientes? [si/no]', status: null, comment: '', images: [] },
  { id: 39, category: '4. Temperatura', description: '¿Máxima temperatura interior? [°C]', status: null, comment: '', images: [] },
  { id: 40, category: '4. Temperatura', description: '¿Lugar/equipo de la máxima temperatura interior? (nombre equipo y circuito) [texto libre]', status: null, comment: '', images: [] },

  // --- 5. INSPECCIÓN VISUAL Y SEGURIDAD (41-59) ---
  { id: 41, category: '5. Inspección Visual', description: '¿Existen elementos sobrepasados o que puedan ver sobrepasada su capacidad nominal de corriente, como interruptores, contactores, diferenciales, conductores u otros? [si/no]', status: null, comment: '', images: [] },
  { id: 42, category: '5. Inspección Visual', description: '¿Cuenta con la indicación del Índice de Protección (IP)? [si/no]', status: null, comment: '', images: [] },
  { id: 43, category: '5. Inspección Visual', description: '¿El grado de protección IP del tablero y sus pasadas de cables es adecuado para el ambiente donde se encuentra instalado? [si/no]', status: null, comment: '', images: [] },
  { id: 44, category: '5. Inspección Visual', description: '¿Los alimentadores y circuitos están marcados de forma legible, permanente e indeleble? [si/no]', status: null, comment: '', images: [] },
  { id: 45, category: '5. Inspección Visual', description: '¿Posee un cuadro de cargas para identificar los circuitos y su destino/función? [si/no]', status: null, comment: '', images: [] },
  { id: 46, category: '5. Inspección Visual', description: '¿Posee un diagrama unilineal legible y actualizado, y que esté en concordancia con el cuadro de cargas? [si/no]', status: null, comment: '', images: [] },
  { id: 47, category: '5. Inspección Visual', description: '¿Posee de forma clara la posición que deben tener las palancas de accionamiento de los interruptores, al cerrar o abrir el circuito? [si/no]', status: null, comment: '', images: [] },
  { id: 48, category: '5. Inspección Visual', description: '¿Existen elementos ajenos, almacenamiento u obstrucciones que afecten el acceso, operación, ventilación o mantenimiento del tablero? [si/no]', status: null, comment: '', images: [] },
  { id: 49, category: '5. Inspección Visual', description: '¿Quedan posiciones disponibles en las barras de neutro y tierra? [si/no]', status: null, comment: '', images: [] },
  { id: 50, category: '5. Inspección Visual', description: 'Antes del presente Mantenimiento Preventivo, ¿el tablero se encuentra con alta presencia de polvo? [si/no]', status: null, comment: '', images: [] },
  { id: 51, category: '5. Inspección Visual', description: '¿El tablero posee placa características legible, permanente y con la información mínima requerida? [si/no]', status: null, comment: '', images: [] },
  { id: 52, category: '5. Inspección Visual', description: '¿Posee señalética de "Peligro Eléctrico"? [si/no]', status: null, comment: '', images: [] },
  { id: 53, category: '5. Inspección Visual', description: '¿Posee cubierta cubre equipos (contrapuerta)? [si/no]', status: null, comment: '', images: [] },
  { id: 54, category: '5. Inspección Visual', description: '¿Los dispositivos de maniobra y/o protección solo son accesibles en la contrapuerta? [si/no]', status: null, comment: '', images: [] },
  { id: 55, category: '5. Inspección Visual', description: '¿Existe protección acrílica para barras de fases? [si/no]', status: null, comment: '', images: [] },
  { id: 56, category: '5. Inspección Visual', description: '¿Cumple con código de colores (azul, negro, rojo, blanco, verde, verde/amarillo)? [si/no]', status: null, comment: '', images: [] },
  { id: 57, category: '5. Inspección Visual', description: '¿Cuenta con borneras de conexión? [si/no]', status: null, comment: '', images: [] },
  { id: 58, category: '5. Inspección Visual', description: '¿Existe una iluminación mínima de 500 lux para revisar/operar el tablero? [si/no]', status: null, comment: '', images: [] },
  { id: 59, category: '5. Inspección Visual', description: '¿Se puede acceder adecuadamente al tablero para mantenimiento u operación? [si/no]', status: null, comment: '', images: [] },

  // --- 6. ESTADO DE COMPONENTES (60-77) ---
  { id: 60, category: '6. Estado de Componentes', description: 'En caso de tener instrumentos de medida, ¿miden correctamente voltaje y corriente? [si/no/NA]', status: null, comment: '', images: [] },
  { id: 61, category: '6. Estado de Componentes', description: '¿Se encuentran terminales sueltos? [si/no]', status: null, comment: '', images: [] },
  { id: 62, category: '6. Estado de Componentes', description: '¿Se encuentran señales de arco, carbonización, y/o derretimiento de cubierta de cables/equipos/barras? [si/no]', status: null, comment: '', images: [] },
  { id: 63, category: '6. Estado de Componentes', description: '¿La ventilación del tablero es adecuada considerando temperatura interior, obstrucciones, ventiladores y filtros? [si/no]', status: null, comment: '', images: [] },
  { id: 64, category: '6. Estado de Componentes', description: '¿Los filtros se encuentran sucios o los sacaron antes del presente Mantenimiento Preventivo? [si/no/NA]', status: null, comment: '', images: [] },
  { id: 65, category: '6. Estado de Componentes', description: '¿Las luces piloto están en buen estado? [si/no]', status: null, comment: '', images: [] },
  { id: 66, category: '6. Estado de Componentes', description: '¿Envolvente (gabinete, bisagras y pinturas) se encuentran en buen estado, sin deformaciones golpes fisuras o corrosión crítica? [si/no]', status: null, comment: '', images: [] },
  { id: 67, category: '6. Estado de Componentes', description: '¿Los aparatos de maniobra y/o protecciones están marcados de forma legible, permanente e indeleble? [si/no]', status: null, comment: '', images: [] },
  { id: 68, category: '6. Estado de Componentes', description: '¿Están desconectadas entre sí las barras de neutro y tierra? [si/no]', status: null, comment: '', images: [] },
  { id: 69, category: '6. Estado de Componentes', description: '¿La bandeja interior está en buen estado (tapa, laterales, etc.)? [si/no]', status: null, comment: '', images: [] },
  { id: 70, category: '6. Estado de Componentes', description: '¿Todos los elementos dentro del tablero (barras, protecciones, conductores, canalizaciones, otros equipos) están soportados correctamente, sin solturas o apoyos improvisados? [si/no]', status: null, comment: '', images: [] },
  { id: 71, category: '6. Estado de Componentes', description: '¿Los cables están protegidos de cortes en los accesos y salidas del tablero (uso de burletes o accesorios tipo prensa estopa? [si/no]', status: null, comment: '', images: [] },
  { id: 72, category: '6. Estado de Componentes', description: '¿Existen circuitos que debieran contar con protección diferencial y no la poseen? [si/no]', status: null, comment: '', images: [] },
  { id: 73, category: '6. Estado de Componentes', description: '¿Puerta del tablero operativa, abre, cierra y permite cierre seguro, con llave maestra eléctrica o dentro de sala eléctrica? [si/no]', status: null, comment: '', images: [] },
  { id: 74, category: '6. Estado de Componentes', description: '¿Está debidamente anclado al piso/muro/pedestal? [si/no]', status: null, comment: '', images: [] },
  { id: 75, category: '6. Estado de Componentes', description: '¿La cubierta cubre equipos tiene un cierre completo y adecuado? [si/no]', status: null, comment: '', images: [] },
  { id: 76, category: '6. Estado de Componentes', description: '¿La estructura está aterrizada? [si/no]', status: null, comment: '', images: [] },
  { id: 77, category: '6. Estado de Componentes', description: '¿Los dispositivos de control, indicador visual o luces piloto, cuentan con una protección que tiene como máximo de 10 Amperes? [si/no]', status: null, comment: '', images: [] },

  // --- 7. CONEXIONES, PRUEBAS Y LIMPIEZA (78-87) ---
  { id: 78, category: '7. Conexiones y Pruebas', description: '¿Los conductores están conectados correctamente, con terminales de conexión, sin conexiones deficientes? [si/no]', status: null, comment: '', images: [] },
  { id: 79, category: '7. Conexiones y Pruebas', description: '¿Botón TEST de diferenciales funciona? [si/no/NA]', status: null, comment: '', images: [] },
  { id: 80, category: '7. Conexiones y Pruebas', description: '¿La sensibilidad de los diferenciales es la nominal? [si/no/NA]', status: null, comment: '', images: [] },
  { id: 81, category: '7. Conexiones y Pruebas', description: '¿Se realizó prueba de transferencia (si aplica)? [si/no/NA]', status: null, comment: '', images: [] },
  { id: 82, category: '7. Conexiones y Pruebas', description: '¿Se realizó la limpieza técnica del tablero? [si/no]', status: null, comment: '', images: [] },
  { id: 83, category: '7. Conexiones y Pruebas', description: '¿Se realizó el reapriete de conexiones (si aplica)? [si/no/NA]', status: null, comment: '', images: [] },
  { id: 84, category: '7. Conexiones y Pruebas', description: '¿Se retiraron elementos ajenos? [si/no/NA]', status: null, comment: '', images: [] },
  { id: 85, category: '7. Conexiones y Pruebas', description: '¿Requiere corrección urgente? [si/no]', status: null, comment: '', images: [] },
  { id: 86, category: '7. Conexiones y Pruebas', description: '¿Se tiene acción correctiva definida? [si/no/NA]', status: null, comment: '', images: [] },
  { id: 87, category: '7. Conexiones y Pruebas', description: '¿Existe alguna observación adicional que quiera declarar? [texto libre]', status: null, comment: '', images: [] }
];

export default function App() {
  const [theme, setTheme] = useState('light');
  
  // Project Info
  const [projectData, setProjectData] = useState({
    otNumber: '',
    proyecto: '',
    location: '',
    client: '',
    date: new Date().toISOString().split('T')[0],
    technician: '',
    supervisor: '',
    boardTag: '',
    boardType: '',
    voltage: '',
    currentRating: '',
    brandModel: '',
    ipRating: '',
    overallStatus: 'OPERATIVO'
  });

  // Electrical Measurements
  const [measurements, setMeasurements] = useState({
    vL1L2: '', vL2L3: '', vL3L1: '',
    vL1N: '', vL2N: '', vL3N: '',
    vNPE: '',
    iL1: '', iL2: '', iL3: '', iN: '',
    tempMax: '',
    ambientTemp: ''
  });

  const [logo, setLogo] = useState<string | null>('/logo-empresa.png');
  const [checklist, setChecklist] = useState<ChecklistItem[]>(initialChecklist);
  const [aiConclusions, setAiConclusions] = useState<{ diagnosis: string; risks: string; recommendations: string }>({ diagnosis: '', risks: '', recommendations: '' });
  const [isGeneratingPDF, setIsGeneratingPDF] = useState(false);

  // Filters for handling 87 items cleanly
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState('ALL');
  const [searchTerm, setSearchTerm] = useState('');

  const printRef = useRef(null);
  const [html2pdfReady, setHtml2pdfReady] = useState(false);

  useEffect(() => {
    const script = document.createElement('script');
    script.src = "https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js";
    script.async = true;
    script.onload = () => setHtml2pdfReady(true);
    script.onerror = () => console.error('Error cargando html2pdf');
    document.body.appendChild(script);
    return () => { document.body.removeChild(script); };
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
    if (!html2pdfReady) {
      alert('El generador PDF aún se está cargando. Intente nuevamente en unos segundos.');
      return;
    }
    setIsGeneratingPDF(true);
    
    const element = printRef.current;
    const opt = {
      margin:       [8, 8, 8, 8],
      filename:     `Informe_MP_87Puntos_${projectData.boardTag}_${projectData.date}.pdf`,
      image:        { type: 'jpeg', quality: 0.98 },
      html2canvas:  { scale: 2, useCORS: true, logging: false },
      jsPDF:        { unit: 'mm', format: 'letter', orientation: 'portrait' },
      pagebreak:    { mode: ['avoid-all', 'css', 'legacy'] }
    };

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (window as any).html2pdf().set(opt).from(element).save().then(() => {
      setIsGeneratingPDF(false);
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
            onClick={handleExportPDF}
            disabled={!html2pdfReady}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-3.5 py-2 rounded-lg text-xs md:text-sm font-medium shadow-md transition-all active:scale-95 disabled:opacity-50"
          >
            <FileText className="w-4 h-4" />
            <span>{!html2pdfReady ? 'Cargando PDF...' : isGeneratingPDF ? 'Generando PDF...' : 'Descargar PDF Carta'}</span>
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
          <div className="mb-4 border-b border-slate-200 dark:border-slate-700 pb-3">
            <h2 className="font-bold text-base md:text-lg flex items-center gap-2 text-indigo-600 dark:text-indigo-400">
              <Wand2 className="w-5 h-5" /> 4. Diagnóstico Técnico y Recomendaciones
            </h2>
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

      {/* CONTENIDO IMPRIMIBLE PDF (oculto en pantalla, visible para html2pdf) */}
      <div className="fixed top-0 left-0 z-[-1] opacity-0 pointer-events-none" style={{ width: '216mm' }}>
        <div ref={printRef} className="bg-white p-8 text-slate-900 text-xs" style={{ minHeight: '279mm', fontFamily: 'Inter, system-ui, Arial, sans-serif' }}>
              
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
  );
}