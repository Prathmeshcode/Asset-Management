import React, { useState, useEffect, useRef } from "react";
import { Label } from "./ui/label";
import { Switch } from "./ui/switch";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "./ui/dialog";
import { Button } from "./ui/button";
import {
  Award,
  Leaf,
  Zap,
  Droplet,
  Trash2,
  User,
  Shield,
  Flame,
  TreePine,
  Upload,
  Eye,
  X,
} from "lucide-react";

type DiscountType =
  | "solarPanel"
  | "rainwater"
  | "waste"
  | "evCharging"
  | "womanOwner"
  | "exServiceman"
  | "solarWater"
  | "solarElectric"
  | "wasteDisposal"
  | "fireFighting"
  | "greenProperty";

type DiscountData = {
  solarPanel: boolean;
  rainwaterHarvesting: boolean;
  wasteSegregation: boolean;
  chargingStation: boolean;
  solarWater: boolean;
  solarElectric: boolean;
  wasteDisposal: boolean;
  fireFightingSystem: boolean;
  greenProperty: boolean;
  womanOwner: boolean;
  exServiceman: boolean;
};

type UploadedDocuments = {
  [key in DiscountType]?: {
    file: File;
    preview: string;
  };
};

const initialData: DiscountData = {
  solarPanel: false,
  rainwaterHarvesting: false,
  wasteSegregation: false,
  chargingStation: false,
  solarWater: false,
  solarElectric: false,
  wasteDisposal: false,
  fireFightingSystem: false,
  greenProperty: false,
  womanOwner: false,
  exServiceman: false,
};

