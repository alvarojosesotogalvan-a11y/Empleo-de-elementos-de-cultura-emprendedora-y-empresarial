import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  RotateCcw,
  SlidersHorizontal,
  TrendingUp,
} from 'lucide-react';
import { RapId } from '../types/curriculum';

interface RapInteractiveLabProps {
  rapId: RapId;
}

const formatCOP = (value: number) =>
  new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    maximumFractionDigits: 0,
  }).format(value);

/* -------------------------------------------------------------------------- */
/* RAP 01: Perfil Emprendedor & Matriz DOFA Interactiva                       */
/* -------------------------------------------------------------------------- */
function Rap01Lab() {
  const [traits, setTraits] = useState({
    iniciativa: 4,
    resiliencia: 5,
    dominioMicrofinanzas: 4,
    comunicacion: 3,
    gestionRiesgo: 4,
  });
  const [activeQuadrant, setActiveQuadrant] = useState<'F' | 'D' | 'O' | 'A'>('F');

  const avgScore = useMemo(() => {
    const vals = Object.values(traits);
    return vals.reduce((a, b) => a + b, 0) / vals.length;
  }, [traits]);

  const readinessState =
    avgScore >= 4.2
      ? { label: 'Perfil listo para liderar iniciativa propia', tone: 'text-[#0A5A34]', icon: CheckCircle2 }
      : avgScore >= 3.2
      ? { label: 'Perfil en consolidación: potenciar comunicación comercial', tone: 'text-[#B45309]', icon: TrendingUp }
      : { label: 'Base inicial: priorizar plan de fortalecimiento personal', tone: 'text-[#B91C1C]', icon: AlertTriangle };

  const StateIcon = readinessState.icon;

  const dofaData: Record<
    'F' | 'D' | 'O' | 'A',
    { title: string; origin: string; items: string[]; estrategia: string }
  > = {
    F: {
      title: 'Fortalezas',
      origin: 'Factor interno · Ventaja actual de Luisito',
      items: [
        'Formación técnica SENA en análisis de crédito, ahorro y cálculo financiero.',
        'Conocimiento directo del lenguaje y la realidad de los tenderos del barrio.',
        'Alta disciplina de estudio y credibilidad ética frente a sus vecinos.',
      ],
      estrategia:
        'Estrategia FO: Usar su formación técnica y confianza vecinal para ofrecer diagnósticos financieros sencillos a 10 negocios cercanos.',
    },
    D: {
      title: 'Debilidades',
      origin: 'Factor interno · Aspectos por mejorar',
      items: [
        'Capital semilla inicial muy limitado para alquilar oficina o comprar equipos.',
        'Temor inicial a fijar tarifas y cobrar por servicios profesionales.',
        'Poca experiencia previa en formalización tributaria y ventas B2B.',
      ],
      estrategia:
        'Estrategia DO: Operar sin arriendo mediante visitas en sitio y apoyarse en asesoría gratuita del Centro de Desarrollo Empresarial SENA.',
    },
    O: {
      title: 'Oportunidades',
      origin: 'Factor externo · Entorno productivo y social',
      items: [
        'Alta proporción de microempresas barriales sin contabilidad básica ni acceso a microcrédito.',
        'Programas de capital semilla como Fondo Emprender y alianzas con cooperativas locales.',
        'Creciente uso de billeteras digitales y WhatsApp por parte de pequeños comerciantes.',
      ],
      estrategia:
        'Estrategia FA/FO: Integrar herramientas gratuitas en celular para entregar reportes visuales claros que faciliten solicitudes de crédito formal.',
    },
    A: {
      title: 'Amenazas',
      origin: 'Factor externo · Riesgos del contexto',
      items: [
        'Desconfianza cultural de algunos comerciantes para compartir sus cifras reales.',
        'Competencia informal del crédito "gota a gota" por su aparente rapidez.',
        'Rotación o cierre temprano de pequeños locales en temporadas de bajas ventas.',
      ],
      estrategia:
        'Estrategia DA: Firmar acuerdos simples de confidencialidad y demostrar valor desde la primera visita con un ahorro inmediato en fugas de caja.',
    },
  };

  const traitConfig: { key: keyof typeof traits; label: string }[] = [
    { key: 'iniciativa', label: 'Iniciativa y proactividad' },
    { key: 'resiliencia', label: 'Resiliencia ante la escasez' },
    { key: 'dominioMicrofinanzas', label: 'Dominio técnico microfinanciero' },
    { key: 'comunicacion', label: 'Comunicación comercial y cobro' },
    { key: 'gestionRiesgo', label: 'Criterio y gestión del riesgo' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#DCE3DF]">
        <div>
          <h3 className="font-display text-lg font-semibold text-[#14231D]">
            Laboratorio 01 · Autodiagnóstico del Perfil Emprendedor y Matriz DOFA
          </h3>
          <p className="text-sm text-[#4C5D55] mt-0.5">
            Ajusta los niveles de competencias de Luisito (o los tuyos propios) para ver el diagnóstico y cruzar la matriz DOFA.
          </p>
        </div>
        <button
          type="button"
          onClick={() =>
            setTraits({
              iniciativa: 4,
              resiliencia: 5,
              dominioMicrofinanzas: 4,
              comunicacion: 3,
              gestionRiesgo: 4,
            })
          }
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#4C5D55] hover:text-[#14231D] border border-[#DCE3DF] rounded-lg bg-[#FFFFFF] transition-colors whitespace-nowrap"
        >
          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Restablecer perfil</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Sliders & Score */}
        <div className="lg:col-span-6 space-y-4">
          {traitConfig.map((item) => (
            <div key={item.key} className="space-y-1.5">
              <div className="flex items-center justify-between text-sm">
                <label htmlFor={`slider-${item.key}`} className="font-medium text-[#14231D]">
                  {item.label}
                </label>
                <span className="font-mono text-xs font-semibold text-[#0F7A47] tabular-nums">
                  {traits[item.key]} / 5
                </span>
              </div>
              <input
                id={`slider-${item.key}`}
                type="range"
                min={1}
                max={5}
                step={1}
                value={traits[item.key]}
                onChange={(e) =>
                  setTraits((prev) => ({
                    ...prev,
                    [item.key]: Number(e.target.value),
                  }))
                }
                className="w-full accent-[#0F7A47] h-2 bg-[#DCE3DF] rounded-lg cursor-pointer"
              />
            </div>
          ))}

          <div className="pt-4 mt-2 border-t border-[#DCE3DF] flex items-start justify-between gap-4">
            <div>
              <p className="text-xs text-[#4C5D55]">Índice de madurez emprendedora</p>
              <p className="font-mono text-2xl font-semibold text-[#14231D] tabular-nums mt-0.5">
                {avgScore.toFixed(1)} <span className="text-sm font-normal text-[#4C5D55]">/ 5.0</span>
              </p>
            </div>
            <div className={`flex items-start gap-2 text-xs font-semibold max-w-xs ${readinessState.tone}`}>
              <StateIcon className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{readinessState.label}</span>
            </div>
          </div>
        </div>

        {/* Right: Interactive DOFA Selector */}
        <div className="lg:col-span-6 space-y-4">
          <div className="grid grid-cols-4 gap-1.5 p-1 bg-[#F6F8F7] border border-[#DCE3DF] rounded-xl">
            {(['F', 'D', 'O', 'A'] as const).map((code) => {
              const active = activeQuadrant === code;
              const labels = {
                F: 'Fortalezas',
                D: 'Debilidades',
                O: 'Oportunidades',
                A: 'Amenazas',
              };
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => setActiveQuadrant(code)}
                  className={`py-2 px-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap truncate ${
                    active
                      ? 'bg-[#14231D] text-white'
                      : 'text-[#4C5D55] hover:text-[#14231D]'
                  }`}
                >
                  {labels[code]}
                </button>
              );
            })}
          </div>

          <div className="p-5 rounded-xl bg-[#F6F8F7] border border-[#DCE3DF] space-y-3">
            <div>
              <p className="text-xs text-[#4C5D55]">{dofaData[activeQuadrant].origin}</p>
              <h4 className="font-display text-base font-semibold text-[#14231D] mt-0.5">
                {dofaData[activeQuadrant].title} de Luisito
              </h4>
            </div>
            <ul className="space-y-2 text-sm text-[#2C3E36] list-disc list-inside">
              {dofaData[activeQuadrant].items.map((item, idx) => (
                <li key={idx} className="leading-relaxed">
                  {item}
                </li>
              ))}
            </ul>
            <div className="pt-3 border-t border-[#DCE3DF]">
              <p className="text-xs font-semibold text-[#0F7A47]">Acción estratégica derivada</p>
              <p className="mt-1 text-sm text-[#14231D] leading-relaxed">
                {dofaData[activeQuadrant].estrategia}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* RAP 02: Radar de Oportunidades del Barrio & Propuesta de Valor             */
