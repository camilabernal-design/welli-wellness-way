import { 
  Armchair, 
  Brain,
  Calculator, 
  ShieldQuestion, 
  PlayCircle, 
  Smartphone, 
  Target, 
  MessageSquare, 
  GraduationCap,
  LayoutDashboard,
  Image,
  Gift,
  Video,
  Building2,
  FileText,
  CheckSquare,
  ChevronRight,
  Instagram,
  Zap,
  TrendingUp,
  Sparkles,
  Ticket,
  Home,
  Lightbulb,
  Users,
  Map,
  Monitor,
  BarChart3,
  Newspaper,
  HelpCircle,
  Stethoscope,
  Heart,
  Download,
  DollarSign,
  AlertTriangle,
  Handshake
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarFooter,
} from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import WelliLogoFull from "@/components/WelliLogoFull";
import welliLogoWhite from "@/assets/welli-logo-white.png";
import { TrainingRoute } from "@/types/training";
import { FARMER_MODULE_ORDER } from "@/lib/trainingModuleOrder";

interface AppSidebarProps {
  currentModule: number;
  onModuleChange: (module: number) => void;
  currentRoute: TrainingRoute;
  onGoToHub: () => void;
}

// Hunter modules (10)
const hunterModules = [
  { id: 1, title: "¿Qué es Welli?", icon: Lightbulb },
  { id: 2, title: "Videos por Alianza", icon: PlayCircle },
  { id: 3, title: "Welli vs Competencia", icon: BarChart3 },
  { id: 4, title: "Ecosistema Digital", icon: Monitor },
  { id: 5, title: "Validación y Cifras", icon: TrendingUp },
  { id: 6, title: "Welli en el Mundo", icon: Newspaper },
  { id: 7, title: "Propuesta de Valor", icon: Target },
  { id: 8, title: "Registro Clínica", icon: Building2 },
  { id: 9, title: "Quiz Final", icon: CheckSquare },
  { id: 10, title: "Próximos Pasos", icon: ChevronRight },
];

// Farmer/CS modules - Phase 1 (11)
const farmerPhase1Modules = [
  { id: 1, title: "El Secreto de la Agenda", icon: Armchair },
  { id: 2, title: "Tu Aliado en la Agenda", icon: Sparkles },
  { id: 3, title: "Simulador de Cuotas", icon: Calculator },
  { id: 4, title: "Objeciones y Cierre", icon: MessageSquare },
  { id: 5, title: "¿Afecta el Score?", icon: ShieldQuestion },
  { id: 6, title: "¿Cómo Funciona?", icon: PlayCircle },
  { id: 21, title: "Registro Clínica", icon: Building2 },
  { id: 7, title: "Perfilamiento", icon: Target },
  { id: 8, title: "Welli Check", icon: Zap },
  { id: 9, title: "Zona de Prueba", icon: LayoutDashboard },
  { id: 10, title: "Role-Play (5 Escenarios)", icon: MessageSquare },
  { id: 11, title: "Fin Fase 1", icon: GraduationCap },
];

// Farmer/CS modules - Phase 2 (12)
const farmerPhase2Modules = [
  { id: 12, title: "Bienvenida Maestría", icon: Sparkles },
  { id: 13, title: "Desembolso Completo", icon: DollarSign },
  { id: 14, title: "Desistimientos", icon: FileText },
  { id: 15, title: "Aliados en Redes", icon: Instagram },
  { id: 16, title: "Testimonios", icon: Video },
  { id: 17, title: "Welli Points", icon: Sparkles },
  { id: 18, title: "Welli Cupones", icon: Ticket },
  { id: 19, title: "Referidos", icon: Gift },
  { id: 20, title: "Material POP", icon: Image },
  { id: 22, title: "Quiz Final", icon: CheckSquare },
  { id: 23, title: "Checklist del Éxito", icon: CheckSquare },
];

// Aliado modules (5)
const aliadoModules = [
  { id: 1, title: "Welli Check", icon: Smartphone },
  { id: 2, title: "Cómo Pedir Desembolso", icon: Building2 },
  { id: 3, title: "Cuotas de Bienestar", icon: Heart },
  { id: 4, title: "Material POP", icon: Download },
  { id: 5, title: "Resumen Final", icon: CheckSquare },
];

