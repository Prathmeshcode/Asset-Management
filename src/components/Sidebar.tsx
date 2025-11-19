import { useState } from "react";
import { 
  FileCheck, 
  MessageSquare, 
  FileText, 
  BookOpen, 
  TrendingUp, 
  Grid,
  FolderOpen,
  Droplet,
  Tag,
  ChevronRight,
  Store,
  Package,
  FileQuestion,
  FileSignature
} from "lucide-react";

interface MenuItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  subItems?: SubMenuItem[];
}

interface SubMenuItem {
  id: string;
  label: string;
  icon: React.ReactNode;
}

interface SidebarProps {
  onItemSelect?: (itemId: string) => void;
  activeItem?: string;
  onExpandChange?: (expanded: boolean) => void;
}

export default function Sidebar({ onItemSelect, activeItem = "auto-qc", onExpandChange }: SidebarProps) {
  const [isSidebarExpanded, setIsSidebarExpanded] = useState(false);
  const [isServicesExpanded, setIsServicesExpanded] = useState(false);

  const menuItems: MenuItem[] = [
    { id: "auto-qc", label: "Auto QC", icon: <FileCheck size={20} /> },
    { id: "grievance", label: "Grievance Details", icon: <MessageSquare size={20} /> },
    { id: "report", label: "Report", icon: <FileText size={20} /> },
    { id: "e-passbook", label: "E-passbook", icon: <BookOpen size={20} /> },
    { id: "payment-trend", label: "Payment Trend", icon: <TrendingUp size={20} /> },
    { 
      id: "services", 
      label: "Services", 
      icon: <Grid size={20} />,
      subItems: [
        { id: "water", label: "Water", icon: <Droplet size={18} /> },
        { id: "trade", label: "Trade", icon: <Store size={18} /> },
        { id: "assets", label: "Assets", icon: <Package size={18} /> },
        { id: "rti", label: "RTI", icon: <FileQuestion size={18} /> },
        { id: "rts", label: "RTS", icon: <FileSignature size={18} /> },
      ]
    },
    { id: "dms", label: "DMS", icon: <FolderOpen size={20} /> },
    { id: "water-connection", label: "Water Connection", icon: <Droplet size={20} /> },
    { id: "discount", label: "Discount Data", icon: <Tag size={20} /> },
  ];

  const handleMenuClick = (itemId: string) => {
    if (itemId === "services") {
      setIsServicesExpanded(!isServicesExpanded);
    } else {
      onItemSelect?.(itemId);
      setIsServicesExpanded(false);
    }
  };

  const handleSubMenuClick = (subItemId: string) => {
    onItemSelect?.(subItemId);
  };

  return (
    <aside
      className={`fixed left-0 top-[84px] bottom-0 bg-white border-r border-gray-200 transition-all duration-300 ease-in-out shadow-lg z-30 ${
        isSidebarExpanded ? "w-[230px]" : "w-[70px]"
      }`}
      onMouseEnter={() => {
        setIsSidebarExpanded(true);
        onExpandChange?.(true);
      }}
      onMouseLeave={() => {
        setIsSidebarExpanded(false);
        setIsServicesExpanded(false);
        onExpandChange?.(false);
      }}
    >
      {/* Navigation Menu */}
      <nav className="py-3 overflow-y-auto h-full scrollbar-thin bg-gradient-to-b from-slate-50 via-blue-50 to-indigo-50">
        <div className="space-y-1 px-3">
          {menuItems.map((item) => (
            <div key={item.id}>
              {/* Main Menu Item */}
              <button
                onClick={() => handleMenuClick(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group relative ${
                  activeItem === item.id && item.id !== "services"
                    ? "bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 text-white shadow-lg shadow-blue-500/50"
                    : "text-gray-600 hover:bg-gradient-to-r hover:from-blue-50 hover:via-indigo-50 hover:to-purple-50 hover:text-blue-700"
                }`}
              >
                {/* Active Indicator Bar */}
                {activeItem === item.id && item.id !== "services" && (
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-gradient-to-b from-yellow-400 via-orange-400 to-red-400 rounded-r-full shadow-lg"></div>
                )}

                <div className={`flex-shrink-0 transition-all duration-200 ${
                  activeItem === item.id && item.id !== "services" ? "text-yellow-100 drop-shadow-lg scale-110" : "text-slate-500 group-hover:text-indigo-600 group-hover:scale-105"
                }`}>
                  {item.icon}
                </div>
                
                <span
                  className={`text-sm font-medium transition-all duration-300 whitespace-nowrap flex-1 text-left ${
                    isSidebarExpanded ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-2 w-0"
                  } ${
                    activeItem === item.id && item.id !== "services" ? "font-semibold tracking-wide" : ""
                  }`}
                >
                  {item.label}
                </span>

                {/* Services Chevron */}
                {item.subItems && isSidebarExpanded && (
                  <ChevronRight
                    size={16}
                    className={`transition-all duration-300 ${
                      activeItem === item.id && item.id !== "services" 
                        ? "text-yellow-100" 
                        : "text-slate-400 group-hover:text-indigo-500"
                    } ${
                      isServicesExpanded ? "rotate-90" : ""
                    }`}
                  />
                )}
              </button>

              {/* Sub Menu */}
              {item.subItems && isServicesExpanded && isSidebarExpanded && (
                <div className="mt-1 space-y-1 ml-3 pl-8 border-l-2 border-transparent bg-gradient-to-b from-blue-200 via-indigo-200 to-purple-200 bg-clip-border" style={{ borderImage: 'linear-gradient(to bottom, #93c5fd, #c7d2fe, #e9d5ff) 1' }}>
                  {item.subItems.map((subItem) => (
                    <button
                      key={subItem.id}
                      onClick={() => handleSubMenuClick(subItem.id)}
                      className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg transition-all duration-200 text-sm ${
                        activeItem === subItem.id
                          ? "bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-500 text-white font-semibold shadow-md shadow-blue-400/50"
                          : "text-slate-600 hover:bg-gradient-to-r hover:from-cyan-50 hover:via-blue-50 hover:to-indigo-50 hover:text-blue-700 hover:font-medium"
                      }`}
                    >
                      <div className={`flex-shrink-0 transition-all duration-200 ${
                        activeItem === subItem.id ? "text-cyan-100 scale-110 drop-shadow-md" : "text-slate-500 group-hover:text-blue-600"
                      }`}>{subItem.icon}</div>
                      <span className={activeItem === subItem.id ? "tracking-wide" : ""}>{subItem.label}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </nav>
    </aside>
  );
}