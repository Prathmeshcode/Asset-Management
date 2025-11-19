import React from "react";
import { User, LogOut, Settings, Menu, ArrowLeft } from "lucide-react";
import tmcLogo from "figma:asset/c567577dbf7e2b1f479720e2e5753cc2bdf6bc4e.png";
import { Button } from "./ui/button";

interface MasterDashboardHeaderProps {
    onBack?: () => void;
}

function MasterDashboardHeader({ onBack }: MasterDashboardHeaderProps) {
    // User details - in a real app, these would come from auth/context
    const userName = "Rajesh Kumar";
    const userId = "TMC2024001";
    const department ="Muncipal Asset Department";

    return (
        <header className="fixed top-0 inset-x-0 z-40 animate-header-slide-down">
            {/* Animated Background with Gradient */}
            <div className="relative h-20 bg-gradient-to-r from-slate-800 via-slate-700 to-slate-800 animate-gradient-flow overflow-hidden shadow-2xl">
                
                {/* Animated Border Bottom */}
                <div className="absolute bottom-0 left-0 right-0 h-1 animate-border-flow"></div>
                
                {/* Floating Particles Background */}
                <div className="absolute inset-0 overflow-hidden opacity-30">
                    {/* Particle 1 */}
                    <div className="absolute top-4 left-[10%] w-16 h-16 bg-orange-400 rounded-full blur-xl animate-particle-float"></div>
                    {/* Particle 2 */}
                    <div className="absolute top-8 left-[30%] w-12 h-12 bg-blue-400 rounded-full blur-xl animate-particle-float-slow" style={{ animationDelay: '1s' }}></div>
                    {/* Particle 3 */}
                    <div className="absolute top-6 right-[25%] w-20 h-20 bg-purple-400 rounded-full blur-xl animate-particle-float" style={{ animationDelay: '2s' }}></div>
                    {/* Particle 4 */}
                    <div className="absolute top-10 right-[10%] w-14 h-14 bg-pink-400 rounded-full blur-xl animate-particle-float-slow" style={{ animationDelay: '0.5s' }}></div>
                    
                    {/* Geometric Shapes */}
                    <div className="absolute top-2 left-[50%] w-24 h-24 border-2 border-white/20 rotate-45 animate-particle-float-slow"></div>
                    <div className="absolute top-4 left-[70%] w-16 h-16 border-2 border-orange-300/20 rounded-full animate-particle-float"></div>
                </div>
                
                {/* Main Header Content */}
                <div className="relative h-full max-w-full px-6 flex items-center justify-between">
                    
                    {/* Left Section - Logo & Title */}
                    <div className="flex items-center gap-6 animate-slide-in-left">
                        {/* Back Button */}
                        {onBack && (
                            <Button
                                variant="ghost"
                                size="sm"
                                onClick={onBack}
                                className="h-12 w-12 p-0 bg-gradient-to-br from-white/20 to-white/10 hover:from-white/30 hover:to-white/20 border-2 border-white/40 backdrop-blur-sm rounded-xl transition-all duration-300 hover:scale-110 shadow-2xl group"
                                title="Back to Asset Search"
                            >
                                <ArrowLeft className="w-6 h-6 text-white group-hover:text-orange-300 transition-colors" />
                            </Button>
                        )}
                        
                        {/* Logo with Glow Effect */}
                        <div className="relative group">
                            <div className="absolute inset-0 bg-gradient-to-r from-orange-500 to-yellow-500 rounded-full blur-lg opacity-50 group-hover:opacity-75 transition-opacity duration-300"></div>
                            <div className="relative flex items-center justify-center w-16 h-16 bg-white rounded-full shadow-2xl ring-4 ring-white/30 animate-logo-rotate">
                                <img
                                    src={tmcLogo}
                                    alt="TMC Logo"
                                    className="h-14 w-14 object-contain"
                                />
                            </div>
                        </div>
                        
                        {/* Title Section with Glassmorphism */}
                        <div className="flex flex-col">
                            <h1 
                                className="text-3xl text-white tracking-wide animate-title-glow" 
                                style={{ 
                                    fontFamily: 'Georgia, "Times New Roman", serif', 
                                    fontWeight: 700,
                                    letterSpacing: '0.5px'
                                }}
                            >
                                Thane Municipal Corporation
                            </h1>
                            <div className="flex items-center gap-3 mt-1">
                                <span className="text-xs text-blue-200">{department}</span>
                                <div className="h-3 w-px bg-orange-300/50"></div>
                              <p className="text-xs text-orange-300" style={{ fontFamily: 'Arial, sans-serif' }}>
                                Asset Management System
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Right Section - User Profile */}
                    <div className="flex items-center gap-4 animate-slide-in-right">
                        
                        {/* User Profile Card */}
                        <div className="flex items-center gap-3 bg-gradient-to-br from-white/15 to-white/5 backdrop-blur-md px-4 py-2.5 rounded-xl border border-white/30 shadow-2xl transition-all duration-300 hover:bg-white/20 hover:scale-105">
                            {/* User Avatar with Gradient Ring */}
                            <div className="relative">
                                <div className="absolute inset-0 bg-gradient-to-r from-orange-400 to-pink-500 rounded-full blur-sm opacity-75"></div>
                                <div className="relative flex items-center justify-center w-11 h-11 rounded-full bg-gradient-to-br from-orange-500 to-pink-600 shadow-lg ring-2 ring-white/50">
                                    <User className="w-5 h-5 text-white" />
                                </div>
                            </div>
                            
                            {/* User Details */}
                            <div className="flex flex-col">
                                <span className="text-sm text-white leading-tight">{userName}</span>
                                <span className="text-xs text-blue-200 leading-tight">ID: {userId}</span>
                            </div>
                            
                            {/* Action Buttons */}
                            <div className="flex items-center gap-1 ml-2 pl-3 border-l border-white/30">
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    className="h-8 w-8 p-0 hover:bg-white/20 rounded-full transition-all duration-300 hover:scale-110"
                                    title="Settings"
                                >
                                    <Settings className="w-4 h-4 text-white" />
                                </Button>
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    className="h-8 w-8 p-0 hover:bg-red-500/30 rounded-full transition-all duration-300 hover:scale-110"
                                    title="Logout"
                                >
                                    <LogOut className="w-4 h-4 text-white" />
                                </Button>
                            </div>
                        </div>
                        
                        {/* Mobile Menu */}
                        <Button
                            variant="ghost"
                            size="sm"
                            className="xl:hidden h-11 w-11 p-0 bg-white/10 hover:bg-white/20 border border-white/20 backdrop-blur-sm rounded-full transition-all duration-300 hover:scale-110"
                        >
                            <Menu className="w-5 h-5 text-white" />
                        </Button>
                    </div>
                </div>
                
                {/* Bottom Accent Line */}
                <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/50 to-transparent"></div>
            </div>
        </header>
    );
}

export default React.memo(MasterDashboardHeader);