import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Label } from "./ui/label";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { Search, Building2, Package, Building, Landmark, Home, Factory, Trees, Wifi, Zap } from "lucide-react";

// Mock data for assets
const assetData = {
  movable: [
    { id: "MVB-001", name: "Vehicles" },
    { id: "MVB-002", name: "Computers & IT Equipment" },
    { id: "MVB-003", name: "Office Furniture" },
    { id: "MVB-004", name: "Machinery & Tools" },
    { id: "MVB-005", name: "Medical Equipment" },
  ],
  fixed: [
    { id: "FXD-001", name: "Buildings & Structures" },
    { id: "FXD-002", name: "Land & Properties" },
    { id: "FXD-003", name: "Parks & Gardens" },
    { id: "FXD-004", name: "Roads & Infrastructure" },
    { id: "FXD-005", name: "Water Supply Systems" },
  ],
};

interface AssetSearchProps {
  onSearch: (searchData: {
    assetType: string;
    selectedAsset: string;
    assetId: string;
    mobileNumber: string;
    upicId: string;
    ownerName: string;
  }) => void;
}

export function AssetSearch({ onSearch }: AssetSearchProps) {
  const [assetType, setAssetType] = useState<"movable" | "fixed">("fixed");
  const [selectedAsset, setSelectedAsset] = useState("");
  const [assetId, setAssetId] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [upicId, setUpicId] = useState("");
  const [ownerName, setOwnerName] = useState("");

  const handleSearch = () => {
    if (!selectedAsset) {
      alert("Please select an asset from the dropdown");
      return;
    }

    if (!assetId && !mobileNumber && !upicId && !ownerName) {
      alert("Please enter at least one search criteria");
      return;
    }

    onSearch({
      assetType,
      selectedAsset,
      assetId,
      mobileNumber,
      upicId,
      ownerName,
    });
  };

  const currentAssets = assetData[assetType];

  return (
    <div className="min-h-screen h-screen relative overflow-hidden bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Gradient Orbs */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-300/15 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-indigo-300/15 rounded-full blur-3xl animate-pulse [animation-delay:1s]"></div>
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-purple-300/10 rounded-full blur-3xl animate-pulse [animation-delay:2s]"></div>
        
        {/* Building Icons Pattern */}
        <div className="absolute top-20 left-20 text-blue-200/10 transform rotate-12">
          <Building className="size-32" />
        </div>
        <div className="absolute bottom-40 right-32 text-indigo-200/10 transform -rotate-12">
          <Landmark className="size-40" />
        </div>
        <div className="absolute top-1/3 right-20 text-purple-200/10 transform rotate-6">
          <Home className="size-28" />
        </div>
        <div className="absolute bottom-20 left-32 text-blue-200/10 transform -rotate-6">
          <Factory className="size-36" />
        </div>
        <div className="absolute top-1/2 left-1/3 text-green-200/10">
          <Trees className="size-24" />
        </div>
        
        {/* Grid Pattern Overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(100,100,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(100,100,255,0.03)_1px,transparent_1px)] bg-[size:50px_50px]"></div>
      </div>

      <div className="relative z-10 px-8 py-4 w-full max-w-4xl">
        <div className="w-full">
          {/* Header */}
          <div className="text-center mb-4 space-y-2">
            <div className="inline-block p-3 bg-white/60 backdrop-blur-sm rounded-2xl animate-bounce shadow-lg">
              <Building2 className="size-12 text-blue-600" />
            </div>
            <h1 className="text-gray-800 text-4xl tracking-tight drop-shadow-sm">
              Municipal Corporation
            </h1>
            <h2 className="text-blue-600 text-xl tracking-wide drop-shadow-sm">
              Asset Management System
            </h2>
            <div className="flex items-center justify-center gap-4 text-gray-500 text-xs">
              <div className="flex items-center gap-1.5">
                <Wifi className="size-3.5" />
                <span>Real-time Tracking</span>
              </div>
              <div className="h-3 w-px bg-gray-300"></div>
              <div className="flex items-center gap-1.5">
                <Zap className="size-3.5" />
                <span>Fast & Secure</span>
              </div>
            </div>
          </div>

          {/* Main Card */}
          <Card className="shadow-2xl border-0 bg-white/95 backdrop-blur-xl overflow-hidden">
            <CardHeader className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white relative overflow-hidden py-3 px-4">
              {/* Animated Background Shapes */}
              <div className="absolute inset-0 opacity-20">
                <div className="absolute top-0 left-0 w-40 h-40 bg-white rounded-full blur-2xl animate-pulse"></div>
                <div className="absolute bottom-0 right-0 w-40 h-40 bg-white rounded-full blur-2xl animate-pulse [animation-delay:1s]"></div>
              </div>
              
              <CardTitle className="flex items-center gap-2 relative z-10 text-xl">
                <div className="p-1.5 bg-white/20 rounded-lg">
                  <Search className="size-5" />
                </div>
                Asset Search
              </CardTitle>
              <CardDescription className="text-blue-50 relative z-10 text-sm">
                Search for movable and fixed assets by selecting asset type and entering search criteria
              </CardDescription>
            </CardHeader>
            <CardContent className="p-4 space-y-3 bg-gradient-to-b from-white to-blue-50/30">
              {/* Asset Type Selection */}
              <div className="space-y-2">
                <Label className="text-gray-700 text-sm">Select Asset Type</Label>
                <RadioGroup
                  value={assetType}
                  onValueChange={(value) => {
                    setAssetType(value as "movable" | "fixed");
                    setSelectedAsset(""); // Reset selected asset when type changes
                  }}
                  className="grid grid-cols-2 gap-3"
                >
                  <div className={`relative flex items-center space-x-2 border-2 rounded-lg p-3 flex-1 cursor-pointer transition-all duration-300 ${
                    assetType === "fixed" 
                      ? "bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-500 shadow-lg shadow-blue-200/50 scale-105" 
                      : "bg-white border-gray-200 hover:border-blue-300 hover:shadow-md"
                  }`}>
                    <RadioGroupItem value="fixed" id="fixed" className="border-2" />
                    <Label htmlFor="fixed" className="flex items-center gap-2 cursor-pointer flex-1">
                      <div className={`p-1.5 rounded-lg transition-colors ${
                        assetType === "fixed" ? "bg-blue-500 text-white" : "bg-blue-100 text-blue-600"
                      }`}>
                        <Building2 className="size-5" />
                      </div>
                      <span className="font-semibold text-sm">Fixed Asset</span>
                    </Label>
                  </div>
                  <div className={`relative flex items-center space-x-2 border-2 rounded-lg p-3 flex-1 cursor-pointer transition-all duration-300 ${
                    assetType === "movable" 
                      ? "bg-gradient-to-br from-indigo-50 to-purple-50 border-indigo-500 shadow-lg shadow-indigo-200/50 scale-105" 
                      : "bg-white border-gray-200 hover:border-indigo-300 hover:shadow-md"
                  }`}>
                    <RadioGroupItem value="movable" id="movable" className="border-2" />
                    <Label htmlFor="movable" className="flex items-center gap-2 cursor-pointer flex-1">
                      <div className={`p-1.5 rounded-lg transition-colors ${
                        assetType === "movable" ? "bg-indigo-500 text-white" : "bg-indigo-100 text-indigo-600"
                      }`}>
                        <Package className="size-5" />
                      </div>
                      <span className="font-semibold text-sm">Movable Asset</span>
                    </Label>
                  </div>
                </RadioGroup>
              </div>

              {/* Asset Selection Dropdown */}
              <div className="space-y-2">
                <Label htmlFor="asset-select" className="text-gray-700 text-sm">Select Asset</Label>
                <Select value={selectedAsset} onValueChange={setSelectedAsset}>
                  <SelectTrigger id="asset-select" className="h-10 border-2 hover:border-blue-400 transition-colors bg-white">
                    <SelectValue placeholder="Choose an asset category..." />
                  </SelectTrigger>
                  <SelectContent>
                    {currentAssets.map((asset) => (
                      <SelectItem key={asset.id} value={asset.id}>
                        {asset.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="border-t-2 border-dashed border-gray-200 pt-3">
                <h3 className="mb-3 text-gray-700 text-sm flex items-center gap-1.5">
                  <div className="h-1 w-1 rounded-full bg-blue-500"></div>
                  Search Criteria (Enter at least one)
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {/* Asset ID */}
                  <div className="space-y-1.5">
                    <Label htmlFor="asset-id" className="text-gray-700 text-sm">Asset ID</Label>
                    <Input
                      id="asset-id"
                      placeholder="Enter Asset ID"
                      value={assetId}
                      onChange={(e) => setAssetId(e.target.value)}
                      className="h-9 border-2 hover:border-blue-400 focus:border-blue-500 transition-colors"
                    />
                  </div>

                  {/* Mobile Number */}
                  <div className="space-y-1.5">
                    <Label htmlFor="mobile" className="text-gray-700 text-sm">Mobile Number</Label>
                    <Input
                      id="mobile"
                      placeholder="Enter Mobile Number"
                      value={mobileNumber}
                      onChange={(e) => setMobileNumber(e.target.value)}
                      className="h-9 border-2 hover:border-blue-400 focus:border-blue-500 transition-colors"
                    />
                  </div>

                  {/* UPIC ID */}
                  <div className="space-y-1.5">
                    <Label htmlFor="upic" className="text-gray-700 text-sm">UPIC ID</Label>
                    <Input
                      id="upic"
                      placeholder="Enter UPIC ID"
                      value={upicId}
                      onChange={(e) => setUpicId(e.target.value)}
                      className="h-9 border-2 hover:border-blue-400 focus:border-blue-500 transition-colors"
                    />
                  </div>

                  {/* Owner Name */}
                  <div className="space-y-1.5">
                    <Label htmlFor="owner" className="text-gray-700 text-sm">Owner Name</Label>
                    <Input
                      id="owner"
                      placeholder="Enter Owner Name"
                      value={ownerName}
                      onChange={(e) => setOwnerName(e.target.value)}
                      className="h-9 border-2 hover:border-blue-400 focus:border-blue-500 transition-colors"
                    />
                  </div>
                </div>
              </div>

              {/* Search Button */}
              <div className="pt-2">
                <Button 
                  onClick={handleSearch} 
                  className="w-full h-11 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:from-blue-700 hover:via-indigo-700 hover:to-purple-700 text-white shadow-lg shadow-blue-500/50 hover:shadow-xl hover:shadow-blue-600/50 transform hover:scale-[1.02] transition-all duration-300"
                  size="lg"
                >
                  <Search className="mr-2 size-4" />
                  Search Asset
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Footer Info */}
          <div className="text-center mt-3 text-gray-500 text-xs">
            <p>Powered by Municipal Corporation Asset Management System • Secure • Reliable • Efficient</p>
          </div>
        </div>
      </div>
    </div>
  );
}