function DiscountData() {
  const [data, setData] = useState<DiscountData>(initialData);
  const [uploadedDocuments, setUploadedDocuments] = useState<UploadedDocuments>(
    {},
  );
  const [previewDocument, setPreviewDocument] = useState<{
    type: DiscountType;
    url: string;
  } | null>(null);

  const fileInputRefs = useRef<{ [key in DiscountType]?: HTMLInputElement }>(
    {},
  );

  const modalTitles: { [key in DiscountType]: string } = {
    solarPanel: "Solar Panel",
    rainwater: "Rainwater Harvesting",
    waste: "Waste Segregation",
    evCharging: "EV Charging Station",
    womanOwner: "Woman Owner",
    exServiceman: "Ex Serviceman",
    solarWater: "Solar Water Heating",
    solarElectric: "Solar Electric System",
    wasteDisposal: "Waste Disposal",
    fireFighting: "Fire Fighting System",
    greenProperty: "Green Property",
  };

  const handleFieldChange = (field: keyof DiscountData, value: boolean) => {
    setData((prev) => ({ ...prev, [field]: value }));
  };

  const handleFileUpload = (
    type: DiscountType,
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setUploadedDocuments((prev) => ({
          ...prev,
          [type]: {
            file,
            preview: reader.result as string,
          },
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleUploadClick = (type: DiscountType) => {
    fileInputRefs.current[type]?.click();
  };

  const handlePreviewClick = (type: DiscountType) => {
    const doc = uploadedDocuments[type];
    if (doc) {
      setPreviewDocument({ type, url: doc.preview });
    }
  };

  const handleClosePreview = () => {
    setPreviewDocument(null);
  };

  const renderDiscountCard = (
    type: DiscountType,
    field: keyof DiscountData,
    label: string,
    Icon: any,
    borderColor: string,
    bgGradient: string,
    textColor: string,
    iconColor: string,
    hoverColor: string,
  ) => {
    const isEnabled = data[field];

    return (
      <div
        className={`border ${borderColor} rounded bg-gradient-to-br ${bgGradient} p-1 shadow-sm`}
      >
        <Label htmlFor={field} className={`text-xs ${textColor} mb-1 block`}>
          <Icon className={`w-2.5 h-2.5 inline mr-0.5 ${iconColor}`} />
          {label}
        </Label>
        <div className="flex items-center gap-1 mt-1">
          <div className="flex items-center gap-1">
            <span
              className={`text-xs min-w-[24px] ${data[field] ? "text-green-600 font-medium" : "text-gray-600"}`}
            >
              {data[field] ? "Yes" : "No"}
            </span>
            <Switch
              id={field}
              checked={data[field]}
              onCheckedChange={(checked) => handleFieldChange(field, checked)}
              className="h-4 scale-75"
            />
          </div>
          <div className="flex items-center gap-0.5 ml-auto">
            <input
              type="file"
              ref={(el) => {
                if (el) fileInputRefs.current[type] = el;
              }}
              onChange={(e) => handleFileUpload(type, e)}
              accept="image/*,.pdf"
              className="hidden"
              disabled={!isEnabled}
            />
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => handleUploadClick(type)}
              className={`h-5 w-5 p-0 ${isEnabled ? hoverColor : ""} ${!isEnabled ? "opacity-40 cursor-not-allowed" : ""}`}
              title={
                isEnabled ? "Upload document" : "Enable discount to upload"
              }
              disabled={!isEnabled}
            >
              <Upload className={`w-3 h-3 ${iconColor}`} />
            </Button>
            {uploadedDocuments[type] && (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => handlePreviewClick(type)}
                className={`h-5 w-5 p-0 ${isEnabled ? hoverColor : ""} ${!isEnabled ? "opacity-40 cursor-not-allowed" : ""}`}
                title={
                  isEnabled ? "Preview document" : "Enable discount to preview"
                }
                disabled={!isEnabled}
              >
                <Eye className={`w-3 h-3 ${iconColor}`} />
              </Button>
            )}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="p-0.5">
      <div className="grid grid-cols-6 gap-0.5">
        {/* Solar Panel */}
        {renderDiscountCard(
          "solarPanel",
          "solarPanel",
          "Solar Panel",
          Zap,
          "border-blue-200",
          "from-blue-50 to-blue-100",
          "text-blue-800",
          "text-blue-600",
          "hover:bg-blue-200",
        )}

        {/* Rainwater Harvesting */}
        {renderDiscountCard(
          "rainwater",
          "rainwaterHarvesting",
          "Rainwater Harvesting",
          Droplet,
          "border-blue-200",
          "from-blue-50 to-blue-100",
          "text-blue-800",
          "text-blue-600",
          "hover:bg-blue-200",
        )}

        {/* Waste Segregation */}
        {renderDiscountCard(
          "waste",
          "wasteSegregation",
          "Waste Segregation",
          Trash2,
          "border-blue-200",
          "from-blue-50 to-blue-100",
          "text-blue-800",
          "text-blue-600",
          "hover:bg-blue-200",
        )}

        {/* EV Charging Station */}
        {renderDiscountCard(
          "evCharging",
          "chargingStation",
          "EV Charging",
          Leaf,
          "border-blue-200",
          "from-blue-50 to-blue-100",
          "text-blue-800",
          "text-blue-600",
          "hover:bg-blue-200",
        )}

        {/* Woman Owner */}
        {renderDiscountCard(
          "womanOwner",
          "womanOwner",
          "Woman Owner",
          User,
          "border-blue-200",
          "from-blue-50 to-blue-100",
          "text-blue-800",
          "text-blue-600",
          "hover:bg-blue-200",
        )}

        {/* Ex Serviceman */}
        {renderDiscountCard(
          "exServiceman",
          "exServiceman",
          "Ex Serviceman",
          Shield,
          "border-blue-200",
          "from-blue-50 to-blue-100",
          "text-blue-800",
          "text-blue-600",
          "hover:bg-blue-200",
        )}

        {/* Solar Water */}
        {renderDiscountCard(
          "solarWater",
          "solarWater",
          "Solar Water",
          Droplet,
          "border-blue-200",
          "from-blue-50 to-blue-100",
          "text-blue-800",
          "text-blue-600",
          "hover:bg-blue-200",
        )}

        {/* Solar Electric */}
        {renderDiscountCard(
          "solarElectric",
          "solarElectric",
          "Solar Electric",
          Zap,
          "border-blue-200",
          "from-blue-50 to-blue-100",
          "text-blue-800",
          "text-blue-600",
          "hover:bg-blue-200",
        )}

        {/* Waste Disposal */}
        {renderDiscountCard(
          "wasteDisposal",
          "wasteDisposal",
          "Waste Disposal",
          Trash2,
          "border-blue-200",
          "from-blue-50 to-blue-100",
          "text-blue-800",
          "text-blue-600",
          "hover:bg-blue-200",
        )}

        {/* Fire Fighting System */}
        {renderDiscountCard(
          "fireFighting",
          "fireFightingSystem",
          "Fire Fighting System",
          Flame,
          "border-blue-200",
          "from-blue-50 to-blue-100",
          "text-blue-800",
          "text-blue-600",
          "hover:bg-blue-200",
        )}

        {/* Green Property */}
        {renderDiscountCard(
          "greenProperty",
          "greenProperty",
          "Green Property",
          TreePine,
          "border-blue-200",
          "from-blue-50 to-blue-100",
          "text-blue-800",
          "text-blue-600",
          "hover:bg-blue-200",
        )}
      </div>

      {/* Document Preview Modal */}
      {previewDocument && (
        <Dialog open={true} onOpenChange={handleClosePreview}>
          <DialogContent className="max-w-4xl max-h-[90vh]">
            <DialogHeader>
              <DialogTitle className="flex items-center justify-between">
                <span>
                  Document Preview - {modalTitles[previewDocument.type]}
                </span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleClosePreview}
                  className="h-6 w-6 p-0"
                >
                  <X className="w-4 h-4" />
                </Button>
              </DialogTitle>
              <DialogDescription>
                Uploaded document for{" "}
                {modalTitles[previewDocument.type].toLowerCase()} discount.
              </DialogDescription>
            </DialogHeader>
            <div className="mt-4 flex justify-center items-center bg-gray-50 rounded-lg p-4 max-h-[70vh] overflow-auto">
              {uploadedDocuments[previewDocument.type]?.file.type.startsWith(
                "image/",
              ) ? (
                <img
                  src={previewDocument.url}
                  alt={`${modalTitles[previewDocument.type]} document`}
                  className="max-w-full max-h-full object-contain rounded"
                />
              ) : uploadedDocuments[previewDocument.type]?.file.type ===
                "application/pdf" ? (
                <iframe
                  src={previewDocument.url}
                  className="w-full h-[600px] rounded"
                  title={`${modalTitles[previewDocument.type]} PDF`}
                />
              ) : (
                <div className="text-center p-8">
                  <p className="text-gray-600">
                    Preview not available for this file type
                  </p>
                  <p className="text-sm text-gray-500 mt-2">
                    File: {uploadedDocuments[previewDocument.type]?.file.name}
                  </p>
                </div>
              )}
            </div>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}

export default DiscountData;