/* -------------------------------------------------------------------------- */
interface BarrioClientCase {
  id: string;
  nombre: string;
  negocio: string;
  dolorFinanciero: string;
  costoProblemaMes: number;
  solucionLuisito: string;
  ahorroEstimadoMes: number;
  servicioRecomendado: string;
  impactoSocial: string;
}

const BARRIO_CASES: BarrioClientCase[] = [
  {
    id: 'marta',
    nombre: 'Doña Marta',
    negocio: 'Tienda de abarrotes (11 años en el barrio)',
    dolorFinanciero:
      'Pide $1.000.000 al gota a gota cada trimestre para surtir mercancía y paga $200.000 mensuales solo en intereses porque no tiene registros para un banco.',
    costoProblemaMes: 200000,
    solucionLuisito:
      'Ordenamiento de libro diario de ventas/compras + carpeta de ingresos reales para gestionar microcrédito en cooperativa local al 2,4% mensual.',
    ahorroEstimadoMes: 155000,
    servicioRecomendado: 'Plan Impulso Crédito Formal ($85.000/mes)',
    impactoSocial: 'Elimina el endeudamiento informal abusivo y protege el sustento de 4 personas.',
  },
  {
    id: 'carlos',
    nombre: 'Don Carlos',
    negocio: 'Panadería familiar (2 empleados)',
    dolorFinanciero:
      'Saca efectivo de la caja cada día para gastos personales y pierde visibilidad sobre el costo real de la harina y los servicios públicos.',
    costoProblemaMes: 280000,
    solucionLuisito:
      'Separación de caja hogar vs. negocio, asignación de salario fijo para el dueño y control semanal de márgenes por producto estrella.',
    ahorroEstimadoMes: 210000,
    servicioRecomendado: 'Plan Ordenamiento y Flujo de Caja ($85.000/mes)',
    impactoSocial: 'Estabiliza dos puestos de trabajo formales en el barrio y evita cierre por iliquidez.',
  },
  {
    id: 'rosa',
    nombre: 'Señora Rosa',
    negocio: 'Taller de confecciones desde casa',
    dolorFinanciero:
      'Recibe pedidos grandes de uniformes escolares, pero rechaza contratos por no saber costear ni tener liquidez para comprar tela al por mayor.',
    costoProblemaMes: 320000,
    solucionLuisito:
      'Hoja sencilla de costos por prenda, cotizador con anticipo del 50% y plan de ahorro programado para capital de trabajo.',
    ahorroEstimadoMes: 240000,
    servicioRecomendado: 'Plan Costeo y Capital de Trabajo ($85.000/mes)',
    impactoSocial: 'Impulsa el liderazgo económico femenino y duplica la capacidad productiva del taller.',
  },
];

