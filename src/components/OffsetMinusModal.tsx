import React from "react";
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
import { Layers, Trash2, Plus, Minus } from "lucide-react";

interface OffsetData {
  length: string;
  width: string;
  area: number;
  shapeType?: string;
  radius?: string;
  base?: string;
  height?: string;
  side?: string;
  operation?: "add" | "subtract";
}

interface OffsetMinusModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (offsets: OffsetData[]) => void;
  roomBaseArea: number;
  initialOffsets?: OffsetData[];
}

export const OffsetMinusModal: React.FC<OffsetMinusModalProps> = ({
  isOpen,
  onClose,
  onSave,
  roomBaseArea,
  initialOffsets = [],
}) => {
  const [offsetData, setOffsetData] = React.useState<OffsetData>({
    length: "",
    width: "",
    area: 0,
  });
  const [offsetList, setOffsetList] = React.useState<OffsetData[]>(initialOffsets);
  const [selectedShape, setSelectedShape] = React.useState<string>("Rectangle");
  const [offsetValidationError, setOffsetValidationError] = React.useState<string>("");
  const [shouldShake, setShouldShake] = React.useState(false);

  React.useEffect(() => {
    if (isOpen) {
      setOffsetList(initialOffsets);
    }
  }, [isOpen, initialOffsets]);

  // Calculate adjusted room total area based on all operations
  const calculateAdjustedRoomTotal = (): number => {
    const adjustment = offsetList.reduce((sum, offset) => {
      if (offset.operation === "add") {
        return sum + offset.area;
      } else if (offset.operation === "subtract") {
        return sum - offset.area;
      }
      return sum;
    }, 0);
    return roomBaseArea + adjustment;
  };

  // Get the delta from the last operation
  const getLastOperationDelta = (): {
    value: number;
    operation: "add" | "subtract";
  } | null => {
    if (offsetList.length === 0) return null;
    const lastOffset = offsetList[offsetList.length - 1];
    return {
      value: lastOffset.area,
      operation: lastOffset.operation || "subtract",
    };
  };

  const handleOffsetInputChange = (field: keyof OffsetData, value: string) => {
    setOffsetData((prev) => {
      const updated = { ...prev, [field]: value };

      // Calculate area based on selected shape
      let calculatedArea = 0;

      if (selectedShape === "Rectangle") {
        const length = parseFloat(updated.length as string) || 0;
        const width = parseFloat(updated.width as string) || 0;
        calculatedArea = length * width;
      } else if (selectedShape === "Square") {
        const side = parseFloat(updated.side as string) || 0;
        calculatedArea = side * side;
      } else if (selectedShape === "Triangle") {
        const base = parseFloat(updated.base as string) || 0;
        const height = parseFloat(updated.height as string) || 0;
        calculatedArea = (base * height) / 2;
      } else if (selectedShape === "Semi-Circle") {
        const radius = parseFloat(updated.radius as string) || 0;
        calculatedArea = (Math.PI * radius * radius) / 2;
      } else if (selectedShape === "Quarter-Circle") {
        const radius = parseFloat(updated.radius as string) || 0;
        calculatedArea = (Math.PI * radius * radius) / 4;
      }

      updated.area = calculatedArea;
      setOffsetValidationError("");

      return updated;
    });
  };

  const handleShapeChange = (shape: string) => {
    setSelectedShape(shape);
    setOffsetData({
      length: "",
      width: "",
      radius: "",
      base: "",
      height: "",
      side: "",
      area: 0,
      shapeType: shape,
    });
    setOffsetValidationError("");
  };

  const getDimensionsString = (offset: OffsetData): string => {
    if (offset.shapeType === "Rectangle") {
      return `${offset.length}×${offset.width}m`;
    } else if (offset.shapeType === "Square") {
      return `${offset.side}×${offset.side}m`;
    } else if (offset.shapeType === "Triangle") {
      return `b=${offset.base},h=${offset.height}m`;
    } else if (
      offset.shapeType === "Semi-Circle" ||
      offset.shapeType === "Quarter-Circle"
    ) {
      return `r=${offset.radius}m`;
    }
    return `${offset.length}×${offset.width}m`;
  };

  const isOffsetDataValid = (): boolean => {
    if (selectedShape === "Rectangle") {
      return !!(offsetData.length && offsetData.width && offsetData.area > 0);
    } else if (selectedShape === "Square") {
      return !!(offsetData.side && offsetData.area > 0);
    } else if (selectedShape === "Triangle") {
      return !!(offsetData.base && offsetData.height && offsetData.area > 0);
    } else if (
      selectedShape === "Semi-Circle" ||
      selectedShape === "Quarter-Circle"
    ) {
      return !!(offsetData.radius && offsetData.area > 0);
    }
    return false;
  };

  const handleAddOperation = () => {
    if (!isOffsetDataValid()) return;

    setOffsetList((prev) => [
      ...prev,
      { ...offsetData, shapeType: selectedShape, operation: "add" },
    ]);

    setOffsetData({
      length: "",
      width: "",
      radius: "",
      base: "",
      height: "",
      side: "",
      area: 0,
      shapeType: selectedShape,
    });
    setOffsetValidationError("");
  };

  const handleSubtractOperation = () => {
    if (!isOffsetDataValid()) return;

    const currentAdjustedTotal = calculateAdjustedRoomTotal();
    const newAdjustedTotal = currentAdjustedTotal - offsetData.area;

    if (newAdjustedTotal < 0) {
      setOffsetValidationError(
        `Cannot subtract ${offsetData.area.toFixed(2)} sq.m. Adjusted area would become negative.`
      );
      setShouldShake(true);
      setTimeout(() => setShouldShake(false), 500);
      return;
    }

    setOffsetList((prev) => [
      ...prev,
      { ...offsetData, shapeType: selectedShape, operation: "subtract" },
    ]);

    setOffsetData({
      length: "",
      width: "",
      radius: "",
      base: "",
      height: "",
      side: "",
      area: 0,
      shapeType: selectedShape,
    });
    setOffsetValidationError("");
  };

  const handleDeleteOffset = (index: number) => {
    setOffsetList((prev) => prev.filter((_, idx) => idx !== index));
    setOffsetValidationError("");
  };

  const handleSave = () => {
    onSave(offsetList);
    onClose();
  };

  const handleCancel = () => {
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        className={`max-w-[95%] w-[95%] md:max-w-[650px] md:w-[650px] p-0 flex flex-col shadow-2xl transition-transform ${
          shouldShake ? "animate-shake" : ""
        }`}
      >
        <DialogTitle className="sr-only">Offset Minus Details</DialogTitle>
        <DialogDescription className="sr-only">
          Add or subtract area from room total
        </DialogDescription>
        <div className="bg-white flex flex-col">
          {/* Header */}
          <DialogHeader className="bg-[#0078D4] text-white p-3 flex flex-row items-center justify-center gap-2 flex-shrink-0 shadow-md rounded-t-lg">
            <Layers className="w-5 h-5" />
            <h2 className="text-white text-center">Offset Minus Details</h2>
          </DialogHeader>

          {/* Content */}
          <div className="p-3">
            {/* Room Total Area Display with +/- Buttons */}
            <div className="mb-3 p-2 bg-blue-50 border border-blue-200 rounded-lg">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 flex-1">
                  <span className="text-xs font-medium text-blue-700">
                    Room Total Area:
                  </span>
                  <span className="text-lg font-semibold text-blue-900">
                    {calculateAdjustedRoomTotal().toFixed(2)}
                  </span>
                  <span className="text-xs text-blue-700">sq.m</span>
                  {offsetList.length > 0 && getLastOperationDelta() && (
                    <span
                      className={`text-xs font-medium ${
                        getLastOperationDelta()!.operation === "add"
                          ? "text-green-600"
                          : "text-orange-600"
                      }`}
                    >
                      (
                      {getLastOperationDelta()!.operation === "add" ? "+" : "-"}
                      {getLastOperationDelta()!.value.toFixed(2)})
                    </span>
                  )}
                </div>
                <div className="flex gap-1">
                  <button
                    onClick={handleAddOperation}
                    disabled={!isOffsetDataValid()}
                    className="bg-green-500 hover:bg-green-600 text-white p-1.5 rounded disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                    title="Add area to room total"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                  <button
                    onClick={handleSubtractOperation}
                    disabled={!isOffsetDataValid()}
                    className="bg-orange-500 hover:bg-orange-600 text-white p-1.5 rounded disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                    title="Subtract area from room total"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <div className="text-xs text-blue-600 mt-1">
                Base: {roomBaseArea.toFixed(2)} sq.m
              </div>
            </div>

            <div className="flex gap-3">
              {/* Left side - Input fields */}
              <div className="flex-1 space-y-2">
                {/* Shape Selector Dropdown */}
                <div>
                  <label className="block text-xs font-medium mb-1 text-gray-700">
                    Select Shape
                  </label>
                  <Select value={selectedShape} onValueChange={handleShapeChange}>
                    <SelectTrigger className="w-full border-gray-300 h-[36px] text-xs focus:ring-2 focus:ring-[#0078D4]">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Rectangle">Rectangle</SelectItem>
                      <SelectItem value="Square">Square</SelectItem>
                      <SelectItem value="Triangle">Triangle (Right-angled)</SelectItem>
                      <SelectItem value="Semi-Circle">Semi-Circle</SelectItem>
                      <SelectItem value="Quarter-Circle">Quarter-Circle</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Dynamic Input Fields Based on Shape */}
                {selectedShape === "Rectangle" && (
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-xs font-medium mb-1 text-gray-700">
                        Length (m)
                      </label>
                      <input
                        type="text"
                        value={offsetData.length}
                        onChange={(e) =>
                          handleOffsetInputChange("length", e.target.value)
                        }
                        className="w-full px-2 py-1.5 border border-gray-300 rounded text-xs focus:outline-none focus:ring-2 focus:ring-[#0078D4] focus:border-transparent"
                        placeholder="Length"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium mb-1 text-gray-700">
                        Width (m)
                      </label>
                      <input
                        type="text"
                        value={offsetData.width}
                        onChange={(e) =>
                          handleOffsetInputChange("width", e.target.value)
                        }
                        className="w-full px-2 py-1.5 border border-gray-300 rounded text-xs focus:outline-none focus:ring-2 focus:ring-[#0078D4] focus:border-transparent"
                        placeholder="Width"
                      />
                    </div>
                  </div>
                )}

                {selectedShape === "Square" && (
                  <div>
                    <label className="block text-xs font-medium mb-1 text-gray-700">
                      Side (m)
                    </label>
                    <input
                      type="text"
                      value={offsetData.side}
                      onChange={(e) =>
                        handleOffsetInputChange("side", e.target.value)
                      }
                      className="w-full px-2 py-1.5 border border-gray-300 rounded text-xs focus:outline-none focus:ring-2 focus:ring-[#0078D4] focus:border-transparent"
                      placeholder="Side length"
                    />
                  </div>
                )}

                {selectedShape === "Triangle" && (
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-xs font-medium mb-1 text-gray-700">
                        Base (m)
                      </label>
                      <input
                        type="text"
                        value={offsetData.base}
                        onChange={(e) =>
                          handleOffsetInputChange("base", e.target.value)
                        }
                        className="w-full px-2 py-1.5 border border-gray-300 rounded text-xs focus:outline-none focus:ring-2 focus:ring-[#0078D4] focus:border-transparent"
                        placeholder="Base"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium mb-1 text-gray-700">
                        Height (m)
                      </label>
                      <input
                        type="text"
                        value={offsetData.height}
                        onChange={(e) =>
                          handleOffsetInputChange("height", e.target.value)
                        }
                        className="w-full px-2 py-1.5 border border-gray-300 rounded text-xs focus:outline-none focus:ring-2 focus:ring-[#0078D4] focus:border-transparent"
                        placeholder="Height"
                      />
                    </div>
                  </div>
                )}

                {selectedShape === "Semi-Circle" && (
                  <div>
                    <label className="block text-xs font-medium mb-1 text-gray-700">
                      Radius (m)
                    </label>
                    <input
                      type="text"
                      value={offsetData.radius}
                      onChange={(e) =>
                        handleOffsetInputChange("radius", e.target.value)
                      }
                      className="w-full px-2 py-1.5 border border-gray-300 rounded text-xs focus:outline-none focus:ring-2 focus:ring-[#0078D4] focus:border-transparent"
                      placeholder="Radius"
                    />
                    <p className="mt-0.5 text-[10px] text-gray-500">
                      For curved edges
                    </p>
                  </div>
                )}

                {selectedShape === "Quarter-Circle" && (
                  <div>
                    <label className="block text-xs font-medium mb-1 text-gray-700">
                      Radius (m)
                    </label>
                    <input
                      type="text"
                      value={offsetData.radius}
                      onChange={(e) =>
                        handleOffsetInputChange("radius", e.target.value)
                      }
                      className="w-full px-2 py-1.5 border border-gray-300 rounded text-xs focus:outline-none focus:ring-2 focus:ring-[#0078D4] focus:border-transparent"
                      placeholder="Radius"
                    />
                    <p className="mt-0.5 text-[10px] text-gray-500">
                      For corner curves
                    </p>
                  </div>
                )}

                {/* Calculated Area Display */}
                <div>
                  <label className="block text-xs font-medium mb-1 text-gray-700">
                    Calculated Area
                  </label>
                  <input
                    type="text"
                    value={offsetData.area.toFixed(2) + " sq.m"}
                    disabled
                    className={`w-full px-2 py-1.5 border rounded text-xs bg-gray-100 ${
                      offsetValidationError
                        ? "border-[#FF4D4F] border-2 ring-2 ring-red-200"
                        : "border-gray-300"
                    }`}
                  />
                  {offsetValidationError && (
                    <p className="mt-1 text-[10px] text-[#D32F2F] font-medium animate-in fade-in slide-in-from-top-1">
                      {offsetValidationError}
                    </p>
                  )}
                </div>

                {/* Added Offsets List */}
                {offsetList.length > 0 && (
                  <div className="mt-2 border border-gray-300 rounded-lg overflow-hidden shadow-sm">
                    <div className="bg-[#0097A7] text-white text-center py-1.5 text-xs font-medium">
                      Operation History
                    </div>
                    <div className="bg-white">
                      <div className="grid grid-cols-[40px_70px_1fr_70px_70px_40px] gap-0 bg-gray-50 text-center py-1.5 text-[10px] font-medium text-gray-700 border-b border-gray-300">
                        <div>No</div>
                        <div>Status</div>
                        <div>Shape</div>
                        <div>Dim.</div>
                        <div>Area</div>
                        <div>Del</div>
                      </div>
                      <div className="max-h-[160px] overflow-y-auto">
                        {offsetList.map((offset, idx) => (
                          <div
                            key={idx}
                            className="grid grid-cols-[40px_70px_1fr_70px_70px_40px] gap-0 text-center py-1.5 border-b border-gray-200 text-[10px] hover:bg-gray-50 items-center"
                          >
                            <div className="text-gray-600">{idx + 1}</div>
                            <div>
                              <span
                                className={`inline-block px-1.5 py-0.5 rounded text-[9px] font-medium ${
                                  offset.operation === "add"
                                    ? "bg-green-100 text-green-700"
                                    : "bg-orange-100 text-orange-700"
                                }`}
                              >
                                {offset.operation === "add"
                                  ? "+ Added"
                                  : "− Subtracted"}
                              </span>
                            </div>
                            <div className="text-gray-700 text-left px-1">
                              {offset.shapeType || "Rectangle"}
                            </div>
                            <div className="text-gray-600 text-[9px]">
                              {getDimensionsString(offset)}
                            </div>
                            <div className="text-gray-800 font-medium">
                              {offset.area.toFixed(2)}
                            </div>
                            <div className="flex justify-center">
                              <button
                                onClick={() => handleDeleteOffset(idx)}
                                className="text-red-600 hover:text-red-800 hover:bg-red-50 p-0.5 rounded transition-colors"
                                title="Remove"
                              >
                                <Trash2 className="w-3 h-3" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                      <div className="bg-gradient-to-r from-blue-50 to-blue-100 border-t-2 border-blue-200 py-1.5 px-2">
                        <div className="text-[10px] text-blue-800">
                          <span className="font-medium">Net Adjustment:</span>{" "}
                          {offsetList
                            .reduce(
                              (sum, o) =>
                                sum + (o.operation === "add" ? o.area : -o.area),
                              0
                            )
                            .toFixed(2)}{" "}
                          sq.m
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Footer - Action buttons */}
          <div className="flex gap-2 justify-center items-center py-3 px-3 bg-gray-50 border-t">
            <Button
              onClick={handleSave}
              className="bg-[#3b82f6] hover:bg-blue-600 text-white px-8 py-2 text-xs rounded-lg shadow-sm min-w-[100px]"
            >
              OK
            </Button>
            <Button
              onClick={handleCancel}
              variant="outline"
              className="border-[#6b7280] text-gray-700 hover:bg-gray-100 px-8 py-2 text-xs rounded-lg min-w-[100px]"
            >
              Close
            </Button>
          </div>
        </div>

        <style
          dangerouslySetInnerHTML={{
            __html: `
          @keyframes shake {
            0%, 100% { transform: translateX(0); }
            10%, 30%, 50%, 70%, 90% { transform: translateX(-8px); }
            20%, 40%, 60%, 80% { transform: translateX(8px); }
          }
          
          .animate-shake {
            animation: shake 0.5s ease-in-out;
          }
        `,
          }}
        />
      </DialogContent>
    </Dialog>
  );
};