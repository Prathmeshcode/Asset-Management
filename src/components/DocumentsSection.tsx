import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { FileText, Download, File, FileCheck, FileImage, FileClock, X, ZoomIn } from "lucide-react";
import { Button } from "./ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "./ui/dialog";
import { useState } from "react";
import documentPreviewImage from "figma:asset/df6cae54bb3c9a3c32c8e2cb2b2dd0c75a7b3127.png";

const documents = [
  {
    id: 1,
    name: "Prime Ass",
    icon: FileCheck,
    size: "2.4 MB",
    date: "15/03/24",
    color: "text-blue-600 bg-blue-50",
  },
  {
    id: 2,
    name: "Occupation Certificate",
    icon: FileText,
    size: "1.8 MB",
    date: "20/03/24",
    color: "text-emerald-600 bg-emerald-50",
  },
  {
    id: 3,
    name: "Construction Permit",
    icon: File,
    size: "3.2 MB",
    date: "10/02/24",
    color: "text-orange-600 bg-orange-50",
  },
  {
    id: 4,
    name: "Building Plan",
    icon: FileImage,
    size: "5.6 MB",
    date: "05/01/24",
    color: "text-purple-600 bg-purple-50",
  },
  {
    id: 5,
    name: "Tax Receipt",
    icon: FileClock,
    size: "890 KB",
    date: "01/04/24",
    color: "text-rose-600 bg-rose-50",
  },
  {
    id: 6,
    name: "NOC Certificate",
    icon: FileCheck,
    size: "1.2 MB",
    date: "25/02/24",
    color: "text-cyan-600 bg-cyan-50",
  },
];

export function DocumentsSection() {
  const [previewOpen, setPreviewOpen] = useState(false);
  const [selectedDocument, setSelectedDocument] = useState<string>("");

  const handleDocumentClick = (docName: string) => {
    setSelectedDocument(docName);
    setPreviewOpen(true);
  };

  const handleDownload = (docName: string) => {
    // Create a dummy file download
    const link = document.createElement('a');
    link.href = documentPreviewImage;
    link.download = `${docName.replace(/\s+/g, '_')}.pdf`;
    
    // Trigger download
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    console.log(`Downloading: ${docName}`);
  };

  return (
    <>
      <Card className="border-2 border-amber-300 shadow-2xl overflow-hidden mt-0 ring-4 ring-amber-200/50">
        <CardHeader className="bg-gradient-to-r from-amber-100 via-orange-100 to-amber-100 border-b-2 border-amber-300 py-1.5 px-3">
          <CardTitle className="text-amber-800 text-sm flex items-center gap-2 font-bold">
            <div className="p-1.5 bg-amber-500 rounded-lg shadow-md">
              <FileText className="size-4 text-white" />
            </div>
            <span className="animate-pulse">Important Documents</span>
            <div className="ml-auto px-2 py-0.5 bg-amber-500 text-white text-[10px] rounded-full font-semibold shadow-md">
              {documents.length} Files
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent className="p-2 bg-gradient-to-br from-amber-50/50 to-orange-50/50">
          <div className="grid grid-cols-6 gap-2">
            {documents.map((doc) => {
              const Icon = doc.icon;
              return (
                <div
                  key={doc.id}
                  className="border-2 border-amber-200 rounded-lg p-2 hover:border-amber-500 hover:shadow-2xl hover:scale-110 transition-all duration-300 bg-gradient-to-br from-white to-amber-50/50 group cursor-pointer relative overflow-hidden"
                  onClick={() => handleDocumentClick(doc.name)}
                >
                  {/* Animated Background */}
                  <div className="absolute inset-0 bg-gradient-to-br from-amber-400/0 to-orange-400/0 group-hover:from-amber-400/10 group-hover:to-orange-400/10 transition-all duration-300"></div>
                  
                  {/* Preview Overlay on Hover */}
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <ZoomIn className="size-6 text-white" />
                  </div>
                  
                  <div className="relative flex flex-col items-center gap-1">
                    <div className={`p-2 rounded-lg ${doc.color} w-full flex justify-center relative shadow-md group-hover:shadow-lg transition-shadow`}>
                      <Icon className="size-4" />
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-5 w-5 p-0 absolute -top-1 -right-1 opacity-0 group-hover:opacity-100 transition-all duration-300 bg-gradient-to-br from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 rounded-full shadow-lg hover:scale-125 z-10"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDownload(doc.name);
                        }}
                        title="Download Document"
                      >
                        <Download className="size-3 text-white" />
                      </Button>
                    </div>
                    <h4 className="text-[10px] text-gray-900 font-bold text-center line-clamp-2 leading-tight w-full px-1">
                      {doc.name}
                    </h4>
                    <div className="flex flex-col items-center gap-0.5 text-[9px] text-gray-600 w-full">
                      <span className="font-bold text-amber-700">{doc.size}</span>
                      <span className="opacity-80">{doc.date}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Document Preview Modal */}
      <Dialog open={previewOpen} onOpenChange={setPreviewOpen}>
        <DialogContent className="max-w-6xl max-h-[95vh] p-0 overflow-hidden">
          {/* Hidden Accessible Title and Description */}
          <DialogHeader className="sr-only">
            <DialogTitle>{selectedDocument} - Document Preview</DialogTitle>
            <DialogDescription>
              Viewing property document: {selectedDocument}. You can download this document or close the preview.
            </DialogDescription>
          </DialogHeader>

          <div className="relative bg-slate-900">
            {/* Header */}
            <div className="absolute top-0 left-0 right-0 bg-gradient-to-b from-black/80 to-transparent p-4 z-10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-amber-500 rounded-lg shadow-lg">
                  <FileText className="size-5 text-white" />
                </div>
                <div>
                  <h3 className="text-white font-bold text-lg">{selectedDocument}</h3>
                  <p className="text-gray-300 text-sm">Document Preview</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Button
                  onClick={() => handleDownload(selectedDocument)}
                  className="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white shadow-lg"
                  size="sm"
                >
                  <Download className="size-4 mr-2" />
                  Download
                </Button>
                <Button
                  onClick={() => setPreviewOpen(false)}
                  variant="ghost"
                  size="sm"
                  className="text-white hover:bg-white/20 rounded-full h-9 w-9 p-0"
                >
                  <X className="size-5" />
                </Button>
              </div>
            </div>

            {/* Document Image */}
            <div className="flex items-center justify-center p-4 min-h-[85vh] bg-slate-800">
              <img
                src={documentPreviewImage}
                alt={selectedDocument}
                className="max-w-full max-h-[85vh] object-contain rounded-lg shadow-2xl"
              />
            </div>

            {/* Footer */}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4 z-10">
              <div className="flex items-center justify-between text-white text-sm">
                <div className="flex items-center gap-4">
                  <span className="bg-white/20 px-3 py-1 rounded-full backdrop-blur-sm">
                    Thane Municipal Corporation
                  </span>
                  <span className="bg-white/20 px-3 py-1 rounded-full backdrop-blur-sm">
                    Property Document
                  </span>
                </div>
                <span className="text-gray-300">Click outside to close</span>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}