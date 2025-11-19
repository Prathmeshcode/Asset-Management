import React from "react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Button } from "./ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "./ui/tooltip";

interface FormData {
  roomNo: string;
  remark: string;
  shape: string;
  roomCount: string;
  offsetMinus: string;
  outer: string;
}

interface ShapeParameters {
  length: string;
  width: string;
  radius: string;
  base: string;
  height: string;
  side: string;
  base1: string;
  base2: string;
}

interface DynamicFormRowProps {
  formData: FormData;
  shapeParameters: ShapeParameters;
  isEditMode: boolean;
  maxRooms?: number;
  roomsLength: number;
  calculatedArea: number;
  calculatedTotal: number;
  onInputChange: (field: string, value: string) => void;
  onOffsetChange: (value: string) => void;
  onShapeParamChange: (param: keyof ShapeParameters, value: string) => void;
  onSubmit: () => void;
}

export const DynamicFormRow: React.FC<DynamicFormRowProps> = ({
  formData,
  shapeParameters,
  isEditMode,
  maxRooms,
  roomsLength,
  calculatedArea,
  calculatedTotal,
  onInputChange,
  onOffsetChange,
  onShapeParamChange,
  onSubmit,
}) => {
  // Get parameter fields for selected shape
  const getParameterFields = (shape: string): Array<{name: string, label: string, key: keyof ShapeParameters}> => {
    switch (shape) {
      case "Rectangle":
        return [
          { name: "length", label: "Length", key: "length" },
          { name: "width", label: "Width", key: "width" }
        ];
      case "Square":
        return [
          { name: "side", label: "Side", key: "side" }
        ];
      case "Circle":
        return [
          { name: "radius", label: "Radius", key: "radius" }
        ];
      case "Triangle":
        return [
          { name: "base", label: "Base", key: "base" },
          { name: "height", label: "Height", key: "height" }
        ];
      case "Trapezoid":
        return [
          { name: "base1", label: "Base1", key: "base1" },
          { name: "base2", label: "Base2", key: "base2" },
          { name: "height", label: "Height", key: "height" }
        ];
      case "Polygon":
        return [
          { name: "side", label: "Side", key: "side" }
        ];
      default:
        return [];
    }
  };

  const paramFields = getParameterFields(formData.shape);
  const hasParams = paramFields.length > 0 && formData.shape !== "-Select-";
  
  // Calculate grid columns: base 9 + dynamic parameter columns
  const totalCols = 9 + (hasParams ? paramFields.length : 0);
  const gridColsClass = `grid-cols-${totalCols}`;
  
  return (
    <div className="mb-4 shadow-md rounded-lg border border-gray-200 animate-fade-slide-up">
      {/* Column Headers - Teal #0097A7 */}
      <div className="bg-[#0097A7] text-white rounded-t-lg overflow-x-auto">
        <div className="flex text-center py-1 text-sm min-w-max">
          <div className="border-r border-white/30 px-2 w-[90px] flex-shrink-0">RoomNo</div>
          <div className="border-r border-white/30 px-2 w-[110px] flex-shrink-0">Room Type</div>
          <div className="border-r border-white/30 px-2 w-[110px] flex-shrink-0">Shape</div>
          
          {/* Dynamic Parameter Headers */}
          {hasParams && paramFields.map((field, idx) => (
            <div key={field.name} className="border-r border-white/30 px-2 w-[90px] flex-shrink-0 bg-blue-600">
              {field.label}
            </div>
          ))}
          
          <div className="border-r border-white/30 px-2 w-[90px] flex-shrink-0">Area</div>
          <div className="border-r border-white/30 px-2 w-[100px] flex-shrink-0">RoomCount</div>
          <div className="border-r border-white/30 px-2 w-[90px] flex-shrink-0">Offset</div>
          <div className="border-r border-white/30 px-2 w-[90px] flex-shrink-0">Outer</div>
          <div className="border-r border-white/30 px-2 w-[90px] flex-shrink-0">Total</div>
          <div className="px-2 w-[110px] flex-shrink-0">Action</div>
        </div>
      </div>

      {/* Input Fields */}
      <div className="bg-gray-50 p-1 rounded-b-lg overflow-x-auto">
        <div className="flex gap-1 items-center min-w-max">
          {/* RoomNo */}
          <input
            type="text"
            value={formData.roomNo}
            onChange={(e) => onInputChange("roomNo", e.target.value)}
            disabled={!isEditMode}
            className="px-1 py-1 border border-gray-300 rounded text-center text-sm w-[90px] focus:outline-none focus:ring-2 focus:ring-[#0078D4] focus:border-transparent input-focus-glow transition-interactive disabled:opacity-50 disabled:cursor-not-allowed disabled:bg-gray-100"
            placeholder="Auto"
            title="Room number - editable when editing a room"
          />
          
          {/* Room Type */}
          <div className="w-[110px]">
            <Select
              value={formData.remark}
              onValueChange={(value) => onInputChange("remark", value)}
              disabled={!isEditMode}
            >
              <SelectTrigger className="border-gray-300 px-1 py-1 h-[42px] text-sm focus:ring-2 focus:ring-[#0078D4] disabled:opacity-50 disabled:cursor-not-allowed">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="-Select-">Select</SelectItem>
                <SelectItem value="Bedroom">Bedroom</SelectItem>
                <SelectItem value="Kitchen">Kitchen</SelectItem>
                <SelectItem value="Bathroom">Bathroom</SelectItem>
                <SelectItem value="Living Room">Living Room</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          {/* Shape */}
          <div className="w-[110px]">
            <Select
              value={formData.shape || "-Select-"}
              onValueChange={(value) => onInputChange("shape", value)}
              disabled={!isEditMode}
            >
              <SelectTrigger className="border-gray-300 px-1 py-1 h-[42px] text-sm focus:ring-2 focus:ring-[#0078D4] disabled:opacity-50 disabled:cursor-not-allowed">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="-Select-">Select</SelectItem>
                <SelectItem value="Rectangle">Rectangle</SelectItem>
                <SelectItem value="Square">Square</SelectItem>
                <SelectItem value="Circle">Circle</SelectItem>
                <SelectItem value="Triangle">Triangle</SelectItem>
                <SelectItem value="Trapezoid">Trapezoid</SelectItem>
                <SelectItem value="Polygon">Polygon</SelectItem>
                <SelectItem value="Custom">Custom</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          {/* Dynamic Parameter Inputs */}
          {hasParams && paramFields.map((field) => (
            <input
              key={field.name}
              type="text"
              value={shapeParameters[field.key]}
              onChange={(e) => onShapeParamChange(field.key, e.target.value)}
              disabled={!isEditMode}
              className="px-1 py-1 border border-blue-300 rounded text-center text-sm w-[90px] focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent input-focus-glow transition-interactive disabled:opacity-50 disabled:cursor-not-allowed disabled:bg-gray-100 bg-blue-50"
              placeholder={field.label}
              title={`Enter ${field.label}`}
            />
          ))}
          
          {/* Area */}
          <input
            type="text"
            value={calculatedArea.toFixed(2)}
            disabled
            className="px-1 py-1 border border-gray-300 rounded text-center bg-gray-200 text-sm text-gray-700 w-[90px]"
          />
          
          {/* RoomCount */}
          <input
            type="text"
            value={formData.roomCount}
            onChange={(e) => onInputChange("roomCount", e.target.value)}
            disabled={!isEditMode}
            className="px-1 py-1 border border-gray-300 rounded text-center text-sm w-[100px] focus:outline-none focus:ring-2 focus:ring-[#0078D4] focus:border-transparent input-focus-glow transition-interactive disabled:opacity-50 disabled:cursor-not-allowed disabled:bg-gray-100"
            placeholder="1"
          />
          
          {/* Offset */}
          <div className="w-[90px]">
            <Select
              value={formData.offsetMinus}
              onValueChange={onOffsetChange}
              disabled={!isEditMode}
            >
              <SelectTrigger className="border-gray-300 h-[42px] px-1 py-1 text-sm focus:ring-2 focus:ring-[#0078D4] disabled:opacity-50 disabled:cursor-not-allowed">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="No">No</SelectItem>
                <SelectItem value="Yes">Yes</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          {/* Outer */}
          <div className="w-[90px]">
            <Select
              value={formData.outer}
              onValueChange={(value) => onInputChange("outer", value)}
              disabled={!isEditMode}
            >
              <SelectTrigger className="border-gray-300 h-[42px] px-1 py-1 text-sm focus:ring-2 focus:ring-[#0078D4] disabled:opacity-50 disabled:cursor-not-allowed">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="No">No</SelectItem>
                <SelectItem value="Yes">Yes</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          {/* Total */}
          <input
            type="text"
            value={calculatedTotal.toFixed(2)}
            disabled
            className="px-1 py-1 border border-gray-300 rounded text-center bg-gray-200 text-sm text-gray-700 w-[90px]"
          />
          
          {/* Action Button */}
          <div className="w-[110px]">
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  onClick={onSubmit}
                  disabled={
                    (!isEditMode &&
                    maxRooms &&
                    roomsLength >= maxRooms) || !isEditMode
                  }
                  className={`flex flex-wrap flex-col items-center justify-center text-white px-[2px] text-xs rounded-[50px] shadow-sm h-[42px] w-full transition-interactive ${
                    (!isEditMode &&
                    maxRooms &&
                    roomsLength >= maxRooms) || !isEditMode
                      ? "bg-gray-400 cursor-not-allowed"
                      : "bg-[#28A745] hover:bg-[#218838] hover-lift active-press"
                  }`}
                >
                  {isEditMode ? "UPDATE" : "ADD ROOM"}
                </Button>
              </TooltipTrigger>
              {!isEditMode ? (
                <TooltipContent>
                  <p>
                    {maxRooms && roomsLength >= maxRooms
                      ? `Maximum ${maxRooms} rooms allowed`
                      : "Select a room from table to edit"}
                  </p>
                </TooltipContent>
              ) : null}
            </Tooltip>
          </div>
        </div>
      </div>
    </div>
  );
};
