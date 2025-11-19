import React, { useState } from "react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Download, Images, X, Languages } from "lucide-react";
import { Button } from "./ui/button";
import satelliteMapImage from "figma:asset/77097a2b908bd598d5bf9cad19fac6efeb020f80.png";

interface PropertyMediaPanelProps {
  onImageHover?: (src: string, title: string) => void;
  onImageLeave?: () => void;
  sharedLanguage?: "english" | "marathi";
  onLanguageChange?: (language: "english" | "marathi") => void;
  propertyHolderName?: string;
  propertyHolderNameMarathi?: string;
  wardNo?: string;
  propertyNo?: string;
  partitionNo?: string;
}

function PropertyMediaPanel({ 
  onImageHover, 
  onImageLeave,
  sharedLanguage = "english",
  onLanguageChange,
  propertyHolderName = "",
  propertyHolderNameMarathi = "",
  wardNo = "",
  propertyNo = "",
  partitionNo = ""
}: PropertyMediaPanelProps) {
  // State management for UI controls
  const [showMoreImages, setShowMoreImages] = useState(false);
  const [showPropertyHolder, setShowPropertyHolder] = useState(false);

  // Additional images data
  const additionalImages = [
    {
      src: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=600&h=400&fit=crop",
      fullSrc: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1200&h=800&fit=crop",
      alt: "Property Rear View",
      title: "Rear Elevation - Garden View",
      borderColor: "orange-500"
    },
    {
      src: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600&h=400&fit=crop",
      fullSrc: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200&h=800&fit=crop",
      alt: "Interior Living Room",
      title: "Living Room - Interior View",
      borderColor: "pink-500"
    },
    {
      src: "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=600&h=400&fit=crop",
      fullSrc: "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=1200&h=800&fit=crop",
      alt: "Kitchen View",
      title: "Modern Kitchen - Fitted Layout",
      borderColor: "teal-500"
    },
    {
      src: "https://images.unsplash.com/photo-1540518614846-7eded433c457?w=600&h=400&fit=crop",
      fullSrc: "https://images.unsplash.com/photo-1540518614846-7eded433c457?w=1200&h=800&fit=crop",
      alt: "Master Bedroom",
      title: "Master Bedroom - En-suite",
      borderColor: "indigo-500"
    },
    {
      src: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=600&h=400&fit=crop",
      fullSrc: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1200&h=800&fit=crop",
      alt: "Bathroom",
      title: "Modern Bathroom - Premium Fittings",
      borderColor: "cyan-500"
    },
    {
      src: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&h=400&fit=crop",
      fullSrc: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&h=800&fit=crop",
      alt: "Balcony View",
      title: "Balcony - City View",
      borderColor: "amber-500"
    }
  ];

  return (
    <div className="flex flex-col bg-white rounded-lg shadow-xl border border-slate-200 overflow-hidden">
      <div className="border border-indigo-300 rounded-lg bg-gradient-to-r from-indigo-50 via-purple-50 to-blue-50 px-2 py-0.5 shadow-md">
                      <div className="space-y-0.5">
                        {/* Main Info Row with Toggle Icon */}
                        <div className="grid grid-cols-3 gap-1.5">
                          {/* Ward No */}
                          <div className="flex flex-col">
                            <span className="text-[8px] text-purple-700 font-semibold mb-0 uppercase tracking-wide">
                              Ward No
                            </span>
                            <span className="text-sm text-purple-900 font-medium">
                              {wardNo}
                            </span>
                          </div>

                          {/* Property No */}
                          <div className="flex flex-col">
                            <span className="text-[8px] text-blue-700 font-semibold mb-0 uppercase tracking-wide">
                              Property No
                            </span>
                            <span className="text-sm text-blue-900 font-medium">
                              {propertyNo}
                            </span>
                          </div>

                          {/* Partition No */}
                          <div className="flex flex-col">
                            <span className="text-[8px] text-cyan-700 font-semibold mb-0 uppercase tracking-wide">
                              Partition No
                            </span>
                            <span className="text-sm text-cyan-900 font-medium">
                              {partitionNo}
                            </span>
                          </div>
                        </div>

                        {/* Toggle Button */}
                        <div className="flex justify-center">

                      <button
                        type="button"
                        onClick={() => {
                          const newLanguage = sharedLanguage === "english" ? "marathi" : "english";
                          onLanguageChange?.(newLanguage);
                        }}
                        className="flex items-center gap-1 px-2 py-1 text-xs text-indigo-700 bg-white border border-indigo-300 rounded hover:bg-indigo-50 transition-colors py-[0px] px-[8px]"
                        title={`Currently showing ${sharedLanguage === "english" ? "English" : "Marathi"} - Click to toggle`}
                      >
                        <Languages className="w-3 h-3" />
                        <span className="font-medium">
                          {sharedLanguage === "english"
                            ? "EN"
                            : "MR"}
                        </span>
                      </button>
                   
                          <button
                            onClick={() => setShowPropertyHolder(!showPropertyHolder)}
                            className="p-1 rounded-full hover:bg-indigo-200 transition-colors text-[10px]"
                            title={showPropertyHolder ? "Hide Property Holder" : "Show Property Holder"}
                          >
                            {showPropertyHolder ? (
                              <svg className="w-3.5 h-3 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                              </svg>
                            ) : (
                              <svg className="w-3.5 h-3.5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                              </svg>
                            )}
                          </button>
                        </div>

                        {/* Property Holder Name - Collapsible */}
                        {showPropertyHolder && (
                          <div className="flex flex-col animate-in slide-in-from-top-2 duration-200 pt-0.5 border-t border-indigo-200">
                            <span className="text-[8px] text-indigo-700 font-semibold mb-0 uppercase tracking-wide">
                              Property Holder
                            </span>
                            <span className="text-sm text-indigo-900 font-medium truncate">
                              {sharedLanguage === "english"
                                ? propertyHolderName
                                : propertyHolderNameMarathi}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto p-1 flex flex-col gap-0.5">
        
        {/* Property Photo - Hover to Preview */}
        <div 
          className="relative group bg-slate-100 rounded-lg overflow-hidden border-2 border-slate-300 shadow-md hover:border-4 hover:border-blue-500 transition-all cursor-pointer h-60 flex-shrink-0"
          onMouseEnter={() => onImageHover?.(
            "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=1200&h=800&fit=crop",
            "Property Front Elevation - Full View"
          )}
          onMouseLeave={() => onImageLeave?.()}
        >
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=600&h=400&fit=crop"
            alt="Property Front View"
            className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-110"
          />
          <div className="absolute top-2 right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity z-10">
            <Button 
              size="sm" 
              variant="secondary" 
              className="h-7 w-7 p-0 shadow-lg hover:bg-blue-500 hover:text-white transition-colors"
              onClick={(e) => {
                e.stopPropagation();
                setShowMoreImages(!showMoreImages);
              }}
              title={showMoreImages ? "Hide more images" : "View more images"}
            >
              {showMoreImages ? <X className="w-3.5 h-3.5" /> : <Images className="w-3.5 h-3.5" />}
            </Button>
            <Button size="sm" variant="secondary" className="h-7 w-7 p-0 shadow-lg">
              <Download className="w-3.5 h-3.5" />
            </Button>
          </div>
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-1 pointer-events-none">
            <p className="text-white text-[10px]">Front Elevation</p>
          </div>
          {/* More Images Badge */}
          {!showMoreImages && (
            <div className="absolute top-2 left-2 bg-blue-600 text-white px-1.5 py-0.5 rounded text-[10px] font-semibold shadow-lg animate-pulse">
              +{additionalImages.length}
            </div>
          )}
        </div>

        {/* Additional Images Section - Collapsible */}
        {showMoreImages && (
          <>
            {/* Divider */}
            <div className="border-t-2 border-blue-400 flex-shrink-0 shadow-sm"></div>
            
            {/* Header */}
            <div className="flex items-center justify-between px-2 py-1 bg-gradient-to-r from-blue-50 to-slate-50 rounded-md border border-blue-200">
              <div className="flex items-center gap-2">
                <Images className="w-4 h-4 text-blue-600" />
                <span className="text-xs font-semibold text-blue-900">Additional Property Images</span>
              </div>
              <Button
                size="sm"
                variant="ghost"
                className="h-6 w-6 p-0 hover:bg-red-100"
                onClick={() => setShowMoreImages(false)}
              >
                <X className="w-3.5 h-3.5 text-red-600" />
              </Button>
            </div>

            {/* Additional Images Grid */}
            {additionalImages.map((image, index) => (
              <React.Fragment key={index}>
                <div 
                  className={`relative group bg-slate-100 rounded-lg overflow-hidden border-2 border-slate-200 shadow-md hover:border-4 hover:border-${image.borderColor} transition-all cursor-pointer h-60 flex-shrink-0 animate-in fade-in slide-in-from-top-2 duration-300`}
                  style={{ animationDelay: `${index * 50}ms` }}
                  onMouseEnter={() => onImageHover?.(image.fullSrc, image.title)}
                  onMouseLeave={() => onImageLeave?.()}
                >
                  <ImageWithFallback
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-110"
                  />
                  <div className="absolute top-2 right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity z-10">
                    <Button size="sm" variant="secondary" className="h-7 w-7 p-0 shadow-lg">
                      <Download className="w-3.5 h-3.5" />
                    </Button>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-2 pointer-events-none">
                    <p className="text-white text-xs">{image.title}</p>
                  </div>
                  {/* Image Number Badge */}
                  <div className="absolute top-2 left-2 bg-black/60 text-white px-2 py-0.5 rounded-full text-xs font-semibold">
                    {index + 4}
                  </div>
                </div>
              </React.Fragment>
            ))}

            {/* Divider */}
            <div className="border-t-2 border-blue-400 flex-shrink-0 shadow-sm"></div>
          </>
        )}

        {/* Divider */}
        <div className="border-t border-slate-300 flex-shrink-0"></div>

        {/* Floor Plan - Hover to Preview */}
        <div 
          className="relative group bg-white rounded-lg overflow-hidden border-2 border-slate-200 shadow-md hover:border-4 hover:border-purple-500 transition-all cursor-pointer h-60 flex-shrink-0"
          onMouseEnter={() => onImageHover?.(
            "https://images.unsplash.com/photo-1721244653580-79577d2822a2?w=1200&h=900&fit=crop",
            "Ground Floor Plan - Approved Layout"
          )}
          onMouseLeave={() => onImageLeave?.()}
        >
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1721244653580-79577d2822a2?w=600&h=500&fit=crop"
            alt="Floor Plan"
            className="w-full h-full object-contain transition-transform duration-200 ease-out group-hover:scale-110"
          />
          <div className="absolute top-2 right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity z-10">
            <Button size="sm" variant="secondary" className="h-7 w-7 p-0 shadow-lg">
              <Download className="w-3.5 h-3.5" />
            </Button>
          </div>
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-1 pointer-events-none">
            <p className="text-white text-[10px]">Approved Layout</p>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-slate-300 flex-shrink-0"></div>

        {/* GIS Map - Hover to Preview */}
        <div 
          className="relative group bg-white rounded-lg overflow-hidden border-2 border-slate-200 shadow-md hover:border-4 hover:border-green-500 transition-all cursor-pointer h-60 flex-shrink-0"
        >
          {/* Google Map Embed */}
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3771.9822073334947!2d72.8776559!3d19.0759837!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c6306644edc1%3A0x5da4ed8f8d648c69!2sMumbai%20Municipal%20Corporation!5e0!3m2!1sen!2sin!4v1635789012345!5m2!1sen!2sin"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="w-full h-full"
            title="Property Location Map"
          ></iframe>
          <div className="absolute top-2 right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity z-10">
            <Button 
              size="sm" 
              variant="secondary" 
              className="h-7 w-7 p-0 shadow-lg"
              onClick={() => window.open("https://www.google.com/maps/place/Mumbai+Municipal+Corporation/@19.0759837,72.8776559,17z", "_blank")}
              title="Open in Google Maps"
            >
              <Download className="w-3.5 h-3.5" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default React.memo(PropertyMediaPanel);