// Maestría Equipo modules (11)
const maestriaEquipoModules = [
  { id: 1, title: "Fundamentos", icon: Brain },
  { id: 2, title: "3 Preguntas Diagnósticas", icon: MessageSquare },
  { id: 3, title: "3 Arquetipos", icon: Users },
  { id: 4, title: "Indagación Profunda", icon: ShieldQuestion },
  { id: 5, title: "Agenda por Arquetipo", icon: Armchair },
  { id: 6, title: "Estructura de Sesión", icon: LayoutDashboard },
  { id: 7, title: "Cómo Funciona la Plataforma", icon: Monitor },
  { id: 8, title: "Respuestas Comunes", icon: MessageSquare },
  { id: 9, title: "Activación Cerrada", icon: Target },
  { id: 10, title: "Segunda Sesión", icon: PlayCircle },
  { id: 11, title: "Certificación", icon: GraduationCap },
];

// Express Aliados modules (11)
const expressAliadosModules = [
  { id: 1, title: "Bienvenida", icon: Sparkles },
  { id: 2, title: "Cuénteme de su consulta", icon: MessageSquare },
  { id: 3, title: "Impacto en su agenda", icon: TrendingUp },
  { id: 4, title: "Cómo funciona Welli", icon: Monitor },
  { id: 5, title: "Lo que dirán sus pacientes", icon: MessageSquare },
  { id: 6, title: "Garantías", icon: ShieldQuestion },
  { id: 7, title: "Primera activación", icon: Target },
  { id: 8, title: "Welli Points", icon: Sparkles },
  { id: 9, title: "Registro de clínica", icon: Building2 },
  { id: 10, title: "Welli Cupones", icon: Sparkles },
  { id: 11, title: "Próximos pasos", icon: ChevronRight },
];

// Equipos Médicos modules (18)
const equiposMedicosFase1 = [
  { id: 1, title: "Bienvenida y visión", icon: Lightbulb },
  { id: 2, title: "El problema del mercado", icon: AlertTriangle },
  { id: 3, title: "Cómo funciona el crédito", icon: Zap },
  { id: 4, title: "Ventajas para tu compañía", icon: TrendingUp },
  { id: 5, title: "Modelo de la alianza", icon: Handshake },
  { id: 6, title: "Quién está detrás", icon: ShieldQuestion },
  { id: 7, title: "Ecosistema digital", icon: Monitor },
  { id: 8, title: "Ruta de vinculación", icon: CheckSquare },
];

const equiposMedicosFase2 = [
  { id: 9, title: "Vender con WELLI", icon: Sparkles },
  { id: 10, title: "WELLI en 2 minutos", icon: MessageSquare },
  { id: 11, title: "Semáforo de perfilamiento", icon: Target },
  { id: 12, title: "Simulador de cuota", icon: Calculator },
  { id: 13, title: "Calculadora de retorno", icon: BarChart3 },
  { id: 14, title: "Proceso paso a paso", icon: FileText },
  { id: 15, title: "Conversaciones difíciles", icon: MessageSquare },
  { id: 16, title: "Casos de éxito", icon: Video },
  { id: 17, title: "Herramientas de campo", icon: Download },
  { id: 18, title: "Quiz y certificación", icon: GraduationCap },
];

const getRouteConfig = (route: TrainingRoute) => {
  switch (route) {
    case 'hunter':
      return { title: 'Hunter', subtitle: 'Conquista Clínicas', color: 'welli-orange' };
    case 'farmer':
      return { title: 'Farmer / CS', subtitle: 'Maestría en Ventas', color: 'secondary' };
    case 'aliado':
      return { title: 'Aliado Médico', subtitle: 'Guía Rápida', color: 'welli-yellow' };
    case 'maestria-equipo':
      return { title: 'Maestría', subtitle: 'Metodología comercial', color: 'secondary' };
    case 'express-aliados':
      return { title: 'Capacitación Express', subtitle: 'Onboarding aliado', color: 'welli-yellow' };
    case 'equipos-medicos':
      return { title: 'Equipos Médicos', subtitle: 'Distribuidores de tecnología', color: 'secondary' };
    default:
      return { title: 'Training Hub', subtitle: '', color: 'primary' };
  }
};

