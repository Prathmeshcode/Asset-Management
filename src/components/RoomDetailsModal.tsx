import React, { useState, useRef, useEffect } from "react";
import { Button } from "./ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "./ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { X, Maximize2 } from "lucide-react";

export interface ShapeParameters {
  shapeType: string;
  length?: string;
  width?: string;
  radius?: string;
  side?: string;
  base?: string;
  height?: string;
  side1?: string;
  side2?: string;
  area: number;
}

interface RoomDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (params: ShapeParameters) => void;
  initialShape?: string;
  initialParams?: ShapeParameters;
}

const RoomDetailsModal: React.FC<RoomDetailsModalProps> = ({
  isOpen,
  onClose,
  onSave,
  initialShape = "Rectangle",
  initialParams,
}) => {
  const [selectedShape, setSelectedShape] = useState<string>(initialShape);
  const [shapeParams, setShapeParams] = useState<ShapeParameters>({
    shapeType: initialShape,
    area: 0,
  });
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (initialParams) {
      setShapeParams(initialParams);
      setSelectedShape(initialParams.shapeType || initialShape);
    }
  }, [initialParams, initialShape]);

  const handleInputChange = (field: keyof ShapeParameters, value: string) => {
    setShapeParams((prev) => {
      const updated = { ...prev, [field]: value };

      // Calculate area based on shape
      let calculatedArea = 0;

      if (selectedShape === "Rectangle") {
        const length = parseFloat(updated.length as string) || 0;
        const width = parseFloat(updated.width as string) || 0;
        calculatedArea = length * width;
      } else if (selectedShape === "Square") {
        const side = parseFloat(updated.side as string) || 0;
        calculatedArea = side * side;
      } else if (selectedShape === "Circle") {
        const radius = parseFloat(updated.radius as string) || 0;
        calculatedArea = Math.PI * radius * radius;
      } else if (selectedShape === "Semi-Circle") {
        const radius = parseFloat(updated.radius as string) || 0;
        calculatedArea = (Math.PI * radius * radius) / 2;
      } else if (selectedShape === "Quarter-Circle") {
        const radius = parseFloat(updated.radius as string) || 0;
        calculatedArea = (Math.PI * radius * radius) / 4;
      } else if (selectedShape === "Triangle") {
        const base = parseFloat(updated.base as string) || 0;
        const height = parseFloat(updated.height as string) || 0;
        calculatedArea = (base * height) / 2;
      } else if (selectedShape === "Trapezium") {
        const side1 = parseFloat(updated.side1 as string) || 0;
        const side2 = parseFloat(updated.side2 as string) || 0;
        const height = parseFloat(updated.height as string) || 0;
        calculatedArea = ((side1 + side2) * height) / 2;
      }

      updated.area = calculatedArea;
      return updated;
    });
  };

  const handleShapeChange = (shape: string) => {
    setSelectedShape(shape);
    setShapeParams({
      shapeType: shape,
      area: 0,
    });
  };

  const handleSave = () => {
    if (shapeParams.area > 0) {
      onSave({ ...shapeParams, shapeType: selectedShape });
      onClose();
    }
  };

  const renderShapeInputs = () => {
    switch (selectedShape) {
      case "Rectangle":
        return (
          <div className="space-y-2">
            <div>
              <label className="block text-[10px] font-medium text-gray-600 mb-1">
                Length
              </label>
              <div className="relative">
                <input
                  type="number"
                  step="0.01"
                  value={shapeParams.length || ""}
                  onChange={(e) => handleInputChange("length", e.target.value)}
                  className="w-full px-2.5 py-1.5 bg-white border border-gray-300 rounded-md focus:ring-1 focus:ring-blue-400 focus:border-blue-400 text-gray-800 placeholder-gray-400 text-xs transition-all"
                  placeholder="0.00"
                />
                <span className="absolute right-2.5 top-1.5 text-[10px] text-gray-500 font-medium">m</span>
              </div>
            </div>
            <div>
              <label className="block text-[10px] font-medium text-gray-600 mb-1">
                Width
              </label>
              <div className="relative">
                <input
                  type="number"
                  step="0.01"
                  value={shapeParams.width || ""}
                  onChange={(e) => handleInputChange("width", e.target.value)}
                  className="w-full px-2.5 py-1.5 bg-white border border-gray-300 rounded-md focus:ring-1 focus:ring-blue-400 focus:border-blue-400 text-gray-800 placeholder-gray-400 text-xs transition-all"
                  placeholder="0.00"
                />
                <span className="absolute right-2.5 top-1.5 text-[10px] text-gray-500 font-medium">m</span>
              </div>
            </div>
          </div>
        );

      case "Square":
        return (
          <div className="space-y-2">
            <div>
              <label className="block text-[10px] font-medium text-gray-600 mb-1">
                Side
              </label>
              <div className="relative">
                <input
                  type="number"
                  step="0.01"
                  value={shapeParams.side || ""}
                  onChange={(e) => handleInputChange("side", e.target.value)}
                  className="w-full px-2.5 py-1.5 bg-white border border-gray-300 rounded-md focus:ring-1 focus:ring-blue-400 focus:border-blue-400 text-gray-800 placeholder-gray-400 text-xs transition-all"
                  placeholder="0.00"
                />
                <span className="absolute right-2.5 top-1.5 text-[10px] text-gray-500 font-medium">m</span>
              </div>
            </div>
          </div>
        );

      case "Circle":
      case "Semi-Circle":
      case "Quarter-Circle":
        return (
          <div className="space-y-2">
            <div>
              <label className="block text-[10px] font-medium text-gray-600 mb-1">
                Radius
              </label>
              <div className="relative">
                <input
                  type="number"
                  step="0.01"
                  value={shapeParams.radius || ""}
                  onChange={(e) => handleInputChange("radius", e.target.value)}
                  className="w-full px-2.5 py-1.5 bg-white border border-gray-300 rounded-md focus:ring-1 focus:ring-blue-400 focus:border-blue-400 text-gray-800 placeholder-gray-400 text-xs transition-all"
                  placeholder="0.00"
                />
                <span className="absolute right-2.5 top-1.5 text-[10px] text-gray-500 font-medium">m</span>
              </div>
            </div>
          </div>
        );

      case "Triangle":
        return (
          <div className="space-y-2">
            <div>
              <label className="block text-[10px] font-medium text-gray-600 mb-1">
                Base
              </label>
              <div className="relative">
                <input
                  type="number"
                  step="0.01"
                  value={shapeParams.base || ""}
                  onChange={(e) => handleInputChange("base", e.target.value)}
                  className="w-full px-2.5 py-1.5 bg-white border border-gray-300 rounded-md focus:ring-1 focus:ring-blue-400 focus:border-blue-400 text-gray-800 placeholder-gray-400 text-xs transition-all"
                  placeholder="0.00"
                />
                <span className="absolute right-2.5 top-1.5 text-[10px] text-gray-500 font-medium">m</span>
              </div>
            </div>
            <div>
              <label className="block text-[10px] font-medium text-gray-600 mb-1">
                Height
              </label>
              <div className="relative">
                <input
                  type="number"
                  step="0.01"
                  value={shapeParams.height || ""}
                  onChange={(e) => handleInputChange("height", e.target.value)}
                  className="w-full px-2.5 py-1.5 bg-white border border-gray-300 rounded-md focus:ring-1 focus:ring-blue-400 focus:border-blue-400 text-gray-800 placeholder-gray-400 text-xs transition-all"
                  placeholder="0.00"
                />
                <span className="absolute right-2.5 top-1.5 text-[10px] text-gray-500 font-medium">m</span>
              </div>
            </div>
          </div>
        );

      case "Trapezium":
        return (
          <div className="space-y-2">
            <div>
              <label className="block text-[10px] font-medium text-gray-600 mb-1">
                Side 1 (Top)
              </label>
              <div className="relative">
                <input
                  type="number"
                  step="0.01"
                  value={shapeParams.side1 || ""}
                  onChange={(e) => handleInputChange("side1", e.target.value)}
                  className="w-full px-2.5 py-1.5 bg-white border border-gray-300 rounded-md focus:ring-1 focus:ring-blue-400 focus:border-blue-400 text-gray-800 placeholder-gray-400 text-xs transition-all"
                  placeholder="0.00"
                />
                <span className="absolute right-2.5 top-1.5 text-[10px] text-gray-500 font-medium">m</span>
              </div>
            </div>
            <div>
              <label className="block text-[10px] font-medium text-gray-600 mb-1">
                Side 2 (Bottom)
              </label>
              <div className="relative">
                <input
                  type="number"
                  step="0.01"
                  value={shapeParams.side2 || ""}
                  onChange={(e) => handleInputChange("side2", e.target.value)}
                  className="w-full px-2.5 py-1.5 bg-white border border-gray-300 rounded-md focus:ring-1 focus:ring-blue-400 focus:border-blue-400 text-gray-800 placeholder-gray-400 text-xs transition-all"
                  placeholder="0.00"
                />
                <span className="absolute right-2.5 top-1.5 text-[10px] text-gray-500 font-medium">m</span>
              </div>
            </div>
            <div>
              <label className="block text-[10px] font-medium text-gray-600 mb-1">
                Height
              </label>
              <div className="relative">
                <input
                  type="number"
                  step="0.01"
                  value={shapeParams.height || ""}
                  onChange={(e) => handleInputChange("height", e.target.value)}
                  className="w-full px-2.5 py-1.5 bg-white border border-gray-300 rounded-md focus:ring-1 focus:ring-blue-400 focus:border-blue-400 text-gray-800 placeholder-gray-400 text-xs transition-all"
                  placeholder="0.00"
                />
                <span className="absolute right-2.5 top-1.5 text-[10px] text-gray-500 font-medium">m</span>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  // Helper to check if parameters are filled
  const hasLength = shapeParams.length && parseFloat(shapeParams.length) > 0;
  const hasWidth = shapeParams.width && parseFloat(shapeParams.width) > 0;
  const hasSide = shapeParams.side && parseFloat(shapeParams.side) > 0;
  const hasRadius = shapeParams.radius && parseFloat(shapeParams.radius) > 0;
  const hasBase = shapeParams.base && parseFloat(shapeParams.base) > 0;
  const hasHeight = shapeParams.height && parseFloat(shapeParams.height) > 0;
  const hasSide1 = shapeParams.side1 && parseFloat(shapeParams.side1) > 0;
  const hasSide2 = shapeParams.side2 && parseFloat(shapeParams.side2) > 0;

  const renderShapeVisualization = () => {
    const areaInSqFt = shapeParams.area * 10.7639;

    return (
      <div className="flex flex-col h-full space-y-3">
        {/* Top Section (20%): Calculated Area Display */}
        <div className="h-[20%] min-h-[80px] bg-gradient-to-br from-blue-50 via-white to-cyan-50/30 rounded-xl border border-blue-200/50 shadow-sm p-4 flex items-center justify-center">
          <div className="text-center">
            <div className="text-[10px] text-gray-500 uppercase tracking-wider font-bold mb-1">
              Calculated Area
            </div>
            <div className="flex items-center justify-center gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600 leading-tight">
                  {shapeParams.area.toFixed(2)}
                </div>
                <div className="text-[10px] text-gray-600 font-semibold mt-0.5">sq.m</div>
              </div>
              <div className="h-10 w-px bg-gradient-to-b from-transparent via-gray-300 to-transparent"></div>
              <div className="text-center">
                <div className="text-xl font-bold text-gray-700">
                  {areaInSqFt.toFixed(1)}
                </div>
                <div className="text-[9px] text-gray-500 font-medium mt-0.5">sq.ft</div>
              </div>
            </div>
          </div>
        </div>

        {/* Separator Line */}
        <div className="h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent"></div>

        {/* Bottom Section (80%): Shape Visualization */}
        <div className="flex-1 bg-gradient-to-br from-gray-50/50 to-blue-50/30 rounded-xl p-4 border border-gray-200/60 flex flex-col items-center justify-center relative overflow-hidden">
          
          {/* Grid Background */}
          <div className="absolute inset-0 opacity-[0.08]">
            <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="grid" width="30" height="30" patternUnits="userSpaceOnUse">
                  <path d="M 30 0 L 0 0 0 30" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-blue-400"/>
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid)" />
            </svg>
          </div>

          <svg width="200" height="200" viewBox="0 0 240 240" className="relative z-10">
            {/* Gradient Definitions */}
            <defs>
              <linearGradient id="rectGradientLight" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="rgba(59, 130, 246, 0.12)" />
                <stop offset="100%" stopColor="rgba(34, 211, 238, 0.12)" />
              </linearGradient>
              <linearGradient id="strokeGradientLight" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#3b82f6" />
                <stop offset="100%" stopColor="#06b6d4" />
              </linearGradient>
              <radialGradient id="circleGradientLight">
                <stop offset="0%" stopColor="rgba(59, 130, 246, 0.15)" />
                <stop offset="100%" stopColor="rgba(34, 211, 238, 0.08)" />
              </radialGradient>
              <linearGradient id="triangleGradientLight" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="rgba(59, 130, 246, 0.12)" />
                <stop offset="100%" stopColor="rgba(34, 211, 238, 0.12)" />
              </linearGradient>
            </defs>

            {selectedShape === "Rectangle" && (
              <g>
                {/* Border with crisp edges */}
                <rect
                  x="75" y="90" width="90" height="60"
                  fill={hasLength && hasWidth ? "url(#rectGradientLight)" : "rgba(230, 230, 230, 0.15)"}
                  stroke={hasLength && hasWidth ? "url(#strokeGradientLight)" : "rgba(180, 180, 180, 0.3)"}
                  strokeWidth="2"
                  className="transition-all duration-500"
                  style={{ filter: (hasLength && hasWidth) ? 'none' : 'blur(2px)' }}
                />
                {/* Dimension lines */}
                <line x1="75" y1="85" x2="165" y2="85" stroke={hasLength ? "#3b82f6" : "rgba(180, 180, 180, 0.3)"} strokeWidth="1" className="transition-all duration-500" />
                <line x1="170" y1="90" x2="170" y2="150" stroke={hasWidth ? "#3b82f6" : "rgba(180, 180, 180, 0.3)"} strokeWidth="1" className="transition-all duration-500" />
                {/* Labels */}
                <text x="120" y="80" textAnchor="middle" className={`text-[11px] font-semibold transition-all duration-300 ${hasLength ? 'fill-blue-600' : 'fill-gray-400'}`}>
                  L = {shapeParams.length || "0"}m
                </text>
                <text x="180" y="120" textAnchor="start" className={`text-[11px] font-semibold transition-all duration-300 ${hasWidth ? 'fill-blue-600' : 'fill-gray-400'}`}>
                  W = {shapeParams.width || "0"}m
                </text>
              </g>
            )}

            {selectedShape === "Square" && (
              <g>
                <rect
                  x="90" y="90" width="60" height="60"
                  fill={hasSide ? "url(#rectGradientLight)" : "rgba(230, 230, 230, 0.15)"}
                  stroke={hasSide ? "url(#strokeGradientLight)" : "rgba(180, 180, 180, 0.3)"}
                  strokeWidth="2"
                  className="transition-all duration-500"
                  style={{ filter: hasSide ? 'none' : 'blur(2px)' }}
                />
                <line x1="90" y1="85" x2="150" y2="85" stroke={hasSide ? "#3b82f6" : "rgba(180, 180, 180, 0.3)"} strokeWidth="1" className="transition-all duration-500" />
                <text x="120" y="80" textAnchor="middle" className={`text-[11px] font-semibold transition-all duration-300 ${hasSide ? 'fill-blue-600' : 'fill-gray-400'}`}>
                  S = {shapeParams.side || "0"}m
                </text>
              </g>
            )}

            {selectedShape === "Circle" && (
              <g>
                <circle
                  cx="120" cy="120" r="36"
                  fill={hasRadius ? "url(#circleGradientLight)" : "rgba(230, 230, 230, 0.15)"}
                  stroke={hasRadius ? "url(#strokeGradientLight)" : "rgba(180, 180, 180, 0.3)"}
                  strokeWidth="2"
                  className="transition-all duration-500"
                  style={{ filter: hasRadius ? 'none' : 'blur(2px)' }}
                />
                <line x1="120" y1="120" x2="156" y2="120" stroke={hasRadius ? "#3b82f6" : "rgba(180, 180, 180, 0.3)"} strokeWidth="1.5" strokeDasharray="3,3" className="transition-all duration-500" />
                <text x="138" y="112" textAnchor="middle" className={`text-[11px] font-semibold transition-all duration-300 ${hasRadius ? 'fill-blue-600' : 'fill-gray-400'}`}>
                  R = {shapeParams.radius || "0"}m
                </text>
              </g>
            )}

            {selectedShape === "Semi-Circle" && (
              <g>
                <path
                  d="M 84,120 A 36,36 0 0,1 156,120 Z"
                  fill={hasRadius ? "url(#circleGradientLight)" : "rgba(230, 230, 230, 0.15)"}
                  stroke={hasRadius ? "url(#strokeGradientLight)" : "rgba(180, 180, 180, 0.3)"}
                  strokeWidth="2"
                  className="transition-all duration-500"
                  style={{ filter: hasRadius ? 'none' : 'blur(2px)' }}
                />
                <line x1="120" y1="120" x2="156" y2="120" stroke={hasRadius ? "#3b82f6" : "rgba(180, 180, 180, 0.3)"} strokeWidth="1.5" strokeDasharray="3,3" className="transition-all duration-500" />
                <text x="138" y="112" textAnchor="middle" className={`text-[11px] font-semibold transition-all duration-300 ${hasRadius ? 'fill-blue-600' : 'fill-gray-400'}`}>
                  R = {shapeParams.radius || "0"}m
                </text>
              </g>
            )}

            {selectedShape === "Quarter-Circle" && (
              <g>
                <path
                  d="M 120,120 L 120,84 A 36,36 0 0,1 156,120 Z"
                  fill={hasRadius ? "url(#circleGradientLight)" : "rgba(230, 230, 230, 0.15)"}
                  stroke={hasRadius ? "url(#strokeGradientLight)" : "rgba(180, 180, 180, 0.3)"}
                  strokeWidth="2"
                  className="transition-all duration-500"
                  style={{ filter: hasRadius ? 'none' : 'blur(2px)' }}
                />
                <line x1="120" y1="120" x2="156" y2="120" stroke={hasRadius ? "#3b82f6" : "rgba(180, 180, 180, 0.3)"} strokeWidth="1.5" strokeDasharray="3,3" className="transition-all duration-500" />
                <text x="138" y="128" textAnchor="middle" className={`text-[11px] font-semibold transition-all duration-300 ${hasRadius ? 'fill-blue-600' : 'fill-gray-400'}`}>
                  R = {shapeParams.radius || "0"}m
                </text>
              </g>
            )}

            {selectedShape === "Triangle" && (
              <g>
                <polygon
                  points="120,84 156,156 84,156"
                  fill={hasBase && hasHeight ? "url(#triangleGradientLight)" : "rgba(230, 230, 230, 0.15)"}
                  stroke={hasBase && hasHeight ? "url(#strokeGradientLight)" : "rgba(180, 180, 180, 0.3)"}
                  strokeWidth="2"
                  className="transition-all duration-500"
                  style={{ filter: (hasBase && hasHeight) ? 'none' : 'blur(2px)' }}
                />
                <line x1="84" y1="161" x2="156" y2="161" stroke={hasBase ? "#3b82f6" : "rgba(180, 180, 180, 0.3)"} strokeWidth="1" className="transition-all duration-500" />
                <line x1="120" y1="84" x2="120" y2="156" stroke={hasHeight ? "#3b82f6" : "rgba(180, 180, 180, 0.3)"} strokeWidth="1" strokeDasharray="3,3" opacity="0.6" className="transition-all duration-500" />
                <text x="120" y="172" textAnchor="middle" className={`text-[11px] font-semibold transition-all duration-300 ${hasBase ? 'fill-blue-600' : 'fill-gray-400'}`}>
                  B = {shapeParams.base || "0"}m
                </text>
                <text x="108" y="120" textAnchor="end" className={`text-[11px] font-semibold transition-all duration-300 ${hasHeight ? 'fill-blue-600' : 'fill-gray-400'}`}>
                  H = {shapeParams.height || "0"}m
                </text>
              </g>
            )}

            {selectedShape === "Trapezium" && (
              <g>
                <polygon
                  points="102,96 138,96 156,144 84,144"
                  fill={hasSide1 && hasSide2 && hasHeight ? "url(#triangleGradientLight)" : "rgba(230, 230, 230, 0.15)"}
                  stroke={hasSide1 && hasSide2 && hasHeight ? "url(#strokeGradientLight)" : "rgba(180, 180, 180, 0.3)"}
                  strokeWidth="2"
                  className="transition-all duration-500"
                  style={{ filter: (hasSide1 && hasSide2 && hasHeight) ? 'none' : 'blur(2px)' }}
                />
                <line x1="102" y1="91" x2="138" y2="91" stroke={hasSide1 ? "#3b82f6" : "rgba(180, 180, 180, 0.3)"} strokeWidth="1" className="transition-all duration-500" />
                <line x1="84" y1="149" x2="156" y2="149" stroke={hasSide2 ? "#3b82f6" : "rgba(180, 180, 180, 0.3)"} strokeWidth="1" className="transition-all duration-500" />
                <text x="120" y="86" textAnchor="middle" className={`text-[11px] font-semibold transition-all duration-300 ${hasSide1 ? 'fill-blue-600' : 'fill-gray-400'}`}>
                  S1 = {shapeParams.side1 || "0"}m
                </text>
                <text x="120" y="160" textAnchor="middle" className={`text-[11px] font-semibold transition-all duration-300 ${hasSide2 ? 'fill-blue-600' : 'fill-gray-400'}`}>
                  S2 = {shapeParams.side2 || "0"}m
                </text>
                <text x="74" y="120" textAnchor="end" className={`text-[11px] font-semibold transition-all duration-300 ${hasHeight ? 'fill-blue-600' : 'fill-gray-400'}`}>
                  H = {shapeParams.height || "0"}m
                </text>
              </g>
            )}
          </svg>
        </div>
      </div>
    );
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        className="max-w-[63vw] w-[63vw] md:max-w-[840px] md:w-[840px] p-0 bg-white border-gray-200 shadow-2xl overflow-hidden"
        onPointerDownOutside={(e) => e.preventDefault()}
        onInteractOutside={(e) => e.preventDefault()}
      >
        <div ref={modalRef} className="flex flex-col h-full">
          {/* Compact Header */}
          <div className="bg-gradient-to-r from-gray-50 via-blue-50/30 to-gray-50 border-b border-gray-200 px-4 py-2.5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center shadow-sm shadow-blue-200/50">
                  <Maximize2 className="w-4 h-4 text-white" />
                </div>
                <div>
                  <DialogTitle className="text-base font-bold text-gray-800 tracking-tight">
                    Room Area Calculation
                  </DialogTitle>
                  <DialogDescription className="text-[10px] text-gray-500">
                    Select shape, enter dimensions & calculate area
                  </DialogDescription>
                </div>
              </div>
              <button
                onClick={onClose}
                className="w-7 h-7 rounded-md bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-all group"
              >
                <X className="w-3.5 h-3.5 text-gray-500 group-hover:text-gray-700 transition-colors" />
              </button>
            </div>
          </div>

          {/* Compact Split Pane Content */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6 p-4 md:p-6 bg-gradient-to-br from-gray-50 via-white to-blue-50/30">
            {/* Left Pane - Controls */}
            <div className="space-y-4">
              {/* Shape Grid Selector */}
              <div>
                <label className="block text-[10px] font-bold text-gray-700 uppercase tracking-wider mb-2">
                  Select Shape
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {/* Rectangle */}
                  <button
                    type="button"
                    onClick={() => handleShapeChange("Rectangle")}
                    className={`flex flex-col items-center justify-center p-3 rounded-xl border-2 transition-all duration-200 hover:scale-105 ${
                      selectedShape === "Rectangle"
                        ? "border-blue-500 bg-blue-50 shadow-md"
                        : "border-gray-200 bg-white hover:border-blue-300 hover:bg-blue-50/30"
                    }`}
                  >
                    <svg className={`w-6 h-6 mb-1 ${selectedShape === "Rectangle" ? "text-blue-600" : "text-gray-600"}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="4" y="6" width="16" height="12" rx="1" />
                    </svg>
                    <span className={`text-[9px] font-semibold ${selectedShape === "Rectangle" ? "text-blue-700" : "text-gray-600"}`}>Rectangle</span>
                  </button>

                  {/* Square */}
                  <button
                    type="button"
                    onClick={() => handleShapeChange("Square")}
                    className={`flex flex-col items-center justify-center p-3 rounded-xl border-2 transition-all duration-200 hover:scale-105 ${
                      selectedShape === "Square"
                        ? "border-blue-500 bg-blue-50 shadow-md"
                        : "border-gray-200 bg-white hover:border-blue-300 hover:bg-blue-50/30"
                    }`}
                  >
                    <svg className={`w-6 h-6 mb-1 ${selectedShape === "Square" ? "text-blue-600" : "text-gray-600"}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="5" y="5" width="14" height="14" rx="1" />
                    </svg>
                    <span className={`text-[9px] font-semibold ${selectedShape === "Square" ? "text-blue-700" : "text-gray-600"}`}>Square</span>
                  </button>

                  {/* Triangle */}
                  <button
                    type="button"
                    onClick={() => handleShapeChange("Triangle")}
                    className={`flex flex-col items-center justify-center p-3 rounded-xl border-2 transition-all duration-200 hover:scale-105 ${
                      selectedShape === "Triangle"
                        ? "border-blue-500 bg-blue-50 shadow-md"
                        : "border-gray-200 bg-white hover:border-blue-300 hover:bg-blue-50/30"
                    }`}
                  >
                    <svg className={`w-6 h-6 mb-1 ${selectedShape === "Triangle" ? "text-blue-600" : "text-gray-600"}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M5 19 L5 5 L19 19 Z" />
                    </svg>
                    <span className={`text-[9px] font-semibold ${selectedShape === "Triangle" ? "text-blue-700" : "text-gray-600"}`}>Triangle</span>
                  </button>

                  {/* Trapezium */}
                  <button
                    type="button"
                    onClick={() => handleShapeChange("Trapezium")}
                    className={`flex flex-col items-center justify-center p-3 rounded-xl border-2 transition-all duration-200 hover:scale-105 ${
                      selectedShape === "Trapezium"
                        ? "border-blue-500 bg-blue-50 shadow-md"
                        : "border-gray-200 bg-white hover:border-blue-300 hover:bg-blue-50/30"
                    }`}
                  >
                    <svg className={`w-6 h-6 mb-1 ${selectedShape === "Trapezium" ? "text-blue-600" : "text-gray-600"}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M7 18 L3 6 L21 6 L17 18 Z" />
                    </svg>
                    <span className={`text-[9px] font-semibold ${selectedShape === "Trapezium" ? "text-blue-700" : "text-gray-600"}`}>Trapezium</span>
                  </button>

                  {/* Semi-Circle */}
                  <button
                    type="button"
                    onClick={() => handleShapeChange("Semi-Circle")}
                    className={`flex flex-col items-center justify-center p-3 rounded-xl border-2 transition-all duration-200 hover:scale-105 ${
                      selectedShape === "Semi-Circle"
                        ? "border-blue-500 bg-blue-50 shadow-md"
                        : "border-gray-200 bg-white hover:border-blue-300 hover:bg-blue-50/30"
                    }`}
                  >
                    <svg className={`w-6 h-6 mb-1 ${selectedShape === "Semi-Circle" ? "text-blue-600" : "text-gray-600"}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M4 16 A8 8 0 0 1 20 16 L4 16" />
                    </svg>
                    <span className={`text-[9px] font-semibold ${selectedShape === "Semi-Circle" ? "text-blue-700" : "text-gray-600"}`}>Semi-Circle</span>
                  </button>

                  {/* Quarter-Circle */}
                  <button
                    type="button"
                    onClick={() => handleShapeChange("Quarter-Circle")}
                    className={`flex flex-col items-center justify-center p-3 rounded-xl border-2 transition-all duration-200 hover:scale-105 ${
                      selectedShape === "Quarter-Circle"
                        ? "border-blue-500 bg-blue-50 shadow-md"
                        : "border-gray-200 bg-white hover:border-blue-300 hover:bg-blue-50/30"
                    }`}
                  >
                    <svg className={`w-6 h-6 mb-1 ${selectedShape === "Quarter-Circle" ? "text-blue-600" : "text-gray-600"}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M4 20 L4 4 A16 16 0 0 1 20 20 L4 20" />
                    </svg>
                    <span className={`text-[9px] font-semibold ${selectedShape === "Quarter-Circle" ? "text-blue-700" : "text-gray-600"}`}>Quarter</span>
                  </button>

                  {/* Circle */}
                  <button
                    type="button"
                    onClick={() => handleShapeChange("Circle")}
                    className={`flex flex-col items-center justify-center p-3 rounded-xl border-2 transition-all duration-200 hover:scale-105 ${
                      selectedShape === "Circle"
                        ? "border-blue-500 bg-blue-50 shadow-md"
                        : "border-gray-200 bg-white hover:border-blue-300 hover:bg-blue-50/30"
                    }`}
                  >
                    <svg className={`w-6 h-6 mb-1 ${selectedShape === "Circle" ? "text-blue-600" : "text-gray-600"}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="8" />
                    </svg>
                    <span className={`text-[9px] font-semibold ${selectedShape === "Circle" ? "text-blue-700" : "text-gray-600"}`}>Circle</span>
                  </button>
                </div>
              </div>

              {/* Compact Parameter Inputs */}
              <div className="bg-white rounded-xl p-4 border border-gray-200 shadow-sm">
                <div className="text-[10px] font-bold text-gray-700 uppercase tracking-wider mb-3">
                  Dimensions
                </div>
                {renderShapeInputs()}
              </div>

              {/* Compact Info Box */}
              <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl p-3 border border-blue-200/50 shadow-sm">
                <div className="flex gap-2.5">
                  <div className="w-7 h-7 rounded-lg bg-blue-500/10 flex items-center justify-center flex-shrink-0">
                    <svg className="w-4 h-4 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div className="text-[10px] text-gray-700 leading-relaxed">
                    <span className="font-bold text-blue-700">Tip:</span> Enter dimensions in meters. Area auto-calculates in sq.m & sq.ft.
                  </div>
                </div>
              </div>
            </div>

            {/* Right Pane - Visualization */}
            <div className="space-y-4">
              {renderShapeVisualization()}
            </div>
          </div>

          {/* Compact Footer */}
          <div className="bg-gray-50/50 border-t border-gray-200 px-4 py-2.5 flex justify-end gap-2">
            <Button
              onClick={onClose}
              variant="outline"
              className="border-gray-300 bg-white hover:bg-gray-50 text-gray-700 hover:text-gray-900 px-4 py-1.5 rounded-md transition-all text-xs h-8"
            >
              CLOSE
            </Button>
            <Button
              onClick={handleSave}
              disabled={shapeParams.area <= 0}
              className={`px-6 py-1.5 rounded-md font-semibold transition-all text-xs h-8 ${
                shapeParams.area > 0
                  ? "bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white shadow-sm shadow-blue-200/50 hover:shadow-blue-300/60"
                  : "bg-gray-200 text-gray-400 cursor-not-allowed"
              }`}
            >
              {initialParams ? "UPDATE" : "ADD ROOM"}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default RoomDetailsModal;