function Rap02Lab() {
  const [selectedId, setSelectedId] = useState<string>('marta');
  const current = BARRIO_CASES.find((c) => c.id === selectedId) ?? BARRIO_CASES[0];
  const netBenefit = current.ahorroEstimadoMes - 85000;

  return (
    <div className="space-y-6">
      <div className="pb-4 border-b border-[#DCE3DF]">
        <h3 className="font-display text-lg font-semibold text-[#14231D]">
          Laboratorio 02 · Radar de Oportunidades del Barrio y Encaje de Propuesta de Valor
        </h3>
        <p className="text-sm text-[#4C5D55] mt-0.5">
          Selecciona cada microempresario entrevistado por Luisito para verificar el dolor financiero real y el valor económico que genera su solución.
        </p>
      </div>

      <div className="flex flex-wrap gap-2 p-1.5 bg-[#F6F8F7] border border-[#DCE3DF] rounded-xl">
        {BARRIO_CASES.map((item) => {
          const active = item.id === current.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedId(item.id)}
              className={`flex-1 min-w-[160px] py-2.5 px-3 text-left rounded-lg transition-colors ${
                active
                  ? 'bg-[#FFFFFF] text-[#14231D] border border-[#DCE3DF]'
                  : 'text-[#4C5D55] hover:text-[#14231D] border border-transparent'
              }`}
            >
              <span className="block text-sm font-semibold whitespace-nowrap truncate">
                {item.nombre}
              </span>
              <span className="block text-xs text-[#4C5D55] truncate">
                {item.negocio}
              </span>
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="p-5 rounded-xl bg-[#F6F8F7] border border-[#DCE3DF] space-y-4">
          <div className="text-xs font-mono text-[#B45309] font-semibold">
            Perfil del Cliente · Dolor Detectado
          </div>
          <p className="text-sm leading-relaxed text-[#14231D]">
            {current.dolorFinanciero}
          </p>
          <div className="pt-3 border-t border-[#DCE3DF] flex items-baseline justify-between gap-2">
            <span className="text-xs text-[#4C5D55]">Fuga o sobrecosto mensual estimado</span>
            <span className="font-mono text-lg font-semibold text-[#B45309] tabular-nums">
              {formatCOP(current.costoProblemaMes)} / mes
            </span>
          </div>
        </div>

        <div className="p-5 rounded-xl bg-[#EBF5EF] border border-[#C6E2D1] space-y-4">
          <div className="text-xs font-mono text-[#0A5A34] font-semibold">
            Mapa de Valor · MicroImpulso Barrio
          </div>
          <p className="text-sm leading-relaxed text-[#14231D]">
            {current.solucionLuisito}
          </p>
          <div className="pt-3 border-t border-[#C6E2D1] space-y-1.5 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-xs text-[#2C3E36]">Servicio ofrecido</span>
              <span className="font-semibold text-[#14231D]">{current.servicioRecomendado}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-[#2C3E36]">Beneficio neto mensual para el cliente</span>
              <span className="font-mono font-semibold text-[#0A5A34] tabular-nums">
                + {formatCOP(netBenefit)} / mes
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="text-sm text-[#2C3E36] flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#DCE3DF]">
        <span>
          <strong className="text-[#14231D]">Impacto social verificado:</strong> {current.impactoSocial}
        </span>
        <span className="font-mono text-xs text-[#0F7A47] font-semibold whitespace-nowrap">
          Relación beneficio / tarifa: {(current.ahorroEstimadoMes / 85000).toFixed(1)}x
        </span>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* RAP 03: Simulador Financiero de Plan de Negocio y Punto de Equilibrio      */
/* -------------------------------------------------------------------------- */
function Rap03Lab() {
  const [clientesMes, setClientesMes] = useState(22);
  const [tarifaMensual, setTarifaMensual] = useState(85000);
  const [costosFijos, setCostosFijos] = useState(680000);
  const [costoVariable, setCostoVariable] = useState(17000);
  const [showCanvas, setShowCanvas] = useState(false);

  const margenContribucion = tarifaMensual - costoVariable;
  const puntoEquilibrio =
    margenContribucion > 0 ? Math.ceil(costosFijos / margenContribucion) : 0;
  const ingresosTotales = clientesMes * tarifaMensual;
  const costosTotales = costosFijos + clientesMes * costoVariable;
  const utilidadNeta = ingresosTotales - costosTotales;
  const margenOperativo =
    ingresosTotales > 0 ? (utilidadNeta / ingresosTotales) * 100 : 0;

  // Coordinates for responsive SVG break-even chart (0 to 40 clientes)
  const maxClients = 40;
  const maxMoney = Math.max(
    maxClients * tarifaMensual,
    costosFijos + maxClients * costoVariable,
    1000000
  );
  const chartW = 460;
  const chartH = 210;
  const padL = 56;
  const padR = 18;
  const padT = 16;
  const padB = 30;
  const innerW = chartW - padL - padR;
  const innerH = chartH - padT - padB;

  const xPos = (clients: number) => padL + (clients / maxClients) * innerW;
  const yPos = (amount: number) => padT + innerH - (amount / maxMoney) * innerH;

  const peX = Math.min(xPos(puntoEquilibrio), chartW - padR);
  const peY = yPos(puntoEquilibrio * tarifaMensual);
  const curX = xPos(clientesMes);
  const curRevY = yPos(ingresosTotales);

  const canvasBlocks = [
    { titulo: '1. Segmentos de clientes', detalle: 'Tenderos, panaderías, talleres de confección y trabajadores independientes de estratos 1, 2 y 3.' },
    { titulo: '2. Propuesta de valor', detalle: 'Asesoría financiera presencial y económica para organizar caja, eliminar el gota a gota y acceder a microcrédito.' },
    { titulo: '3. Canales', detalle: 'Visitas puerta a puerta en el barrio, seguimiento diario por WhatsApp y talleres en juntas comunales.' },
    { titulo: '4. Relación con clientes', detalle: 'Acompañamiento cercano, lenguaje libre de tecnicismos y reportes claros quincenales.' },
    { titulo: '5. Fuentes de ingresos', detalle: 'Suscripción mensual por negocio ($85.000 COP) + diagnósticos puntuales de carpeta crediticia.' },
    { titulo: '6. Recursos clave', detalle: 'Conocimiento técnico SENA, plantillas simplificadas de flujo de caja, smartphone y red de confianza local.' },
    { titulo: '7. Actividades clave', detalle: 'Diagnóstico financiero, visitas semanales de control, preparación de soportes y educación financiera.' },
    { titulo: '8. Socios clave', detalle: 'Cooperativas de ahorro, bancos microfinancieros, Centro de Desarrollo Empresarial SENA y líderes barriales.' },
    { titulo: '9. Estructura de costos', detalle: 'Operación liviana sin arriendo inicial: transporte, datos móviles, papelería y fondo de formalización.' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#DCE3DF]">
        <div>
          <h3 className="font-display text-lg font-semibold text-[#14231D]">
            Laboratorio 03 · Simulador Financiero y Punto de Equilibrio (MicroImpulso Barrio)
          </h3>
          <p className="text-sm text-[#4C5D55] mt-0.5">
            Manipula las variables del plan de negocio de Luisito para comprobar cómo la disciplina financiera convierte su conocimiento en empresa rentable.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowCanvas((v) => !v)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#0F7A47] hover:bg-[#EBF5EF] border border-[#C6E2D1] rounded-lg transition-colors whitespace-nowrap"
        >
          <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{showCanvas ? 'Ocultar Modelo Canvas' : 'Ver 9 Bloques Canvas'}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Controls */}
        <div className="lg:col-span-5 space-y-4">
          <div className="space-y-1.5">
            <div className="flex justify-between text-sm">
              <label htmlFor="clientes-mes" className="font-medium text-[#14231D]">
                Microempresarios atendidos al mes
              </label>
              <span className="font-mono text-xs font-semibold text-[#0F7A47] tabular-nums">
                {clientesMes} clientes
              </span>
            </div>
            <input
              id="clientes-mes"
              type="range"
              min={2}
              max={40}
              step={1}
              value={clientesMes}
              onChange={(e) => setClientesMes(Number(e.target.value))}
              className="w-full accent-[#0F7A47] h-2 bg-[#DCE3DF] rounded-lg cursor-pointer"
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex justify-between text-sm">
              <label htmlFor="tarifa-mensual" className="font-medium text-[#14231D]">
                Tarifa mensual por asesoría (PV)
              </label>
              <span className="font-mono text-xs font-semibold text-[#0F7A47] tabular-nums">
                {formatCOP(tarifaMensual)}
              </span>
            </div>
            <input
              id="tarifa-mensual"
              type="range"
              min={50000}
              max={150000}
              step={5000}
              value={tarifaMensual}
              onChange={(e) => setTarifaMensual(Number(e.target.value))}
              className="w-full accent-[#0F7A47] h-2 bg-[#DCE3DF] rounded-lg cursor-pointer"
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex justify-between text-sm">
              <label htmlFor="costos-fijos" className="font-medium text-[#14231D]">
                Costos fijos mensuales (CF)
              </label>
              <span className="font-mono text-xs font-semibold text-[#14231D] tabular-nums">
                {formatCOP(costosFijos)}
              </span>
            </div>
            <input
              id="costos-fijos"
              type="range"
              min={300000}
              max={1600000}
              step={20000}
              value={costosFijos}
              onChange={(e) => setCostosFijos(Number(e.target.value))}
              className="w-full accent-[#0F7A47] h-2 bg-[#DCE3DF] rounded-lg cursor-pointer"
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex justify-between text-sm">
              <label htmlFor="costo-variable" className="font-medium text-[#14231D]">
                Costo variable por cliente (CV)
              </label>
              <span className="font-mono text-xs font-semibold text-[#14231D] tabular-nums">
                {formatCOP(costoVariable)}
              </span>
            </div>
            <input
              id="costo-variable"
              type="range"
              min={5000}
              max={45000}
              step={2000}
              value={costoVariable}
              onChange={(e) => setCostoVariable(Number(e.target.value))}
              className="w-full accent-[#0F7A47] h-2 bg-[#DCE3DF] rounded-lg cursor-pointer"
            />
          </div>

          <div className="pt-3 border-t border-[#DCE3DF] text-xs font-mono text-[#4C5D55]">
            Fórmula: PE = CF / (PV - CV) = {formatCOP(costosFijos)} /{' '}
            {formatCOP(Math.max(margenContribucion, 0))}
          </div>
        </div>

        {/* Live Break-Even Chart + KPI Strip */}
        <div className="lg:col-span-7 space-y-4">
          <div className="p-4 rounded-xl bg-[#F6F8F7] border border-[#DCE3DF]">
            <div className="flex items-center justify-between text-xs text-[#4C5D55] mb-2">
              <span className="font-semibold text-[#14231D]">
                Curva de Ingresos vs. Costos Totales (COP / mes)
              </span>
              <span className="font-mono tabular-nums">
                Punto de Equilibrio: {puntoEquilibrio > 0 ? `${puntoEquilibrio} clientes` : 'No viable'}
              </span>
            </div>

            <svg
              viewBox={`0 0 ${chartW} ${chartH}`}
              className="w-full h-auto"
              role="img"
              aria-label="Gráfica interactiva de punto de equilibrio financiero"
            >
              {/* Grid lines */}
              {[0, 0.25, 0.5, 0.75, 1].map((t) => {
                const y = padT + innerH * (1 - t);
                const valM = ((maxMoney * t) / 1000000).toFixed(1);
                return (
                  <g key={t}>
                    <line
                      x1={padL}
                      y1={y}
                      x2={chartW - padR}
                      y2={y}
                      stroke="#DCE3DF"
                      strokeDasharray={t === 0 ? undefined : '3 3'}
                    />
                    <text
                      x={padL - 8}
                      y={y + 3}
                      textAnchor="end"
                      fontSize="9"
                      fill="#4C5D55"
                      fontFamily="IBM Plex Mono, monospace"
                    >
                      ${valM}M
                    </text>
                  </g>
                );
              })}

              {/* X Axis labels */}
              {[0, 10, 20, 30, 40].map((c) => (
                <text
                  key={c}
                  x={xPos(c)}
                  y={chartH - 8}
                  textAnchor="middle"
                  fontSize="9"
                  fill="#4C5D55"
                  fontFamily="IBM Plex Mono, monospace"
                >
                  {c} cl.
                </text>
              ))}

              {/* Costos Totales line */}
              <line
                x1={xPos(0)}
                y1={yPos(costosFijos)}
                x2={xPos(maxClients)}
                y2={yPos(costosFijos + maxClients * costoVariable)}
                stroke="#B45309"
                strokeWidth="2.2"
              />

              {/* Ingresos Totales line */}
              <line
                x1={xPos(0)}
                y1={yPos(0)}
                x2={xPos(maxClients)}
                y2={yPos(maxClients * tarifaMensual)}
                stroke="#0F7A47"
                strokeWidth="2.5"
              />

              {/* Break-even marker */}
              {puntoEquilibrio > 0 && puntoEquilibrio <= maxClients && (
                <g>
                  <line
                    x1={peX}
                    y1={peY}
                    x2={peX}
                    y2={padT + innerH}
                    stroke="#14231D"
                    strokeWidth="1"
                    strokeDasharray="3 3"
                  />
                  <circle cx={peX} cy={peY} r="4.5" fill="#14231D" />
                </g>
              )}

              {/* Current client level indicator */}
              <line
                x1={curX}
                y1={padT}
                x2={curX}
                y2={padT + innerH}
                stroke="#0F7A47"
                strokeWidth="1.2"
                strokeDasharray="2 2"
                opacity="0.65"
              />
              <circle
                cx={curX}
                cy={curRevY}
                r="5"
                fill={utilidadNeta >= 0 ? '#0F7A47' : '#B91C1C'}
                stroke="#FFFFFF"
                strokeWidth="2"
              />
            </svg>

            <div className="mt-2 flex flex-wrap items-center gap-5 text-xs text-[#4C5D55]">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3 h-0.5 bg-[#0F7A47] inline-block" aria-hidden="true" />
                Ingresos totales
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3 h-0.5 bg-[#B45309] inline-block" aria-hidden="true" />
                Costos totales
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#14231D] inline-block" aria-hidden="true" />
                Punto de equilibrio ({puntoEquilibrio} clientes)
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-3.5 rounded-xl bg-[#FFFFFF] border border-[#DCE3DF]">
              <p className="text-xs text-[#4C5D55]">Ingresos / mes</p>
              <p className="mt-1 font-mono text-sm font-semibold text-[#14231D] tabular-nums">
                {formatCOP(ingresosTotales)}
              </p>
            </div>
            <div className="p-3.5 rounded-xl bg-[#FFFFFF] border border-[#DCE3DF]">
              <p className="text-xs text-[#4C5D55]">Costos / mes</p>
              <p className="mt-1 font-mono text-sm font-semibold text-[#14231D] tabular-nums">
                {formatCOP(costosTotales)}
              </p>
            </div>
            <div className="p-3.5 rounded-xl bg-[#FFFFFF] border border-[#DCE3DF]">
              <p className="text-xs text-[#4C5D55]">Utilidad neta</p>
              <p
                className={`mt-1 font-mono text-sm font-semibold tabular-nums ${
                  utilidadNeta >= 0 ? 'text-[#0A5A34]' : 'text-[#B91C1C]'
                }`}
              >
                {formatCOP(utilidadNeta)}
              </p>
            </div>
            <div className="p-3.5 rounded-xl bg-[#FFFFFF] border border-[#DCE3DF]">
              <p className="text-xs text-[#4C5D55]">Estado operativo</p>
              <p
                className={`mt-1 text-xs font-semibold flex items-center gap-1 ${
                  utilidadNeta >= 0 ? 'text-[#0A5A34]' : 'text-[#B91C1C]'
                }`}
              >
                {utilidadNeta >= 0 ? (
                  <>
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>Rentable ({margenOperativo.toFixed(0)}%)</span>
                  </>
                ) : (
                  <>
                    <AlertTriangle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>Déficit</span>
                  </>
                )}
              </p>
            </div>
          </div>
        </div>
      </div>

      {showCanvas && (
        <div className="pt-5 border-t border-[#DCE3DF]">
          <h4 className="font-display text-base font-semibold text-[#14231D] mb-3">
            Modelo de Negocio Canvas — MicroImpulso Barrio (Luisito)
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {canvasBlocks.map((block) => (
              <div
                key={block.titulo}
                className="p-4 rounded-xl bg-[#F6F8F7] border border-[#DCE3DF]"
              >
                <p className="text-xs font-semibold text-[#0F7A47]">{block.titulo}</p>
                <p className="mt-1.5 text-sm text-[#2C3E36] leading-relaxed">
                  {block.detalle}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* RAP 04: Mesa de Valoración y Rúbrica de Viabilidad                         */
/* -------------------------------------------------------------------------- */
interface RubricCriterion {
  id: string;
  nombre: string;
  descripcion: string;
  peso: number;
}

const RUBRIC_CRITERIA: RubricCriterion[] = [
  {
    id: 'mercado',
    nombre: 'Pertinencia frente a necesidades reales del sector',
    descripcion: 'El problema está validado con microempresarios reales y existe disposición de pago.',
    peso: 20,
  },
  {
    id: 'financiera',
    nombre: 'Sostenibilidad financiera y punto de equilibrio',
    descripcion: 'Costos realistas, margen positivo y cobro adaptado a la liquidez del barrio.',
    peso: 25,
  },
  {
    id: 'operacion',
    nombre: 'Viabilidad operativa y dominio técnico SENA',
    descripcion: 'El servicio puede prestarse con calidad utilizando las herramientas aprendidas.',
    peso: 15,
  },
  {
    id: 'social',
    nombre: 'Impacto social y productivo en la comunidad',
    descripcion: 'Fomenta la inclusión financiera formal y reduce dependencia del crédito informal.',
    peso: 20,
  },
  {
    id: 'riesgos',
    nombre: 'Identificación y mitigación de riesgos críticos',
    descripcion: 'Anticipa mora en cobros, resistencia cultural y deserción de clientes.',
    peso: 10,
  },
  {
    id: 'pitch',
    nombre: 'Claridad y persuasión en la sustentación (Pitch)',
    descripcion: 'Presenta datos concretos, historia coherente y propuesta clara en 3–5 minutos.',
    peso: 10,
  },
];

function Rap04Lab() {
  const [scores, setScores] = useState<Record<string, number>>({
    mercado: 5,
    financiera: 4,
    operacion: 5,
    social: 5,
    riesgos: 4,
    pitch: 4,
  });

  const weightedPercent = useMemo(() => {
    return RUBRIC_CRITERIA.reduce((acc, c) => {
      const val = scores[c.id] ?? 3;
      return acc + (val / 5) * c.peso;
    }, 0);
  }, [scores]);

  const verdict =
    weightedPercent >= 82
      ? {
          status: 'Propuesta Viable · Lista para etapa productiva o Fondo Emprender',
          tone: 'text-[#0A5A34] bg-[#EBF5EF] border-[#C6E2D1]',
          icon: CheckCircle2,
        }
      : weightedPercent >= 65
      ? {
          status: 'Viable con Ajustes · Reforzar criterios por debajo de 4/5',
          tone: 'text-[#B45309] bg-[#FEF3C7] border-[#FDE68A]',
          icon: TrendingUp,
        }
      : {
          status: 'Requiere Reestructuración · Revisar modelo financiero y validación',
          tone: 'text-[#B91C1C] bg-[#FEE2E2] border-[#FECACA]',
          icon: AlertTriangle,
        };

  const VerdictIcon = verdict.icon;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#DCE3DF]">
        <div>
          <h3 className="font-display text-lg font-semibold text-[#14231D]">
            Laboratorio 04 · Mesa de Valoración y Rúbrica de la Propuesta de Negocio
          </h3>
          <p className="text-sm text-[#4C5D55] mt-0.5">
            Evalúa la propuesta de Luisito (o la de tu propio equipo) de 1 a 5 en cada criterio SENA para emitir el concepto integral de viabilidad.
          </p>
        </div>
        <div className="font-mono text-2xl font-bold text-[#14231D] tabular-nums">
          {weightedPercent.toFixed(0)} / 100
        </div>
      </div>

      <div className="divide-y divide-[#DCE3DF] border border-[#DCE3DF] rounded-xl bg-[#FFFFFF]">
        {RUBRIC_CRITERIA.map((criterion) => {
          const val = scores[criterion.id];
          return (
            <div
              key={criterion.id}
              className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#14231D]">
                  <span>{criterion.nombre}</span>
                  <span className="text-xs font-mono font-normal text-[#4C5D55] tabular-nums">
                    ({criterion.peso}%)
                  </span>
                </div>
                <p className="text-xs text-[#4C5D55] mt-0.5 leading-relaxed">
                  {criterion.descripcion}
                </p>
              </div>

              <div className="flex items-center gap-1.5 shrink-0" role="radiogroup" aria-label={criterion.nombre}>
                {[1, 2, 3, 4, 5].map((n) => {
                  const selected = val === n;
                  return (
                    <button
                      key={n}
                      type="button"
                      onClick={() =>
                        setScores((prev) => ({ ...prev, [criterion.id]: n }))
                      }
                      className={`w-9 h-9 rounded-lg text-xs font-mono font-semibold transition-colors ${
                        selected
                          ? 'bg-[#0F7A47] text-white'
                          : 'bg-[#F6F8F7] text-[#4C5D55] hover:bg-[#E7ECEA] border border-[#DCE3DF]'
                      }`}
                    >
                      {n}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      <div className={`p-4 rounded-xl border flex items-center justify-between gap-4 flex-wrap ${verdict.tone}`}>
        <div className="flex items-center gap-2.5 text-sm font-semibold">
          <VerdictIcon className="w-5 h-5 shrink-0" aria-hidden="true" />
          <span>{verdict.status}</span>
        </div>
        <span className="font-mono text-xs font-semibold tabular-nums">
          Puntaje ponderado: {weightedPercent.toFixed(1)}%
        </span>
      </div>
    </div>
  );
}

export function RapInteractiveLab({ rapId }: RapInteractiveLabProps) {
  switch (rapId) {
    case 'RAP-01':
      return <Rap01Lab />;
    case 'RAP-02':
      return <Rap02Lab />;
    case 'RAP-03':
      return <Rap03Lab />;
    case 'RAP-04':
      return <Rap04Lab />;
  }
}