const AppSidebar = ({ currentModule, onModuleChange, currentRoute, onGoToHub }: AppSidebarProps) => {
  const routeConfig = getRouteConfig(currentRoute);

  const renderHunterModules = () => (
    <SidebarGroup>
      <SidebarGroupLabel className="text-indigo-950/70 flex items-center gap-2">
        <span className="w-5 h-5 rounded-full bg-welli-orange text-white flex items-center justify-center text-xs font-bold">🎯</span>
        Ruta Hunter
      </SidebarGroupLabel>
      <SidebarGroupContent>
        <SidebarMenu>
          {hunterModules.map((module) => {
            const isActive = currentModule === module.id;
            const isCompleted = currentModule > module.id;
            
            return (
              <SidebarMenuItem key={module.id}>
                <SidebarMenuButton
                  onClick={() => onModuleChange(module.id)}
                  isActive={isActive}
                  className={`group transition-all ${isCompleted ? "text-sidebar-foreground/80" : ""}`}
                >
                  <module.icon className={`w-4 h-4 ${isActive ? "text-welli-orange" : isCompleted ? "text-green-500" : ""}`} />
                  <span className="truncate text-sm">{module.title}</span>
                  {isActive && <ChevronRight className="ml-auto w-4 h-4 text-welli-orange" />}
                </SidebarMenuButton>
              </SidebarMenuItem>
            );
          })}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  );

  const renderFarmerModules = () => (
    <>
      <SidebarGroup>
        <SidebarGroupLabel className="text-indigo-950/70 flex items-center gap-2">
          <span className="w-5 h-5 rounded-full bg-welli-orange text-white flex items-center justify-center text-xs font-bold">1</span>
          Fase 1: El Método del "Sí"
        </SidebarGroupLabel>
        <SidebarGroupContent>
          <SidebarMenu>
            {farmerPhase1Modules.map((module) => {
              const isActive = currentModule === module.id;
              const isCompleted = FARMER_MODULE_ORDER.indexOf(currentModule) > FARMER_MODULE_ORDER.indexOf(module.id);
              
              return (
                <SidebarMenuItem key={module.id}>
                  <SidebarMenuButton
                    onClick={() => onModuleChange(module.id)}
                    isActive={isActive}
                    className={`group transition-all ${isCompleted ? "text-sidebar-foreground/80" : ""}`}
                  >
                    <module.icon className={`w-4 h-4 ${isActive ? "text-welli-yellow" : isCompleted ? "text-green-500" : ""}`} />
                    <span className="truncate text-sm">{module.title}</span>
                    {isActive && <ChevronRight className="ml-auto w-4 h-4 text-welli-yellow" />}
                  </SidebarMenuButton>
                </SidebarMenuItem>
              );
            })}
          </SidebarMenu>
        </SidebarGroupContent>
      </SidebarGroup>

      <SidebarGroup className="mt-4">
        <SidebarGroupLabel className="text-indigo-950/70 flex items-center gap-2">
          <span className="w-5 h-5 rounded-full bg-secondary text-white flex items-center justify-center text-xs font-bold">2</span>
          Fase 2: Herramientas de Cierre
        </SidebarGroupLabel>
        <SidebarGroupContent>
          <SidebarMenu>
            {farmerPhase2Modules.map((module) => {
              const isActive = currentModule === module.id;
              const isCompleted = FARMER_MODULE_ORDER.indexOf(currentModule) > FARMER_MODULE_ORDER.indexOf(module.id);
              
              return (
                <SidebarMenuItem key={module.id}>
                  <SidebarMenuButton
                    onClick={() => onModuleChange(module.id)}
                    isActive={isActive}
                    className={`group transition-all ${isCompleted ? "text-sidebar-foreground/80" : ""}`}
                  >
                    <module.icon className={`w-4 h-4 ${isActive ? "text-secondary" : isCompleted ? "text-green-500" : ""}`} />
                    <span className="truncate text-sm">{module.title}</span>
                    {isActive && <ChevronRight className="ml-auto w-4 h-4 text-secondary" />}
                  </SidebarMenuButton>
                </SidebarMenuItem>
              );
            })}
          </SidebarMenu>
        </SidebarGroupContent>
      </SidebarGroup>
    </>
  );

  const renderAliadoModules = () => (
    <SidebarGroup>
      <SidebarGroupLabel className="text-indigo-950/70 flex items-center gap-2">
        <span className="w-5 h-5 rounded-full bg-welli-orange text-white flex items-center justify-center text-xs font-bold">⚕️</span>
        Guía Rápida
      </SidebarGroupLabel>
      <SidebarGroupContent>
        <SidebarMenu>
          {aliadoModules.map((module) => {
            const isActive = currentModule === module.id;
            const isCompleted = currentModule > module.id;
            
            return (
              <SidebarMenuItem key={module.id}>
                <SidebarMenuButton
                  onClick={() => onModuleChange(module.id)}
                  isActive={isActive}
                  className={`group transition-all ${isCompleted ? "text-sidebar-foreground/80" : ""}`}
                >
                  <module.icon className={`w-4 h-4 ${isActive ? "text-welli-yellow" : isCompleted ? "text-green-500" : ""}`} />
                  <span className="truncate text-sm">{module.title}</span>
                  {isActive && <ChevronRight className="ml-auto w-4 h-4 text-welli-yellow" />}
                </SidebarMenuButton>
              </SidebarMenuItem>
            );
          })}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  );


  const renderGenericRoute = (modules: { id: number; title: string; icon: typeof Home }[], label: string, accent: 'secondary' | 'welli-yellow', emoji: string) => (
    <SidebarGroup>
      <SidebarGroupLabel className="text-indigo-950/70 flex items-center gap-2">
        <span className={`w-5 h-5 rounded-full ${accent === 'secondary' ? 'bg-secondary' : 'bg-welli-yellow'} text-white flex items-center justify-center text-[10px] font-bold`}>{emoji}</span>
        {label}
      </SidebarGroupLabel>
      <SidebarGroupContent>
        <SidebarMenu>
          {modules.map((module) => {
            const isActive = currentModule === module.id;
            const isCompleted = currentModule > module.id;
            return (
              <SidebarMenuItem key={module.id}>
                <SidebarMenuButton
                  onClick={() => onModuleChange(module.id)}
                  isActive={isActive}
                  className={`group transition-all ${isCompleted ? "text-sidebar-foreground/80" : ""}`}
                >
                  <module.icon className={`w-4 h-4 ${isActive ? (accent === 'secondary' ? 'text-secondary' : 'text-welli-yellow') : isCompleted ? 'text-green-500' : ''}`} />
                  <span className="truncate text-sm">{module.title}</span>
                  {isActive && <ChevronRight className={`ml-auto w-4 h-4 ${accent === 'secondary' ? 'text-secondary' : 'text-welli-yellow'}`} />}
                </SidebarMenuButton>
              </SidebarMenuItem>
            );
          })}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  );

  return (
    <Sidebar className="border-r border-sidebar-border">
      <SidebarHeader className="p-4 border-b border-sidebar-border">
        <div className="flex flex-col items-center text-center">
          <img src={welliLogoWhite} alt="Welli" className="h-12 object-contain" />
          <h2 className="font-bold text-lg text-indigo-950 mt-1">{routeConfig.title}</h2>
          <p className="text-[10px] text-indigo-800 font-medium -mt-1">{routeConfig.subtitle}</p>
        </div>
      </SidebarHeader>

      {/* Back to Hub Button */}
      <div className="p-3 border-b border-sidebar-border">
        <Button
          onClick={onGoToHub}
          variant="outline"
          size="sm"
          className="w-full gap-2 text-xs"
        >
          <Home className="w-4 h-4" />
          Volver al Hub
        </Button>
      </div>

      <SidebarContent className="px-2">
        {currentRoute === 'hunter' && renderHunterModules()}
        {currentRoute === 'farmer' && renderFarmerModules()}
        
        {currentRoute === 'aliado' && renderAliadoModules()}
        {currentRoute === 'maestria-equipo' && renderGenericRoute(maestriaEquipoModules, 'Maestría · Equipo Welli', 'secondary', '🧠')}
        {currentRoute === 'express-aliados' && renderGenericRoute(expressAliadosModules, 'Capacitación Express', 'welli-yellow', '⚡')}
        {currentRoute === 'equipos-medicos' && (
          <>
            {renderGenericRoute(equiposMedicosFase1, 'Fase 1 · Nivel directivo', 'secondary', '🩻')}
            {renderGenericRoute(equiposMedicosFase2, 'Fase 2 · Fuerza comercial', 'welli-yellow', '⚙️')}
          </>
        )}
      </SidebarContent>


      <SidebarFooter className="p-4 border-t border-sidebar-border">
        <div className="text-center">
          <p className="text-xs text-indigo-950/60">
            © {new Date().getFullYear()} Welli
          </p>
          <a
            href="https://www.welli.com.co"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-indigo-950 hover:underline"
          >
            welli.com.co
          </a>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
};

export default AppSidebar;
