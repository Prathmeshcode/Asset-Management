import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Building2, Search, FileText, Users, MapPin, TrendingUp, ArrowRight, Shield, Award, CheckCircle2, BarChart3, Database, Clock, Zap } from "lucide-react";

interface WelcomeLandingProps {
  onEnter: () => void;
}

export function WelcomeLanding({ onEnter }: WelcomeLandingProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex flex-col">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white py-4 px-8 shadow-2xl relative overflow-hidden">
        {/* Animated Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-40 h-40 bg-white rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-0 right-0 w-60 h-60 bg-white rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        </div>
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="absolute inset-0 bg-white rounded-full blur-md opacity-50 animate-pulse"></div>
                <Building2 className="size-9 relative z-10" />
              </div>
              <div>
                <h1 className="text-white">Municipal Corporation of Greater Mumbai</h1>
                <p className="text-blue-100 text-xs">Advanced Property & Asset Management Platform</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-3 py-1.5 rounded-full">
                <Shield className="size-4 text-blue-200" />
                <span className="text-xs text-blue-100">Secure Portal</span>
              </div>
              <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-3 py-1.5 rounded-full">
                <Clock className="size-4 text-blue-200" />
                <span className="text-xs text-blue-100">24/7 Access</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 max-w-7xl mx-auto px-8 py-8 w-full">
        {/* Hero Section */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-100 to-purple-100 text-blue-700 px-4 py-1.5 rounded-full mb-3 shadow-md">
            <Award className="size-4" />
            <span className="text-sm">Next-Generation Property Management System</span>
          </div>
          <h2 className="text-gray-900 mb-3">Welcome to the Property Management Portal</h2>
          <p className="text-gray-600 max-w-3xl mx-auto text-sm leading-relaxed">
            A unified, intelligent platform for managing property assessments, floor details, renter information, 
            tax calculations, and comprehensive asset management with complete compliance to MCGM guidelines
          </p>
        </div>

        {/* Stats Bar */}
        <div className="grid grid-cols-4 gap-4 mb-8">
          <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white p-4 rounded-lg shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs opacity-90">Total Properties</div>
                <div className="text-2xl">24,583</div>
              </div>
              <Database className="size-8 opacity-50" />
            </div>
          </div>
          <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 text-white p-4 rounded-lg shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs opacity-90">Assessed This Month</div>
                <div className="text-2xl">1,247</div>
              </div>
              <BarChart3 className="size-8 opacity-50" />
            </div>
          </div>
          <div className="bg-gradient-to-br from-purple-500 to-purple-600 text-white p-4 rounded-lg shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs opacity-90">Active Users</div>
                <div className="text-2xl">183</div>
              </div>
              <Users className="size-8 opacity-50" />
            </div>
          </div>
          <div className="bg-gradient-to-br from-orange-500 to-orange-600 text-white p-4 rounded-lg shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs opacity-90">Processing Speed</div>
                <div className="text-2xl">Fast</div>
              </div>
              <Zap className="size-8 opacity-50" />
            </div>
          </div>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          {/* Asset Management */}
          <Card className="border-blue-200 hover:border-blue-400 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
            <CardHeader className="bg-gradient-to-br from-blue-50 to-blue-100 py-3">
              <div className="flex items-center gap-2">
                <div className="p-2 bg-blue-600 rounded-lg shadow-md">
                  <Search className="size-5 text-white" />
                </div>
                <CardTitle className="text-blue-900 text-sm">Asset Management</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="pt-3 pb-3">
              <CardDescription className="text-xs mb-3">
                Search and manage both movable and fixed assets including buildings, vehicles, 
                equipment, and infrastructure
              </CardDescription>
              <div className="space-y-1.5">
                <div className="flex items-center gap-1.5 text-xs text-gray-600">
                  <CheckCircle2 className="size-3 text-green-600 flex-shrink-0" />
                  <span>Fixed Asset Tracking</span>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-gray-600">
                  <CheckCircle2 className="size-3 text-green-600 flex-shrink-0" />
                  <span>Movable Asset Registry</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Property Assessment */}
          <Card className="border-indigo-200 hover:border-indigo-400 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
            <CardHeader className="bg-gradient-to-br from-indigo-50 to-indigo-100 py-3">
              <div className="flex items-center gap-2">
                <div className="p-2 bg-indigo-600 rounded-lg shadow-md">
                  <Building2 className="size-5 text-white" />
                </div>
                <CardTitle className="text-indigo-900 text-sm">Property Assessment</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="pt-3 pb-3">
              <CardDescription className="text-xs mb-3">
                Complete property details management with floor-wise data, construction information, 
                and area measurements
              </CardDescription>
              <div className="space-y-1.5">
                <div className="flex items-center gap-1.5 text-xs text-gray-600">
                  <CheckCircle2 className="size-3 text-green-600 flex-shrink-0" />
                  <span>Multi-floor Management</span>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-gray-600">
                  <CheckCircle2 className="size-3 text-green-600 flex-shrink-0" />
                  <span>Room-wise Submission</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Tax Calculation */}
          <Card className="border-purple-200 hover:border-purple-400 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
            <CardHeader className="bg-gradient-to-br from-purple-50 to-purple-100 py-3">
              <div className="flex items-center gap-2">
                <div className="p-2 bg-purple-600 rounded-lg shadow-md">
                  <TrendingUp className="size-5 text-white" />
                </div>
                <CardTitle className="text-purple-900 text-sm">Tax Calculation</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="pt-3 pb-3">
              <CardDescription className="text-xs mb-3">
                Automated tax calculations using official MCGM formulas with rateable value, 
                capital value, and dual method support
              </CardDescription>
              <div className="space-y-1.5">
                <div className="flex items-center gap-1.5 text-xs text-gray-600">
                  <CheckCircle2 className="size-3 text-green-600 flex-shrink-0" />
                  <span className="truncate">CV = BV × UC × NTB × AF × FF × BA</span>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-gray-600">
                  <CheckCircle2 className="size-3 text-green-600 flex-shrink-0" />
                  <span>Dual Method Comparison</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Renter Management */}
          <Card className="border-emerald-200 hover:border-emerald-400 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
            <CardHeader className="bg-gradient-to-br from-emerald-50 to-emerald-100 py-3">
              <div className="flex items-center gap-2">
                <div className="p-2 bg-emerald-600 rounded-lg shadow-md">
                  <Users className="size-5 text-white" />
                </div>
                <CardTitle className="text-emerald-900 text-sm">Renter Management</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="pt-3 pb-3">
              <CardDescription className="text-xs mb-3">
                Comprehensive renter details with rent increment calculations, lease tracking, 
                and timeline visualization
              </CardDescription>
              <div className="space-y-1.5">
                <div className="flex items-center gap-1.5 text-xs text-gray-600">
                  <CheckCircle2 className="size-3 text-green-600 flex-shrink-0" />
                  <span>Rent Increment System</span>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-gray-600">
                  <CheckCircle2 className="size-3 text-green-600 flex-shrink-0" />
                  <span>Timeline Chart Visualization</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Document Management */}
          <Card className="border-amber-200 hover:border-amber-400 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
            <CardHeader className="bg-gradient-to-br from-amber-50 to-amber-100 py-3">
              <div className="flex items-center gap-2">
                <div className="p-2 bg-amber-600 rounded-lg shadow-md">
                  <FileText className="size-5 text-white" />
                </div>
                <CardTitle className="text-amber-900 text-sm">Document Management</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="pt-3 pb-3">
              <CardDescription className="text-xs mb-3">
                Store and manage occupation certificates, construction permits, and property documents 
                with media panel integration
              </CardDescription>
              <div className="space-y-1.5">
                <div className="flex items-center gap-1.5 text-xs text-gray-600">
                  <CheckCircle2 className="size-3 text-green-600 flex-shrink-0" />
                  <span>Media Panel Integration</span>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-gray-600">
                  <CheckCircle2 className="size-3 text-green-600 flex-shrink-0" />
                  <span>Certificate Management</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Reassessment */}
          <Card className="border-rose-200 hover:border-rose-400 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
            <CardHeader className="bg-gradient-to-br from-rose-50 to-rose-100 py-3">
              <div className="flex items-center gap-2">
                <div className="p-2 bg-rose-600 rounded-lg shadow-md">
                  <MapPin className="size-5 text-white" />
                </div>
                <CardTitle className="text-rose-900 text-sm">Reassessment</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="pt-3 pb-3">
              <CardDescription className="text-xs mb-3">
                Property reassessment with area increase tracking, old vs new comparison, 
                and change history management
              </CardDescription>
              <div className="space-y-1.5">
                <div className="flex items-center gap-1.5 text-xs text-gray-600">
                  <CheckCircle2 className="size-3 text-green-600 flex-shrink-0" />
                  <span>Area Splitting & Comparison</span>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-gray-600">
                  <CheckCircle2 className="size-3 text-green-600 flex-shrink-0" />
                  <span>Change History Tracking</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Key Features Section */}
        <Card className="border-2 border-blue-300 bg-gradient-to-br from-white to-blue-50 mb-6 shadow-lg">
          <CardHeader className="py-3">
            <CardTitle className="text-center text-blue-900 text-sm">Platform Capabilities</CardTitle>
          </CardHeader>
          <CardContent className="py-3">
            <div className="grid grid-cols-4 gap-4">
              <div className="text-center">
                <div className="text-blue-600 mb-1 text-sm">6 Main Modules</div>
                <p className="text-xs text-gray-600">Integrated workflow system</p>
              </div>
              <div className="text-center">
                <div className="text-indigo-600 mb-1 text-sm">Inline Editing</div>
                <p className="text-xs text-gray-600">Real-time data updates</p>
              </div>
              <div className="text-center">
                <div className="text-purple-600 mb-1 text-sm">Smart Actions</div>
                <p className="text-xs text-gray-600">Context-aware operations</p>
              </div>
              <div className="text-center">
                <div className="text-emerald-600 mb-1 text-sm">Premium UX</div>
                <p className="text-xs text-gray-600">Smooth animations</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* CTA Section */}
        <div className="text-center">
          <Card className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 border-none shadow-2xl">
            <CardContent className="py-8">
              <h2 className="text-white mb-3">Start Managing Properties</h2>
              <p className="text-blue-100 mb-6 max-w-2xl mx-auto text-sm">
                Access the comprehensive asset management system to search for properties, 
                manage floor details, and handle all property-related operations efficiently
              </p>
              <Button 
                onClick={onEnter}
                size="lg"
                className="bg-white text-blue-600 hover:bg-blue-50 hover:scale-105 transition-all duration-300 shadow-xl px-8 py-5"
              >
                <span className="mr-2">Enter Asset Management System</span>
                <ArrowRight className="size-5" />
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Footer */}
      <div className="text-center py-4 text-xs text-gray-500 bg-gradient-to-r from-slate-50 to-slate-100 border-t">
        <p>© 2024 Municipal Corporation of Greater Mumbai. All rights reserved.</p>
        <p className="mt-1">Built with compliance to official MCGM Capital Value calculation rules</p>
      </div>
    </div>
  );
}