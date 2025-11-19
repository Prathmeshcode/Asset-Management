import { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from './ui/dialog';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Button } from './ui/button';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
// import buildingPhoto from 'figma:asset/f4fa70c93d633b120a480cf1fbe6e8add85948f8.png';
// import signPhoto from 'figma:asset/2da04b3190dd7a92d96c97a7531ed10912308471.png';

interface PropertyOwnerDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  propertyData: any;
  allProperties?: any[];
  currentIndex?: number;
}

export default function PropertyOwnerDialog({ 
  open, 
  onOpenChange, 
  propertyData, 
  allProperties = [],
  currentIndex: initialIndex = 0
}: PropertyOwnerDialogProps) {
  const [hoveredImage, setHoveredImage] = useState<string | null>(null);
  const [currentIndex, setCurrentIndex] = useState<number>(initialIndex);
  
  // Update current index when initialIndex changes
  useEffect(() => {
    setCurrentIndex(initialIndex);
  }, [initialIndex]);
  
  // Get current property data based on index
  const currentProperty = allProperties.length > 0 ? allProperties[currentIndex] : propertyData;
  
  // Navigation handlers
  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };
  
  const handleNext = () => {
    if (currentIndex < allProperties.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };
  
  // Check if buttons should be disabled
  const isPreviousDisabled = currentIndex === 0;
  const isNextDisabled = currentIndex === allProperties.length - 1 || allProperties.length === 0;
  
  if (!open || !currentProperty) return null;

  // Sample data - replace with actual property data
  const wardNo = currentProperty.wardNo || "2222";
  const propertyNo = currentProperty.oldPropertyNo || currentProperty.propertyNo || "555555";
  const ownerName = currentProperty.ownerName || "Rajesh Kumar Sharma";
  const occupierName = currentProperty.occupierName || "Priya Sharma";
  const propertyDescription = currentProperty.description || currentProperty.use || currentProperty.natureTypeBuilding || "Residential Apartment - 3 BHK with Modern Amenities";
  const wingNo = currentProperty.wingNo || currentProperty.wing || "A";
  const flatNo = currentProperty.flatNo || currentProperty.flat || currentProperty.propertyNo?.split('/')[1] || "504";
  const oldArea = currentProperty.oldArea || currentProperty.carpetAreaSqFt || "1250";
  const newArea = currentProperty.newArea || currentProperty.builtUpAreaSqFt || "1450";
  const oldTotalTax = currentProperty.oldTotalTax || "45,250";
  const newTotalTax = currentProperty.newTotalTax || "52,800";

  // Media data - Using Figma assets and Unsplash
  const mediaData = [
    {
      id: 'photo',
      src: buildingPhoto,
      alt: "Building Photo",
      label: "PHOTO",
      borderColor: "border-sky-400",
      glowColor: "shadow-[0_0_30px_rgba(56,189,248,0.5)]"
    },
    {
      id: 'plan',
      src: "https://images.unsplash.com/photo-1721244653580-79577d2822a2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcmNoaXRlY3R1cmFsJTIwZmxvb3IlMjBwbGFuJTIwYmx1ZXByaW50fGVufDF8fHx8MTc2MDQxODk5OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      alt: "Floor Plan",
      label: "PLAN",
      borderColor: "border-emerald-400",
      glowColor: "shadow-[0_0_30px_rgba(52,211,153,0.5)]"
    },
    {
      id: 'sign',
      src: signPhoto,
      alt: "Sign Photo",
      label: "SIGN",
      borderColor: "border-violet-400",
      glowColor: "shadow-[0_0_30px_rgba(167,139,250,0.5)]"
    }
  ];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="!max-w-none !w-[62vw] !h-[62vh] p-0 gap-0 flex flex-col bg-white border-2 border-sky-300 shadow-[0_8px_30px_rgba(56,189,248,0.15)] [&>button]:hidden overflow-hidden rounded-xl">
        <DialogTitle className="sr-only">Property Owner Information</DialogTitle>
        <DialogDescription className="sr-only">
          Property owner details and media gallery
        </DialogDescription>
        
        {/* Light Professional Header */}
        <div className="relative flex items-center justify-center px-3 py-1 bg-gradient-to-r from-sky-100 via-cyan-100 to-sky-100 border-b-2 border-sky-200 flex-shrink-0 shadow-sm">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4zIj48cGF0aCBkPSJNMzYgMTRjMy4zMTQgMCA2IDIuNjg2IDYgNnMtMi42ODYgNi02IDYtNi0yLjY4Ni02LTYgMi42ODYtNiA2LTZ6TTI0IDM4YzMuMzE0IDAgNiAyLjY4NiA2IDZzLTIuNjg2IDYtNiA2LTYtMi42ODYtNi02IDIuNjg2LTYgNi02eiIvPjwvZz48L2c+PC9zdmc+')] opacity-50"></div>
          
          <div className="relative z-10 flex items-center gap-3">
            <div className="bg-white/70 backdrop-blur-sm px-4 py-1 rounded-lg border border-sky-300 shadow-sm">
              <span className="text-sky-700 text-xs mr-1.5">Ward no -</span>
              <span className="text-sky-900 tracking-wide">{wardNo}</span>
            </div>
            <div className="bg-white/70 backdrop-blur-sm px-4 py-1 rounded-lg border border-sky-300 shadow-sm">
              <span className="text-sky-700 text-xs mr-1.5">Prop No -</span>
              <span className="text-sky-900 tracking-wide">{propertyNo}</span>
            </div>
          </div>
          
          <button
            onClick={() => onOpenChange(false)}
            className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/70 hover:bg-white/90 backdrop-blur-sm p-1 rounded-lg border border-sky-300 transition-all duration-200 hover:scale-110 shadow-sm"
            aria-label="Close"
          >
            <X className="w-4 h-4 text-sky-700" />
          </button>
        </div>

        {/* Main Content Area - Two Column Layout */}
        <div className="flex-1 overflow-hidden p-2 bg-gradient-to-br from-sky-50/50 via-white to-cyan-50/30">
          <div className="h-full flex gap-2">
            
            {/* Left Column - Property Information */}
            <div className="flex-1 flex flex-col gap-1.5">
              
              {/* Basic Information Section */}
              <div className="bg-white rounded-lg border-2 border-blue-200 shadow-md p-2 flex-shrink-0">
                <div className="flex items-center gap-2 mb-2 pb-1 border-b border-blue-100">
                  <div className="w-1 h-4 bg-gradient-to-b from-blue-500 to-indigo-500 rounded-full"></div>
                  <h4 className="text-xs text-blue-700">Basic Information</h4>
                </div>
                
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <Label className="text-slate-600 w-28 text-right text-[10px]">Owner Name :-</Label>
                    <Input 
                      value={ownerName}
                      readOnly
                      className="flex-1 bg-blue-50/50 border border-blue-200 rounded px-2 py-0.5 text-slate-800 shadow-sm hover:border-blue-300 focus:border-blue-400 focus:ring-1 focus:ring-blue-200 transition-all text-[10px] h-5"
                    />
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <Label className="text-slate-600 w-28 text-right text-[10px]">Occupier Name :-</Label>
                    <Input 
                      value={occupierName}
                      readOnly
                      className="flex-1 bg-blue-50/50 border border-blue-200 rounded px-2 py-0.5 text-slate-800 shadow-sm hover:border-blue-300 focus:border-blue-400 focus:ring-1 focus:ring-blue-200 transition-all text-[10px] h-5"
                    />
                  </div>
                  
                  <div className="flex items-start gap-2">
                    <Label className="text-slate-600 w-28 text-right text-[10px] mt-0.5">Property Description :-</Label>
                    <Input 
                      value={propertyDescription}
                      readOnly
                      className="flex-1 bg-blue-50/50 border border-blue-200 rounded px-2 py-0.5 text-slate-800 shadow-sm hover:border-blue-300 focus:border-blue-400 focus:ring-1 focus:ring-blue-200 transition-all text-[10px] h-5"
                    />
                  </div>
                </div>
              </div>
              
              {/* Location Details Section */}
              <div className="bg-white rounded-lg border-2 border-purple-200 shadow-md p-2 flex-shrink-0">
                <div className="flex items-center gap-2 mb-2 pb-1 border-b border-purple-100">
                  <div className="w-1 h-4 bg-gradient-to-b from-purple-500 to-pink-500 rounded-full"></div>
                  <h4 className="text-xs text-purple-700">Location Details</h4>
                </div>
                
                <div className="grid grid-cols-2 gap-2">
                  <div className="space-y-1">
                    <Label className="text-slate-600 text-[10px]">Wing No</Label>
                    <Input 
                      value={wingNo}
                      readOnly
                      className="w-full bg-purple-50/50 border border-purple-200 rounded px-2 py-0.5 text-slate-800 shadow-sm hover:border-purple-300 focus:border-purple-400 focus:ring-1 focus:ring-purple-200 transition-all text-[10px] h-5"
                    />
                  </div>
                  
                  <div className="space-y-1">
                    <Label className="text-slate-600 text-[10px]">Flat No</Label>
                    <Input 
                      value={flatNo}
                      readOnly
                      className="w-full bg-purple-50/50 border border-purple-200 rounded px-2 py-0.5 text-slate-800 shadow-sm hover:border-purple-300 focus:border-purple-400 focus:ring-1 focus:ring-purple-200 transition-all text-[10px] h-5"
                    />
                  </div>
                </div>
              </div>
              
              {/* Area Information Section */}
              <div className="bg-white rounded-lg border-2 border-emerald-200 shadow-md p-2 flex-shrink-0">
                <div className="flex items-center gap-2 mb-2 pb-1 border-b border-emerald-100">
                  <div className="w-1 h-4 bg-gradient-to-b from-emerald-500 to-teal-500 rounded-full"></div>
                  <h4 className="text-xs text-emerald-700">Area Information</h4>
                </div>
                
                <div className="grid grid-cols-2 gap-2">
                  <div className="space-y-1">
                    <Label className="text-slate-600 text-[10px]">Old Area (Sq.Ft)</Label>
                    <Input 
                      value={oldArea}
                      readOnly
                      className="w-full bg-amber-50/50 border border-amber-300 rounded px-2 py-0.5 text-slate-800 shadow-sm hover:border-amber-400 focus:border-amber-500 focus:ring-1 focus:ring-amber-200 transition-all text-[10px] h-5"
                    />
                  </div>
                  
                  <div className="space-y-1">
                    <Label className="text-slate-600 text-[10px]">New Area (Sq.Ft)</Label>
                    <Input 
                      value={newArea}
                      readOnly
                      className="w-full bg-blue-50/50 border border-blue-300 rounded px-2 py-0.5 text-slate-800 shadow-sm hover:border-blue-400 focus:border-blue-500 focus:ring-1 focus:ring-blue-200 transition-all text-[10px] h-5"
                    />
                  </div>
                </div>
              </div>
              
              {/* Tax Information Section */}
              <div className="bg-white rounded-lg border-2 border-orange-200 shadow-md p-2 flex-shrink-0">
                <div className="flex items-center gap-2 mb-2 pb-1 border-b border-orange-100">
                  <div className="w-1 h-4 bg-gradient-to-b from-orange-500 to-red-500 rounded-full"></div>
                  <h4 className="text-xs text-orange-700">Tax Information</h4>
                </div>
                
                <div className="grid grid-cols-2 gap-2">
                  <div className="space-y-1">
                    <Label className="text-slate-600 text-[10px]">Old Total Tax (₹)</Label>
                    <Input 
                      value={oldTotalTax}
                      readOnly
                      className="w-full bg-amber-50/50 border border-amber-300 rounded px-2 py-0.5 text-slate-800 shadow-sm hover:border-amber-400 focus:border-amber-500 focus:ring-1 focus:ring-amber-200 transition-all text-[10px] h-5 font-medium"
                    />
                  </div>
                  
                  <div className="space-y-1">
                    <Label className="text-slate-600 text-[10px]">New Total Tax (₹)</Label>
                    <Input 
                      value={newTotalTax}
                      readOnly
                      className="w-full bg-emerald-50/50 border border-emerald-300 rounded px-2 py-0.5 text-slate-800 shadow-sm hover:border-emerald-400 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-200 transition-all text-[10px] h-5 font-medium"
                    />
                  </div>
                </div>
                
                {/* Tax Difference Badge */}
                <div className="mt-2 pt-2 border-t border-orange-100">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] text-slate-600">Tax Increase:</span>
                    <div className="bg-gradient-to-r from-red-500 to-orange-500 text-white px-2 py-0.5 rounded shadow-sm text-[10px]">
                      ₹ {(parseFloat(newTotalTax.replace(/,/g, '')) - parseFloat(oldTotalTax.replace(/,/g, ''))).toLocaleString('en-IN')}
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Navigation Buttons - Compact Bottom Left */}
              {allProperties.length > 0 && (
                <div className="flex items-center gap-1.5 mt-auto pt-1.5">
                  <Button
                    onClick={handlePrevious}
                    disabled={isPreviousDisabled}
                    className="h-6 w-6 p-0 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white disabled:from-slate-300 disabled:to-slate-400 disabled:cursor-not-allowed disabled:opacity-50 transition-all duration-200 shadow-sm hover:shadow-md rounded"
                    title={`Previous (${currentIndex > 0 ? currentIndex : 1} of ${allProperties.length})`}
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </Button>
                  
                  <Button
                    onClick={handleNext}
                    disabled={isNextDisabled}
                    className="h-6 w-6 p-0 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white disabled:from-slate-300 disabled:to-slate-400 disabled:cursor-not-allowed disabled:opacity-50 transition-all duration-200 shadow-sm hover:shadow-md rounded"
                    title={`Next (${currentIndex + 1} of ${allProperties.length})`}
                  >
                    <ChevronRight className="w-4 h-4" />
                  </Button>
                  
                  <span className="text-[9px] text-slate-500 ml-0.5">
                    {currentIndex + 1}/{allProperties.length}
                  </span>
                </div>
              )}
            </div>

            {/* Enlarged Image Preview - Appears Between Columns */}
            {hoveredImage && (
              <div className="absolute right-60 top-2 bottom-2 left-2 z-50 pointer-events-none">
                <div className="h-full flex items-center justify-end pr-4">
                  <div className={`relative border-4 rounded-xl shadow-2xl overflow-hidden bg-white animate-in fade-in zoom-in-95 duration-200 ${
                    mediaData.find(m => m.id === hoveredImage)?.borderColor || 'border-blue-400'
                  } ${mediaData.find(m => m.id === hoveredImage)?.glowColor}`}>
                    {/* Enlarged Image Title */}
                    <div className="absolute top-0 left-0 right-0 bg-gradient-to-b from-black/70 to-transparent p-2 z-10">
                      <div className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded shadow-sm inline-block">
                        <span className="text-slate-700 text-xs">{mediaData.find(m => m.id === hoveredImage)?.label} - Preview</span>
                      </div>
                    </div>
                    
                    {/* Enlarged Image */}
                    {mediaData.find(m => m.id === hoveredImage)?.id === 'plan' ? (
                      <ImageWithFallback
                        src={mediaData.find(m => m.id === hoveredImage)?.src || ''}
                        alt={mediaData.find(m => m.id === hoveredImage)?.alt || ''}
                        className="max-w-[450px] max-h-[calc(62vh-100px)] w-auto object-contain"
                      />
                    ) : (
                      <img 
                        src={mediaData.find(m => m.id === hoveredImage)?.src}
                        alt={mediaData.find(m => m.id === hoveredImage)?.alt}
                        className="max-w-[450px] max-h-[calc(62vh-100px)] w-auto object-contain"
                      />
                    )}
                    
                    {/* Corner Indicator */}
                    <div className="absolute bottom-2 right-2 bg-white/95 backdrop-blur-sm px-2 py-1 rounded shadow-md">
                      <span className="text-slate-600 text-[10px]">Enlarged Preview</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Right Column - Media Gallery */}
            <div className="w-56 flex-shrink-0 rounded-xl border-2 border-amber-400 bg-gradient-to-br from-slate-50 to-sky-50/30 overflow-hidden shadow-lg p-1.5 relative z-10">
              <div className="h-full flex flex-col gap-1.5">
                {mediaData.map((media) => (
                  <div
                    key={media.id}
                    className="relative flex-1 rounded-lg bg-white shadow-md hover:shadow-xl transition-all duration-300 group cursor-pointer overflow-hidden"
                    onMouseEnter={() => setHoveredImage(media.id)}
                    onMouseLeave={() => setHoveredImage(null)}
                  >
                    {/* Label Badge */}
                    <div className="absolute top-1.5 left-1.5 z-20 bg-gradient-to-r from-slate-700 to-slate-600 text-white px-2.5 py-0.5 rounded-md shadow-md text-[10px] backdrop-blur-sm border border-white/30">
                      {media.label}
                    </div>

                    {/* Image Container */}
                    <div className={`h-full w-full relative border-2 ${media.borderColor} rounded-lg bg-gradient-to-br from-white to-slate-50 transition-all duration-300 ${
                      hoveredImage === media.id ? 'scale-[1.02] shadow-xl' : 'scale-100'
                    }`}>
                      <div className="absolute inset-0 flex items-center justify-center p-2">
                        {media.id === 'plan' ? (
                          <ImageWithFallback
                            src={media.src}
                            alt={media.alt}
                            className={`w-auto h-auto max-w-full max-h-full object-contain transition-transform duration-500 ${
                              hoveredImage === media.id ? 'scale-105' : 'scale-100'
                            }`}
                          />
                        ) : (
                          <img 
                            src={media.src}
                            alt={media.alt}
                            className={`w-auto h-auto max-w-full max-h-full object-contain transition-transform duration-500 ${
                              hoveredImage === media.id ? 'scale-105' : 'scale-100'
                            }`}
                          />
                        )}
                      </div>

                      {/* Hover Overlay */}
                      <div className={`absolute inset-0 bg-gradient-to-t from-slate-900/10 to-transparent pointer-events-none transition-opacity duration-300 ${
                        hoveredImage === media.id ? 'opacity-100' : 'opacity-0'
                      }`}></div>

                      {/* Zoom Indicator */}
                      <div className={`absolute bottom-1.5 right-1.5 bg-white/95 backdrop-blur-sm px-2 py-0.5 rounded shadow-md text-[9px] text-slate-700 transition-all duration-300 ${
                        hoveredImage === media.id ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
                      }`}>
                        ← Enlarge
                      </div>
                    </div>

                    {/* Glow Effect on Hover */}
                    <div className={`absolute inset-0 rounded-lg pointer-events-none transition-opacity duration-300 ${
                      hoveredImage === media.id ? 'opacity-100' : 'opacity-0'
                    } ${media.glowColor}`}></div>
                  </div>
                ))}
              </div>

              {/* Hover Instruction */}
              <div className="absolute bottom-1 left-1/2 -translate-x-1/2 bg-white/95 backdrop-blur-sm px-2 py-0.5 rounded shadow-md border border-slate-300 text-[9px] text-slate-600 pointer-events-none">
                ← Hover to enlarge
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
