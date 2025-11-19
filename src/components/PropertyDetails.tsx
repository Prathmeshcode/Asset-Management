import React, { useState, useEffect, useRef, useCallback } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Button } from "./ui/button";
import { Checkbox } from "./ui/checkbox";
import { Switch } from "./ui/switch";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { Calendar as CalendarComponent } from "./ui/calendar";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "./ui/dialog";
import { format } from "date-fns";
import { Building2, FileText, UserCheck, Users, Percent, FileCheck, Calendar, Mail, Phone, User, Upload, Award, Eye, X, Languages, MessageCircle } from "lucide-react";
import DiscountData from "./DiscountData";

interface PropertyDetailsProps {
  forceActiveTab?: string;
  onFilterChange?: (wardNo: string, propertyNo: string) => void;
  sharedLanguage?: 'english' | 'marathi';
  onPropertyHolderNameChange?: (englishName: string, marathiName: string) => void;
}

type PropertyDetailsData = {
  division: string;
  wardNo: string;
  blockNo: string;
  propertyNo: string;
  partitionNo: string;
  upicId: string;
  taxZoneNo: string;
  subZoneNo: string;
  surveyNo: string;
  plotNo: string;
  propertyDescription: string;
  plotArea: string;
  totalCarpetArea: string;
  buildupArea: string;
};

type OldDetailsData = {
  oldWardNo: string;
  oldPropertyNo: string;
  oldPartitionNo: string;
  oldPropertyTax: string;
  oldEducationTax: string;
  oldTotalTax: string;
  oldAssessmentYear: string;
  oldPropertyDescription: string;
  oldConstructionType: string;
  oldUse: string;
  oldArea: string;
};

type KYCDetailsData = {
  ownerType: string;
  title: string;
  propertyHolderName: string;
  propertyHolderNameMarathi: string;
  occupierName: string;
  occupierNameMarathi: string;
  aadharCardNo: string;
  mobileNumber: string;
  email: string;
  shopName: string;
  address: string;
  wingNo: string;
  flatNo: string;
  shopNo: string;
  landmark: string;
  pinCode: string;
};

type SocietyDetailsData = {
  buildingSocietyName: string;
  buildingSocietyNameMarathi: string;
  builderName: string;
  builderNameMarathi: string;
  landOwner: string;
  secretaryName: string;
  secretaryNameMarathi: string;
  secretaryMobileNo: string;
  societyEmail: string;
  ocDate: string;
  ocNumber: string;
  societyAddress: string;
  societyAddressMarathi: string;
};

type BuildingPermissionData = {
  completionCertificate: boolean;
  completionCertificateNumber: string;
  completionCertificateDate: string;
  completionCertificateDoc: string;
  completionCertificateDocData: string;
  completionCertificateDocType: string;
  
  occupancyCertificate: boolean;
  occupancyCertificateNumber: string;
  occupancyCertificateDate: string;
  occupancyCertificateDoc: string;
  occupancyCertificateDocData: string;
  occupancyCertificateDocType: string;
  
  possessionCertificate: boolean;
  possessionCertificateNumber: string;
  possessionCertificateDate: string;
  possessionCertificateDoc: string;
  possessionCertificateDocData: string;
  possessionCertificateDocType: string;
  
  index2: boolean;
  index2Number: string;
  index2Date: string;
  index2Doc: string;
  index2DocData: string;
  index2DocType: string;
  
  electricBill: boolean;
  electricBillNumber: string;
  electricBillDate: string;
  electricBillDoc: string;
  electricBillDocData: string;
  electricBillDocType: string;
};

const initialData: PropertyDetailsData = {
  division: "Central",
  wardNo: "15",
  blockNo: "B-12",
  propertyNo: "2024/1234",
  partitionNo: "A1",
  upicId: "UPIC2024001234",
  taxZoneNo: "Z-03",
  subZoneNo: "SZ-12",
  surveyNo: "45/2B",
  plotNo: "Plot-156",
  propertyDescription: "Residential",
  plotArea: "1500",
  totalCarpetArea: "1200",
  buildupArea: "1350"
};

const initialOldDetailsData: OldDetailsData = {
  oldWardNo: "12",
  oldPropertyNo: "2018/5678",
  oldPartitionNo: "B2",
  oldPropertyTax: "45,000",
  oldEducationTax: "5,000",
  oldTotalTax: "50,000",
  oldAssessmentYear: "2018-19",
  oldPropertyDescription: "Residential Building",
  oldConstructionType: "RCC",
  oldUse: "Residential",
  oldArea: "1200"
};

const initialKYCDetailsData: KYCDetailsData = {
  ownerType: "Self",
  title: "Mr/श्री",
  propertyHolderName: "Rajesh Kumar Sharma",
  propertyHolderNameMarathi: "राजेश कुमार शर्मा",
  occupierName: "Priya Sharma",
  occupierNameMarathi: "प्रिया शर्मा",
  aadharCardNo: "123456789012",
  mobileNumber: "9876543210",
  email: "rajesh.sharma@email.com",
  shopName: "Kumar General Store",
  address: "304, Wing B, Sunrise Apartments, MG Road",
  wingNo: "B",
  flatNo: "304",
  shopNo: "12",
  landmark: "Near City Mall",
  pinCode: "400001"
};

const initialSocietyDetailsData: SocietyDetailsData = {
  buildingSocietyName: "Sunrise Apartment Cooperative Society",
  buildingSocietyNameMarathi: "सनराईझ अपार्टमेंट सहकारी सोसायटी",
  builderName: "ABC Constructions Pvt Ltd",
  builderNameMarathi: "एबीसी कन्स्ट्रक्शन प्रा. लि.",
  landOwner: "Mumbai Development Authority",
  secretaryName: "Amit Patel",
  secretaryNameMarathi: "अमित पटेल",
  secretaryMobileNo: "9123456789",
  societyEmail: "secretary@sunriseapts.com",
  ocDate: "15-06-2020",
  ocNumber: "OC/2020/1234",
  societyAddress: "MG Road, Andheri West, Mumbai",
  societyAddressMarathi: "एमजी रोड, अंधेरी पश्चिम, मुंबई"
};

const initialBuildingPermissionData: BuildingPermissionData = {
  completionCertificate: true,
  completionCertificateNumber: "CC/2020/567",
  completionCertificateDate: "10/05/2020",
  completionCertificateDoc: "",
  completionCertificateDocData: "",
  completionCertificateDocType: "",
  
  occupancyCertificate: true,
  occupancyCertificateNumber: "OC/2020/1234",
  occupancyCertificateDate: "15/06/2020",
  occupancyCertificateDoc: "",
  occupancyCertificateDocData: "",
  occupancyCertificateDocType: "",
  
  possessionCertificate: false,
  possessionCertificateNumber: "",
  possessionCertificateDate: "",
  possessionCertificateDoc: "",
  possessionCertificateDocData: "",
  possessionCertificateDocType: "",
  
  index2: true,
  index2Number: "IDX2/2020/890",
  index2Date: "20/06/2020",
  index2Doc: "",
  index2DocData: "",
  index2DocType: "",
  
  electricBill: true,
  electricBillNumber: "EB/2024/4567",
  electricBillDate: "25/10/2024",
  electricBillDoc: "",
  electricBillDocData: "",
  electricBillDocType: ""
};

// Wing-specific society details data
const wingSpecificSocietyData: Record<string, SocietyDetailsData> = {
  "All": {
    buildingSocietyName: "Sunrise Apartment Cooperative Society",
    buildingSocietyNameMarathi: "सनराईझ अपार्टमेंट सहकारी सोसायटी",
    builderName: "ABC Constructions Pvt Ltd",
    builderNameMarathi: "एबीसी कन्स्ट्रक्शन प्रा. लि.",
    landOwner: "Mumbai Development Authority",
    secretaryName: "Amit Patel",
    secretaryNameMarathi: "अमित पटेल",
    secretaryMobileNo: "9123456789",
    societyEmail: "secretary@sunriseapts.com",
    ocDate: "15-06-2020",
    ocNumber: "OC/2020/1234",
    societyAddress: "MG Road, Andheri West, Mumbai",
    societyAddressMarathi: "एमजी रोड, अंधेरी पश्चिम, मुंबई"
  },
  "Wing A": {
    buildingSocietyName: "Sunrise Apartment - Wing A",
    buildingSocietyNameMarathi: "सनराईझ अपार्टमेंट - विंग ए",
    builderName: "ABC Constructions Pvt Ltd",
    builderNameMarathi: "एबीसी कन्स्ट्रक्शन प्रा. लि.",
    landOwner: "Mumbai Development Authority",
    secretaryName: "Rajesh Kumar",
    secretaryNameMarathi: "राजेश कुमार",
    secretaryMobileNo: "9876543210",
    societyEmail: "winga@sunriseapts.com",
    ocDate: "15-06-2020",
    ocNumber: "OC/2020/1234-A",
    societyAddress: "Wing A, MG Road, Andheri West, Mumbai",
    societyAddressMarathi: "विंग ए, एमजी रोड, अंधेरी पश्चिम, मुंबई"
  },
  "Wing B": {
    buildingSocietyName: "Sunrise Apartment - Wing B",
    buildingSocietyNameMarathi: "सनराईझ अपार्टमेंट - विंग बी",
    builderName: "ABC Constructions Pvt Ltd",
    builderNameMarathi: "एबीसी कन्स्ट्रक्शन प्रा. लि.",
    landOwner: "Mumbai Development Authority",
    secretaryName: "Priya Sharma",
    secretaryNameMarathi: "प्रिया शर्मा",
    secretaryMobileNo: "9765432109",
    societyEmail: "wingb@sunriseapts.com",
    ocDate: "20-07-2020",
    ocNumber: "OC/2020/1234-B",
    societyAddress: "Wing B, MG Road, Andheri West, Mumbai",
    societyAddressMarathi: "विंग बी, एमजी रोड, अंधेरी पश्चिम, मुंबई"
  },
  "Wing C": {
    buildingSocietyName: "Sunrise Apartment - Wing C",
    buildingSocietyNameMarathi: "सनराईझ अपार्टमेंट - विंग सी",
    builderName: "ABC Constructions Pvt Ltd",
    builderNameMarathi: "एबीसी कन्स्ट्रक्शन प्रा. लि.",
    landOwner: "Mumbai Development Authority",
    secretaryName: "Suresh Mehta",
    secretaryNameMarathi: "सुरेश मेहता",
    secretaryMobileNo: "9654321098",
    societyEmail: "wingc@sunriseapts.com",
    ocDate: "25-08-2020",
    ocNumber: "OC/2020/1234-C",
    societyAddress: "Wing C, MG Road, Andheri West, Mumbai",
    societyAddressMarathi: "विंग सी, एमजी रोड, अंधेरी पश्चिम, मुंबई"
  },
  "Wing D": {
    buildingSocietyName: "Sunrise Apartment - Wing D",
    buildingSocietyNameMarathi: "सनराईझ अपार्टमेंट - विंग डी",
    builderName: "ABC Constructions Pvt Ltd",
    builderNameMarathi: "एबीसी कन्स्ट्रक्शन प्रा. लि.",
    landOwner: "Mumbai Development Authority",
    secretaryName: "Anjali Desai",
    secretaryNameMarathi: "अंजली देसाई",
    secretaryMobileNo: "9543210987",
    societyEmail: "wingd@sunriseapts.com",
    ocDate: "10-09-2020",
    ocNumber: "OC/2020/1234-D",
    societyAddress: "Wing D, MG Road, Andheri West, Mumbai",
    societyAddressMarathi: "विंग डी, एमजी रोड, अंधेरी पश्चिम, मुंबई"
  },
  "Wing E": {
    buildingSocietyName: "Sunrise Apartment - Wing E",
    buildingSocietyNameMarathi: "सनराईझ अपार्टमेंट - विंग ई",
    builderName: "ABC Constructions Pvt Ltd",
    builderNameMarathi: "एबीसी कन्स्ट्रक्शन प्रा. लि.",
    landOwner: "Mumbai Development Authority",
    secretaryName: "Vikram Singh",
    secretaryNameMarathi: "विक्रम सिंह",
    secretaryMobileNo: "9432109876",
    societyEmail: "winge@sunriseapts.com",
    ocDate: "15-10-2020",
    ocNumber: "OC/2020/1234-E",
    societyAddress: "Wing E, MG Road, Andheri West, Mumbai",
    societyAddressMarathi: "विंग ई, एमजी रोड, अंधेरी पश्चिम, मुंबई"
  }
};

function PropertyDetails({ forceActiveTab, onFilterChange, sharedLanguage, onPropertyHolderNameChange }: PropertyDetailsProps = { forceActiveTab: undefined }) {
  const [data, setData] = useState<PropertyDetailsData>(initialData);
  const [oldDetailsData, setOldDetailsData] = useState<OldDetailsData>(initialOldDetailsData);
  const [kycDetailsData, setKycDetailsData] = useState<KYCDetailsData>(initialKYCDetailsData);
  const [societyDetailsData, setSocietyDetailsData] = useState<SocietyDetailsData>(initialSocietyDetailsData);
  const [buildingPermissionData, setBuildingPermissionData] = useState<BuildingPermissionData>(initialBuildingPermissionData);
  const [activeTab, setActiveTab] = useState("propertydetails");
  
  // Document viewer state
  const [documentViewerOpen, setDocumentViewerOpen] = useState(false);
  const [currentDocument, setCurrentDocument] = useState<{
    name: string;
    data: string;
    type: string;
  } | null>(null);
  
  // Apartment-specific states
  const [selectedWing, setSelectedWing] = useState<string>("All");
  const [totalPropertyCount, setTotalPropertyCount] = useState<number>(230);
  
  // Old Floor Information Form State
  const [oldFloorFormData, setOldFloorFormData] = useState({
    floor: "",
    year: "",
    constructionType: "",
    typeOfUse: "",
    carpetAreaSqFt: "",
    autoCalculate: "auto",
    registration: false
  });
  
  // Old Floor Information Table Data
  const [oldFloorTableData, setOldFloorTableData] = useState<Array<{
    floor: string;
    year: string;
    constructionType: string;
    typeOfUse: string;
    carpetAreaSqFt: string;
    carpetAreaSqMtr: string;
    registration: string;
  }>>([]);
  
  // Toggle visibility for Old Floor Information section
  const [showOldFloorInfo, setShowOldFloorInfo] = useState(false);
  
  // Language toggle states for name fields
  const [propertyHolderLang, setPropertyHolderLang] = useState<'english' | 'marathi'>('english');
  const [occupierLang, setOccupierLang] = useState<'english' | 'marathi'>('english');
  
  // Language toggle states for Society Details fields
  const [builderNameLang, setBuilderNameLang] = useState<'english' | 'marathi'>('marathi');
  const [buildingSocietyNameLang, setBuildingSocietyNameLang] = useState<'english' | 'marathi'>('marathi');
  const [secretaryNameLang, setSecretaryNameLang] = useState<'english' | 'marathi'>('marathi');
  const [societyAddressLang, setSocietyAddressLang] = useState<'english' | 'marathi'>('marathi');
  
  // Sync language states with shared language from App
  useEffect(() => {
    if (sharedLanguage) {
      // Update KYC Details languages
      setPropertyHolderLang(sharedLanguage);
      setOccupierLang(sharedLanguage);
      // Update Society Details languages
      setBuilderNameLang(sharedLanguage);
      setBuildingSocietyNameLang(sharedLanguage);
      setSecretaryNameLang(sharedLanguage);
      setSocietyAddressLang(sharedLanguage);
    }
  }, [sharedLanguage]);
  
  // Refs for keyboard navigation
  const propertyDetailsInputs = useRef<(HTMLInputElement | null)[]>([]);
  const oldDetailsInputs = useRef<(HTMLInputElement | null)[]>([]);
  const kycDetailsInputs = useRef<(HTMLInputElement | null)[]>([]);
  const societyDetailsInputs = useRef<(HTMLInputElement | null)[]>([]);
  
  // Tab order for navigation
  const tabOrder = ["propertydetails", "kycdetails", "societydetails", "buildingpermission", "discountdata", "oldtabdetails"];

  // Auto-navigate to Society Details when forced from parent (triggered when Apartment tab is selected)
  useEffect(() => {
    if (forceActiveTab) {
      setActiveTab(forceActiveTab);
    }
  }, [forceActiveTab]);
  
  // Check if we're in apartment mode
  const isApartmentMode = forceActiveTab === "societydetails";
  
  // Notify parent when wardNo or propertyNo changes for dynamic filtering
  useEffect(() => {
    if (onFilterChange) {
      onFilterChange(data.wardNo, data.propertyNo);
    }
  }, [data.wardNo, data.propertyNo, onFilterChange]);

  // Update society details and total property count when wing selection changes
  useEffect(() => {
    // Update society details based on selected wing
    if (wingSpecificSocietyData[selectedWing]) {
      setSocietyDetailsData(wingSpecificSocietyData[selectedWing]);
    }
    
    // Update total property count based on selected wing
    const propertyCountMap: Record<string, number> = {
      "All": 230,
      "Wing A": 50,
      "Wing B": 45,
      "Wing C": 45,
      "Wing D": 50,
      "Wing E": 40
    };
    
    setTotalPropertyCount(propertyCountMap[selectedWing] || 230);
  }, [selectedWing]);

  // English to Marathi (Devanagari) transliteration function
  const transliterateToMarathi = (englishText: string): string => {
    if (!englishText) return '';
    
    // Character mapping for English to Devanagari
    const charMap: Record<string, string> = {
      // Consonants with vowel combinations
      'ksh': 'क्ष', 'tra': 'त्र', 'gya': 'ज्ञ', 'shr': 'श्र',
      // Aspirated consonants
      'kha': 'ख', 'gha': 'घ', 'cha': 'च', 'chha': 'छ', 'jha': 'झ',
      'tha': 'थ', 'dha': 'ध', 'pha': 'फ', 'bha': 'भ',
      // Basic consonants with 'a'
      'ka': 'क', 'ga': 'ग', 'ja': 'ज', 'ta': 'त', 'da': 'द',
      'na': 'न', 'pa': 'प', 'ba': 'ब', 'ma': 'म', 'ya': 'य',
      'ra': 'र', 'la': 'ल', 'va': 'व', 'wa': 'व', 'sa': 'स', 'ha': 'ह',
      'sha': 'श', 'shha': 'ष',
      // Standalone consonants
      'k': 'क', 'g': 'ग', 'j': 'ज', 't': 'त', 'd': 'द',
      'n': 'न', 'p': 'प', 'b': 'ब', 'm': 'म', 'y': 'य',
      'r': 'र', 'l': 'ल', 'v': 'व', 'w': 'व', 's': 'स', 'h': 'ह',
      'kh': 'ख', 'gh': 'घ', 'ch': 'च', 'jh': 'झ',
      'th': 'थ', 'dh': 'ध', 'ph': 'फ', 'bh': 'भ', 'sh': 'श',
      // Vowels
      'aa': 'आ', 'ee': 'ई', 'oo': 'ऊ', 'ai': 'ऐ', 'au': 'औ',
      'a': 'अ', 'i': 'इ', 'u': 'उ', 'e': 'ए', 'o': 'ओ'
    };
    
    // Common Indian name patterns
    const namePatterns: Record<string, string> = {
      'rajesh': 'राजेश', 'kumar': 'कुमार', 'sharma': 'शर्मा',
      'priya': 'प्रिया', 'amit': 'अमित', 'raj': 'राज',
      'vijay': 'विजय', 'ajay': 'अजय', 'suresh': 'सुरेश',
      'ramesh': 'रमेश', 'mahesh': 'महेश', 'dinesh': 'दिनेश',
      'patel': 'पटेल', 'singh': 'सिंह', 'verma': 'वर्मा',
      'gupta': 'गुप्ता', 'yadav': 'यादव', 'jain': 'जैन',
      'reddy': 'रेड्डी', 'nair': 'नायर', 'iyer': 'अय्यर'
    };
    
    const words = englishText.trim().split(/\s+/);
    const result: string[] = [];
    
    for (let word of words) {
      const lowerWord = word.toLowerCase();
      
      // Check if it's a common name pattern
      if (namePatterns[lowerWord]) {
        result.push(namePatterns[lowerWord]);
        continue;
      }
      
      // Transliterate character by character
      let marathiWord = '';
      let i = 0;
      
      while (i < lowerWord.length) {
        let matched = false;
        
        // Try matching from longest to shortest (4, 3, 2, 1 chars)
        for (let len = 4; len >= 1; len--) {
          const substr = lowerWord.substring(i, i + len);
          if (charMap[substr]) {
            marathiWord += charMap[substr];
            i += len;
            matched = true;
            break;
          }
        }
        
        if (!matched) {
          // Keep original character if no match
          i++;
        }
      }
      
      if (marathiWord) {
        result.push(marathiWord);
      }
    }
    
    return result.join(' ');
  };

  const handleFieldChange = (field: keyof PropertyDetailsData, value: string) => {
    setData(prev => ({ ...prev, [field]: value }));
  };

  const handleOldDetailsFieldChange = (field: keyof OldDetailsData, value: string) => {
    setOldDetailsData(prev => ({ ...prev, [field]: value }));
  };

  const handleKYCDetailsFieldChange = (field: keyof KYCDetailsData, value: string) => {
    setKycDetailsData(prev => ({ ...prev, [field]: value }));
    
    // Auto-transliterate property holder name to Marathi
    if (field === 'propertyHolderName' && value) {
      const marathiName = transliterateToMarathi(value);
      setKycDetailsData(prev => ({ ...prev, propertyHolderNameMarathi: marathiName }));
      // Notify parent component with both English and Marathi names
      onPropertyHolderNameChange?.(value, marathiName);
    } else if (field === 'propertyHolderName') {
      // Empty value case
      onPropertyHolderNameChange?.(value, '');
    }
    
    // Auto-transliterate occupier name to Marathi
    if (field === 'occupierName' && value) {
      const marathiName = transliterateToMarathi(value);
      setKycDetailsData(prev => ({ ...prev, occupierNameMarathi: marathiName }));
    }
  };

  // Toggle language for property holder name
  const togglePropertyHolderLanguage = () => {
    setPropertyHolderLang(prev => prev === 'english' ? 'marathi' : 'english');
  };
  
  // Toggle language for occupier name
  const toggleOccupierLanguage = () => {
    setOccupierLang(prev => prev === 'english' ? 'marathi' : 'english');
  };

  // Toggle language functions for Society Details
  const toggleBuilderNameLanguage = () => {
    setBuilderNameLang(prev => prev === 'english' ? 'marathi' : 'english');
  };

  const toggleBuildingSocietyNameLanguage = () => {
    setBuildingSocietyNameLang(prev => prev === 'english' ? 'marathi' : 'english');
  };

  const toggleSecretaryNameLanguage = () => {
    setSecretaryNameLang(prev => prev === 'english' ? 'marathi' : 'english');
  };

  const toggleSocietyAddressLanguage = () => {
    setSocietyAddressLang(prev => prev === 'english' ? 'marathi' : 'english');
  };

  // Toggle all Society Details fields to same language
  const toggleAllSocietyDetailsLanguage = () => {
    const newLang = builderNameLang === 'english' ? 'marathi' : 'english';
    setBuilderNameLang(newLang);
    setBuildingSocietyNameLang(newLang);
    setSecretaryNameLang(newLang);
    setSocietyAddressLang(newLang);
  };

  const handleSocietyDetailsFieldChange = (field: keyof SocietyDetailsData, value: string) => {
    setSocietyDetailsData(prev => ({ ...prev, [field]: value }));
  };

  const handleBuildingPermissionFieldChange = (field: keyof BuildingPermissionData, value: string | boolean) => {
    setBuildingPermissionData(prev => ({ ...prev, [field]: value }));
  };

  const handleFileUpload = (field: keyof BuildingPermissionData, event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      // Read file as data URL for preview
      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result as string;
        const dataField = `${field}Data` as keyof BuildingPermissionData;
        const typeField = `${field}Type` as keyof BuildingPermissionData;
        
        setBuildingPermissionData(prev => ({ 
          ...prev, 
          [field]: file.name,
          [dataField]: result,
          [typeField]: file.type
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleViewDocument = (docName: string, docData: string, docType: string) => {
    if (docData) {
      setCurrentDocument({
        name: docName,
        data: docData,
        type: docType
      });
      setDocumentViewerOpen(true);
    }
  };
  
  // Handler for adding old floor data to table
  const handleAddOldFloorData = () => {
    // Validate required fields
    if (!oldFloorFormData.floor || !oldFloorFormData.year || !oldFloorFormData.constructionType || 
        !oldFloorFormData.typeOfUse || !oldFloorFormData.carpetAreaSqFt) {
      alert("Please fill all required fields");
      return;
    }
    
    // Calculate carpet area in square meters (1 sq ft = 0.092903 sq mtr)
    const sqFt = parseFloat(oldFloorFormData.carpetAreaSqFt);
    const sqMtr = oldFloorFormData.autoCalculate === "auto" 
      ? (sqFt * 0.092903).toFixed(2) 
      : oldFloorFormData.carpetAreaSqFt;
    
    // Create new row
    const newRow = {
      floor: oldFloorFormData.floor,
      year: oldFloorFormData.year,
      constructionType: oldFloorFormData.constructionType,
      typeOfUse: oldFloorFormData.typeOfUse,
      carpetAreaSqFt: oldFloorFormData.carpetAreaSqFt,
      carpetAreaSqMtr: sqMtr,
      registration: oldFloorFormData.registration ? "Yes" : "No"
    };
    
    // Add to table
    setOldFloorTableData(prev => [...prev, newRow]);
    
    // Reset form
    setOldFloorFormData({
      floor: "",
      year: "",
      constructionType: "",
      typeOfUse: "",
      carpetAreaSqFt: "",
      autoCalculate: "auto",
      registration: false
    });
  };
  
  // Keyboard navigation helper functions
  const handleKeyDown = useCallback((e: React.KeyboardEvent<HTMLInputElement>, currentIndex: number, inputsRef: React.MutableRefObject<(HTMLInputElement | null)[]>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      // Move to next input in current section
      const nextIndex = currentIndex + 1;
      if (nextIndex < inputsRef.current.length && inputsRef.current[nextIndex]) {
        inputsRef.current[nextIndex]?.focus();
      } else {
        // At end of section, move to next tab
        const currentTabIndex = tabOrder.indexOf(activeTab);
        if (currentTabIndex < tabOrder.length - 1) {
          setActiveTab(tabOrder[currentTabIndex + 1]);
          // Focus will be set by useEffect when tab changes
        }
      }
    } else if (e.key === 'Tab' && !e.shiftKey) {
      // Check if we're at the last input in current section
      const lastIndex = inputsRef.current.length - 1;
      if (currentIndex === lastIndex) {
        e.preventDefault();
        const currentTabIndex = tabOrder.indexOf(activeTab);
        if (currentTabIndex < tabOrder.length - 1) {
          setActiveTab(tabOrder[currentTabIndex + 1]);
        }
      }
    } else if (e.key === 'Tab' && e.shiftKey) {
      // Shift+Tab to go to previous tab when at first input
      if (currentIndex === 0) {
        e.preventDefault();
        const currentTabIndex = tabOrder.indexOf(activeTab);
        if (currentTabIndex > 0) {
          setActiveTab(tabOrder[currentTabIndex - 1]);
        }
      }
    }
  }, [activeTab, tabOrder]);
  
  // Focus first input when tab changes
  useEffect(() => {
    const focusFirstInput = () => {
      let inputsToFocus: (HTMLInputElement | null)[] = [];
      switch (activeTab) {
        case 'propertydetails':
          inputsToFocus = propertyDetailsInputs.current;
          break;
        case 'oldtabdetails':
          inputsToFocus = oldDetailsInputs.current;
          break;
        case 'kycdetails':
          inputsToFocus = kycDetailsInputs.current;
          break;
        case 'societydetails':
          inputsToFocus = societyDetailsInputs.current;
          break;
      }
      
      // Small delay to ensure tab content is rendered
      setTimeout(() => {
        if (inputsToFocus[0]) {
          inputsToFocus[0].focus();
        }
      }, 100);
    };
    
    focusFirstInput();
  }, [activeTab]);

  return (
    <div className="bg-white rounded-lg shadow-lg border border-slate-200 overflow-hidden">
      {/* Navigation Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <div className="bg-gradient-to-r from-blue-800 to-blue-900">
          <TabsList className="w-full justify-start bg-transparent border-0 rounded-none h-auto p-0">
            <TabsTrigger 
              value="propertydetails"
              className="data-[state=active]:bg-white data-[state=active]:text-blue-900 data-[state=inactive]:text-white text-xs px-3 py-1 rounded-t-lg rounded-b-none border-0 data-[state=active]:shadow-none"
            >
              <Building2 className="w-3 h-3 mr-1" />
              Property Details
            </TabsTrigger>
            <TabsTrigger 
              value="kycdetails"
              className="data-[state=active]:bg-white data-[state=active]:text-blue-900 data-[state=inactive]:text-white text-xs px-3 py-1 rounded-t-lg rounded-b-none border-0 data-[state=active]:shadow-none"
            >
              <UserCheck className="w-3 h-3 mr-1" />
              KYC Details
            </TabsTrigger>
            <TabsTrigger 
              value="societydetails"
              className="data-[state=active]:bg-white data-[state=active]:text-blue-900 data-[state=inactive]:text-white text-xs px-3 py-1 rounded-t-lg rounded-b-none border-0 data-[state=active]:shadow-none"
            >
              <Users className="w-3 h-3 mr-1" />
              Society Details
            </TabsTrigger>
            <TabsTrigger 
              value="buildingpermission"
              className="data-[state=active]:bg-white data-[state=active]:text-blue-900 data-[state=inactive]:text-white text-xs px-3 py-1 rounded-t-lg rounded-b-none border-0 data-[state=active]:shadow-none"
            >
              <FileCheck className="w-3 h-3 mr-1" />
              Building Permission
            </TabsTrigger>
            <TabsTrigger 
              value="discountdata"
              className="data-[state=active]:bg-white data-[state=active]:text-blue-900 data-[state=inactive]:text-white text-xs px-3 py-1 rounded-t-lg rounded-b-none border-0 data-[state=active]:shadow-none"
            >
              <Percent className="w-3 h-3 mr-1" />
              Discount Data
            </TabsTrigger>
            <TabsTrigger 
              value="oldtabdetails"
              className="data-[state=active]:bg-white data-[state=active]:text-blue-900 data-[state=inactive]:text-white text-xs px-3 py-1 rounded-t-lg rounded-b-none border-0 data-[state=active]:shadow-none"
            >
              <FileText className="w-3 h-3 mr-1" />
              Old Details
            </TabsTrigger>
          </TabsList>
        </div>

        {/* Tab 1: Property Details Content */}
        <TabsContent value="propertydetails" className="mt-0">
          <div className="p-0.5">
            <div className="grid grid-cols-10 gap-0.5">
              {/* Row 1: Division, Ward No, Property No, Partition No, Property Description, Block No, Plot No */}
              <div className="col-span-2 border border-blue-200 rounded bg-gradient-to-br from-blue-50 to-blue-100 p-0.5 shadow-sm">
                <Label htmlFor="division" className="text-xs text-blue-800 mb-0 block">
                  <Building2 className="w-2.5 h-2.5 inline mr-0.5 text-blue-600" />
                  Division *
                </Label>
                <Input
                  ref={(el) => (propertyDetailsInputs.current[0] = el)}
                  id="division"
                  value={data.division}
                  onChange={(e) => handleFieldChange('division', e.target.value)}
                  onKeyDown={(e) => handleKeyDown(e, 0, propertyDetailsInputs)}
                  className="h-5 text-xs border-blue-300 bg-white"
                />
              </div>

              <div className="border border-blue-200 rounded bg-gradient-to-br from-blue-50 to-blue-100 p-0.5 shadow-sm">
                <Label htmlFor="wardNo" className="text-xs text-blue-800 mb-0 block">
                  <Building2 className="w-2.5 h-2.5 inline mr-0.5 text-blue-600" />
                  Ward No *
                </Label>
                <Input
                  ref={(el) => (propertyDetailsInputs.current[1] = el)}
                  id="wardNo"
                  value={data.wardNo}
                  onChange={(e) => handleFieldChange('wardNo', e.target.value)}
                  onKeyDown={(e) => handleKeyDown(e, 1, propertyDetailsInputs)}
                  className="h-5 text-xs border-blue-300 bg-white"
                />
              </div>

              <div className="border border-blue-200 rounded bg-gradient-to-br from-blue-50 to-blue-100 p-0.5 shadow-sm">
                <Label htmlFor="propertyNo" className="text-xs text-blue-800 mb-0 block">
                  <Building2 className="w-2.5 h-2.5 inline mr-0.5 text-blue-600" />
                  Property No *
                </Label>
                <Input
                  ref={(el) => (propertyDetailsInputs.current[2] = el)}
                  id="propertyNo"
                  value={data.propertyNo}
                  onChange={(e) => handleFieldChange('propertyNo', e.target.value)}
                  onKeyDown={(e) => handleKeyDown(e, 2, propertyDetailsInputs)}
                  className="h-5 text-xs border-blue-300 bg-white"
                />
              </div>

              <div className="border border-blue-200 rounded bg-gradient-to-br from-blue-50 to-blue-100 p-0.5 shadow-sm">
                <Label htmlFor="partitionNo" className="text-xs text-blue-800 mb-0 block">
                  <Building2 className="w-2.5 h-2.5 inline mr-0.5 text-blue-600" />
                  Partition No
                </Label>
                <Input
                  ref={(el) => (propertyDetailsInputs.current[3] = el)}
                  id="partitionNo"
                  value={data.partitionNo}
                  onChange={(e) => handleFieldChange('partitionNo', e.target.value)}
                  onKeyDown={(e) => handleKeyDown(e, 3, propertyDetailsInputs)}
                  className="h-5 text-xs border-blue-300 bg-white"
                />
              </div>

              <div className="col-span-3 border border-blue-200 rounded bg-gradient-to-br from-blue-50 to-blue-100 p-0.5 shadow-sm">
                <Label htmlFor="propertyDescription" className="text-xs text-blue-800 mb-0 block">
                  <FileText className="w-2.5 h-2.5 inline mr-0.5 text-blue-600" />
                  Property Description
                </Label>
                <Select
                  value={data.propertyDescription}
                  onValueChange={(value) => handleFieldChange('propertyDescription', value)}
                  classname='h-3'
                >
                    <SelectTrigger 
                    ref={(el) => {
                      if (el) {
                        const button = el.querySelector('button');
                        propertyDetailsInputs.current[4] = button as any;
                      }
                    }}
                    className="min-h-[20px] max-h-[20px] text-xs border-blue-300 bg-white [&>span]:text-red-600 [&>span]:font-bold"
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === 'Tab') {
                        handleKeyDown(e as any, 4, propertyDetailsInputs);
                      }
                    }}
                  >
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent className="min-w-0">
                    <SelectItem 
                      value="Residential" 
                      className={`h-6 text-xs py-0.5 ${data.propertyDescription === 'Residential' ? 'text-red-600 font-bold' : ''}`}
                    >
                      Residential
                    </SelectItem>
                    <SelectItem 
                      value="Commercial" 
                      className={`h-6 text-xs py-0.5 ${data.propertyDescription === 'Commercial' ? 'text-red-600 font-bold' : ''}`}
                    >
                      Commercial
                    </SelectItem>
                    <SelectItem 
                      value="Mix" 
                      className={`h-6 text-xs py-0.5 ${data.propertyDescription === 'Mix' ? 'text-red-600 font-bold' : ''}`}
                    >
                      Mix
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="border border-blue-200 rounded bg-gradient-to-br from-blue-50 to-blue-100 p-0.5 shadow-sm">
                <Label htmlFor="blockNo" className="text-xs text-blue-800 mb-0 block">
                  <Building2 className="w-2.5 h-2.5 inline mr-0.5 text-blue-600" />
                  Block No
                </Label>
                <Input
                  ref={(el) => (propertyDetailsInputs.current[5] = el)}
                  id="blockNo"
                  value={data.blockNo}
                  onChange={(e) => handleFieldChange('blockNo', e.target.value)}
                  onKeyDown={(e) => handleKeyDown(e, 5, propertyDetailsInputs)}
                  className="h-5 text-xs border-blue-300 bg-white"
                />
              </div>

              <div className="border border-blue-200 rounded bg-gradient-to-br from-blue-50 to-blue-100 p-0.5 shadow-sm">
                <Label htmlFor="plotNo" className="text-xs text-blue-800 mb-0 block">
                  <FileText className="w-2.5 h-2.5 inline mr-0.5 text-blue-600" />
                  Plot No
                </Label>
                <Input
                  ref={(el) => (propertyDetailsInputs.current[6] = el)}
                  id="plotNo"
                  value={data.plotNo}
                  onChange={(e) => handleFieldChange('plotNo', e.target.value)}
                  onKeyDown={(e) => handleKeyDown(e, 6, propertyDetailsInputs)}
                  className="h-5 text-xs border-blue-300 bg-white"
                />
              </div>

              {/* Row 2: Plot Area, UPIC ID, Tax Zone No, Sub Zone No, Survey No, Total Carpet Area, Buildup Area */}
              <div className="border border-blue-200 rounded bg-gradient-to-br from-blue-50 to-blue-100 p-0.5 shadow-sm">
                <Label htmlFor="plotArea" className="text-xs text-blue-800 mb-0 block">
                  <Building2 className="w-2.5 h-2.5 inline mr-0.5 text-blue-600" />
                  Plot Area
                </Label>
                <Input
                  ref={(el) => (propertyDetailsInputs.current[7] = el)}
                  id="plotArea"
                  type="number"
                  value={data.plotArea}
                  onChange={(e) => handleFieldChange('plotArea', e.target.value)}
                  onKeyDown={(e) => handleKeyDown(e, 7, propertyDetailsInputs)}
                  className="h-5 text-xs border-blue-300 bg-white"
                />
              </div>

              <div className="col-span-2 border border-blue-200 rounded bg-gradient-to-br from-blue-50 to-blue-100 p-0.5 shadow-sm">
                <Label htmlFor="upicId" className="text-xs text-blue-800 mb-0 block">
                  <Building2 className="w-2.5 h-2.5 inline mr-0.5 text-blue-600" />
                  UPIC ID *
                </Label>
                <Input
                  ref={(el) => (propertyDetailsInputs.current[8] = el)}
                  id="upicId"
                  value={data.upicId}
                  onChange={(e) => handleFieldChange('upicId', e.target.value)}
                  onKeyDown={(e) => handleKeyDown(e, 8, propertyDetailsInputs)}
                  className="h-5 text-xs border-blue-300 bg-white"
                  disabled
                />
              </div>

              <div className="border border-blue-200 rounded bg-gradient-to-br from-blue-50 to-blue-100 p-0.5 shadow-sm">
                <Label htmlFor="taxZoneNo" className="text-xs text-blue-800 mb-0 block">
                  <Building2 className="w-2.5 h-2.5 inline mr-0.5 text-blue-600" />
                  Tax Zone No *
                </Label>
                <Input
                  ref={(el) => (propertyDetailsInputs.current[9] = el)}
                  id="taxZoneNo"
                  value={data.taxZoneNo}
                  onChange={(e) => handleFieldChange('taxZoneNo', e.target.value)}
                  onKeyDown={(e) => handleKeyDown(e, 9, propertyDetailsInputs)}
                  className="h-5 text-xs border-blue-300 bg-white"
                />
              </div>

              <div className="border border-blue-200 rounded bg-gradient-to-br from-blue-50 to-blue-100 p-0.5 shadow-sm">
                <Label htmlFor="subZoneNo" className="text-xs text-blue-800 mb-0 block">
                  <Building2 className="w-2.5 h-2.5 inline mr-0.5 text-blue-600" />
                  Sub Zone No
                </Label>
                <Input
                  ref={(el) => (propertyDetailsInputs.current[10] = el)}
                  id="subZoneNo"
                  value={data.subZoneNo}
                  onChange={(e) => handleFieldChange('subZoneNo', e.target.value)}
                  onKeyDown={(e) => handleKeyDown(e, 10, propertyDetailsInputs)}
                  className="h-5 text-xs border-blue-300 bg-white"
                />
              </div>

              <div className="border border-blue-200 rounded bg-gradient-to-br from-blue-50 to-blue-100 p-0.5 shadow-sm">
                <Label htmlFor="surveyNo" className="text-xs text-blue-800 mb-0 block">
                  <FileText className="w-2.5 h-2.5 inline mr-0.5 text-blue-600" />
                  Survey No
                </Label>
                <Input
                  ref={(el) => (propertyDetailsInputs.current[11] = el)}
                  id="surveyNo"
                  value={data.surveyNo}
                  onChange={(e) => handleFieldChange('surveyNo', e.target.value)}
                  onKeyDown={(e) => handleKeyDown(e, 11, propertyDetailsInputs)}
                  className="h-5 text-xs border-blue-300 bg-white"
                />
              </div>

              <div className="col-span-2 border border-blue-200 rounded bg-gradient-to-br from-blue-50 to-blue-100 p-0.5 shadow-sm">
                <Label htmlFor="totalCarpetArea" className="text-xs text-blue-800 mb-0 block">
                  <Building2 className="w-2.5 h-2.5 inline mr-0.5 text-blue-600" />
                  Total Carpet Area (ft/mtr)
                </Label>
                <Input
                  ref={(el) => (propertyDetailsInputs.current[12] = el)}
                  id="totalCarpetArea"
                  type="number"
                  value={data.totalCarpetArea}
                  onChange={(e) => handleFieldChange('totalCarpetArea', e.target.value)}
                  onKeyDown={(e) => handleKeyDown(e, 12, propertyDetailsInputs)}
                  className="h-5 text-xs border-blue-300 bg-white"
                />
              </div>

              <div className="col-span-2 border border-blue-200 rounded bg-gradient-to-br from-blue-50 to-blue-100 p-0.5 shadow-sm">
                <Label htmlFor="buildupArea" className="text-xs text-blue-800 mb-0 block">
                  <Building2 className="w-2.5 h-2.5 inline mr-0.5 text-blue-600" />
                  Buildup Area (ft/mtr)
                </Label>
                <Input
                  ref={(el) => (propertyDetailsInputs.current[13] = el)}
                  id="buildupArea"
                  type="number"
                  value={data.buildupArea}
                  onChange={(e) => handleFieldChange('buildupArea', e.target.value)}
                  onKeyDown={(e) => handleKeyDown(e, 13, propertyDetailsInputs)}
                  className="h-5 text-xs border-blue-300 bg-white"
                />
              </div>
            </div>
          </div>
        </TabsContent>

        {/* Tab 2: KYC Details Content */}
        <TabsContent value="kycdetails" className="mt-0">
          <div className="p-0.5">
            <div className="grid grid-cols-12 gap-0.5">
              {/* Row 1: Owner Type, Title, Property Holder Name, Occupier Name, Aadhar Card No, Mobile No, Email ID */}
              <div className="col-span-1 border border-blue-200 rounded bg-gradient-to-br from-blue-50 to-blue-100 p-0.5 shadow-sm">
                <Label htmlFor="ownerType" className="text-xs text-blue-800 mb-0 block">
                  <User className="w-2.5 h-2.5 inline mr-0.5 text-blue-600" />
                  Owner Type
                </Label>
                <Select
                  value={kycDetailsData.ownerType || "Self"}
                  onValueChange={(value) => handleKYCDetailsFieldChange('ownerType', value)}
                >
                  <SelectTrigger 
                    ref={(el) => (kycDetailsInputs.current[0] = el as any)}
                    onKeyDown={(e) => handleKeyDown(e, 0, kycDetailsInputs)}
                    className="h-5 min-h-[20px] max-h-[20px] text-xs border-blue-300 bg-white"
                  >
                    <SelectValue placeholder="Select owner type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Self">Self</SelectItem>
                    <SelectItem value="Soldier">Soldier</SelectItem>
                    <SelectItem value="Ex Military">Ex Military</SelectItem>
                    <SelectItem value="Women">Women</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="col-span-1 border border-blue-200 rounded bg-gradient-to-br from-blue-50 to-blue-100 p-0.5 shadow-sm">
                <Label htmlFor="title" className="text-xs text-blue-800 mb-0 block">
                  <User className="w-2.5 h-2.5 inline mr-0.5 text-blue-600" />
                  Title
                </Label>
                <Select
                  value={kycDetailsData.title || "Mr/श्री"}
                  onValueChange={(value) => handleKYCDetailsFieldChange('title', value)}
                >
                  <SelectTrigger 
                    ref={(el) => (kycDetailsInputs.current[1] = el as any)}
                    onKeyDown={(e) => handleKeyDown(e, 1, kycDetailsInputs)}
                    className="h-5 h-5 min-h-[20px] max-h-[20px] text-xs border-blue-300 bg-white "
                  >
                    <SelectValue placeholder="Select title" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Mr/श्री">Mr/श्री</SelectItem>
                    <SelectItem value="Mrs/श्रीमती">Mrs/सौ</SelectItem>
                    <SelectItem value="Miss/सौ">Miss/श्रीमती</SelectItem>
                    <SelectItem value="Other/इतर">Other/इतर</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="col-span-3 border border-blue-200 rounded bg-gradient-to-br from-blue-50 to-blue-100 p-0.5 shadow-sm">
                <Label htmlFor="propertyHolderName" className="text-xs text-blue-800 mb-0 block flex items-center gap-1">
                  <UserCheck className="w-2.5 h-2.5 inline text-blue-600" />
                  Property Holder Name {propertyHolderLang === 'marathi' && <span className="text-[10px] text-orange-600">(मराठी)</span>}
                </Label>
                <Input
                  ref={(el) => (kycDetailsInputs.current[2] = el)}
                  id="propertyHolderName"
                  value={propertyHolderLang === 'english' ? kycDetailsData.propertyHolderName : kycDetailsData.propertyHolderNameMarathi}
                  onChange={(e) => {
                    if (propertyHolderLang === 'english') {
                      handleKYCDetailsFieldChange('propertyHolderName', e.target.value);
                    } else {
                      setKycDetailsData(prev => ({ ...prev, propertyHolderNameMarathi: e.target.value }));
                      // Notify parent component with both names when Marathi name is edited
                      onPropertyHolderNameChange?.(kycDetailsData.propertyHolderName, e.target.value);
                    }
                  }}
                  onKeyDown={(e) => handleKeyDown(e, 2, kycDetailsInputs)}
                  className="h-5 text-xs border-blue-300 bg-white"
                  style={propertyHolderLang === 'marathi' ? { fontFamily: 'sans-serif' } : {}}
                />
              </div>

              <div className="col-span-3 border border-blue-200 rounded bg-gradient-to-br from-blue-50 to-blue-100 p-0.5 shadow-sm">
                <Label htmlFor="occupierName" className="text-xs text-blue-800 mb-0 block flex items-center gap-1">
                  <UserCheck className="w-2.5 h-2.5 inline text-blue-600" />
                  Occupier Name {occupierLang === 'marathi' && <span className="text-[10px] text-orange-600">(मराठी)</span>}
                </Label>
                <Input
                  ref={(el) => (kycDetailsInputs.current[3] = el)}
                  id="occupierName"
                  value={occupierLang === 'english' ? kycDetailsData.occupierName : kycDetailsData.occupierNameMarathi}
                  onChange={(e) => {
                    if (occupierLang === 'english') {
                      handleKYCDetailsFieldChange('occupierName', e.target.value);
                    } else {
                      setKycDetailsData(prev => ({ ...prev, occupierNameMarathi: e.target.value }));
                    }
                  }}
                  onKeyDown={(e) => handleKeyDown(e, 3, kycDetailsInputs)}
                  className="h-5 text-xs border-blue-300 bg-white"
                  style={occupierLang === 'marathi' ? { fontFamily: 'sans-serif' } : {}}
                />
              </div>

              <div className="col-span-1 border border-blue-200 rounded bg-gradient-to-br from-blue-50 to-blue-100 p-0.5 shadow-sm">
                <Label htmlFor="aadharCardNo" className="text-xs text-blue-800 mb-0 block">
                  <FileText className="w-2.5 h-2.5 inline mr-0.5 text-blue-600" />
                  Aadhar Card No
                </Label>
                <Input
                  ref={(el) => (kycDetailsInputs.current[4] = el)}
                  id="aadharCardNo"
                  value={kycDetailsData.aadharCardNo}
                  onChange={(e) => {
                    const value = e.target.value.replace(/\D/g, '').slice(0, 12);
                    handleKYCDetailsFieldChange('aadharCardNo', value);
                  }}
                  onKeyDown={(e) => handleKeyDown(e, 4, kycDetailsInputs)}
                  className="h-5 text-xs border-blue-300 bg-white"
                  placeholder="12 digits"
                  maxLength={12}
                />
              </div>

              <div className="col-span-1 border border-blue-200 rounded bg-gradient-to-br from-blue-50 to-blue-100 p-0.5 shadow-sm">
                <Label htmlFor="mobileNumber" className="text-xs text-blue-800 mb-0 block">
                  <Phone className="w-2.5 h-2.5 inline mr-0.5 text-blue-600" />
                  Mobile No
                </Label>
                <Input
                  ref={(el) => (kycDetailsInputs.current[5] = el)}
                  id="mobileNumber"
                  value={kycDetailsData.mobileNumber}
                  onChange={(e) => handleKYCDetailsFieldChange('mobileNumber', e.target.value)}
                  onKeyDown={(e) => handleKeyDown(e, 5, kycDetailsInputs)}
                  className="h-5 text-xs border-blue-300 bg-white"
                />
              </div>

              <div className="col-span-2 border border-blue-200 rounded bg-gradient-to-br from-blue-50 to-blue-100 p-0.5 shadow-sm">
                <Label htmlFor="email" className="text-xs text-blue-800 mb-0 block">
                  <Mail className="w-2.5 h-2.5 inline mr-0.5 text-blue-600" />
                  Email ID
                </Label>
                <Input
                  ref={(el) => (kycDetailsInputs.current[6] = el)}
                  id="email"
                  type="email"
                  value={kycDetailsData.email}
                  onChange={(e) => handleKYCDetailsFieldChange('email', e.target.value)}
                  onKeyDown={(e) => handleKeyDown(e, 6, kycDetailsInputs)}
                  className="h-5 text-xs border-blue-300 bg-white"
                />
              </div>

              {/* Row 2: Shop Name, Address, Wing, Flat No, Landmark, Pincode */}
              <div className="col-span-2 border border-blue-200 rounded bg-gradient-to-br from-blue-50 to-blue-100 p-0.5 shadow-sm">
                <Label htmlFor="shopName" className="text-xs text-blue-800 mb-0 block">
                  <Building2 className="w-2.5 h-2.5 inline mr-0.5 text-blue-600" />
                  Shop Name
                </Label>
                <Input
                  ref={(el) => (kycDetailsInputs.current[7] = el)}
                  id="shopName"
                  value={kycDetailsData.shopName}
                  onChange={(e) => handleKYCDetailsFieldChange('shopName', e.target.value)}
                  onKeyDown={(e) => handleKeyDown(e, 7, kycDetailsInputs)}
                  className="h-5 text-xs border-blue-300 bg-white"
                />
              </div>

              <div className="col-span-5 border border-blue-200 rounded bg-gradient-to-br from-blue-50 to-blue-100 p-0.5 shadow-sm">
                <Label htmlFor="address" className="text-xs text-blue-800 mb-0 block">
                  <Building2 className="w-2.5 h-2.5 inline mr-0.5 text-blue-600" />
                  Address
                </Label>
                <Input
                  ref={(el) => (kycDetailsInputs.current[8] = el)}
                  id="address"
                  value={kycDetailsData.address}
                  onChange={(e) => handleKYCDetailsFieldChange('address', e.target.value)}
                  onKeyDown={(e) => handleKeyDown(e, 8, kycDetailsInputs)}
                  className="h-5 text-xs border-blue-300 bg-white"
                />
              </div>

              <div className="col-span-1 border border-blue-200 rounded bg-gradient-to-br from-blue-50 to-blue-100 p-0.5 shadow-sm">
                <Label htmlFor="wingNo" className="text-xs text-blue-800 mb-0 block">
                  <Building2 className="w-2.5 h-2.5 inline mr-0.5 text-blue-600" />
                  Wing
                </Label>
                <Input
                  ref={(el) => (kycDetailsInputs.current[9] = el)}
                  id="wingNo"
                  value={kycDetailsData.wingNo}
                  onChange={(e) => handleKYCDetailsFieldChange('wingNo', e.target.value)}
                  onKeyDown={(e) => handleKeyDown(e, 9, kycDetailsInputs)}
                  className="h-5 text-xs border-blue-300 bg-white"
                />
              </div>

              <div className="col-span-1 border border-blue-200 rounded bg-gradient-to-br from-blue-50 to-blue-100 p-0.5 shadow-sm">
                <Label htmlFor="flatNo" className="text-xs text-blue-800 mb-0 block">
                  <Building2 className="w-2.5 h-2.5 inline mr-0.5 text-blue-600" />
                  Flat No
                </Label>
                <Input
                  ref={(el) => (kycDetailsInputs.current[10] = el)}
                  id="flatNo"
                  value={kycDetailsData.flatNo}
                  onChange={(e) => handleKYCDetailsFieldChange('flatNo', e.target.value)}
                  onKeyDown={(e) => handleKeyDown(e, 10, kycDetailsInputs)}
                  className="h-5 text-xs border-blue-300 bg-white"
                  placeholder="e.g., 304"
                />
              </div>

              <div className="col-span-2 border border-blue-200 rounded bg-gradient-to-br from-blue-50 to-blue-100 p-0.5 shadow-sm">
                <Label htmlFor="landmark" className="text-xs text-blue-800 mb-0 block">
                  <Building2 className="w-2.5 h-2.5 inline mr-0.5 text-blue-600" />
                  Landmark
                </Label>
                <Input
                  ref={(el) => (kycDetailsInputs.current[11] = el)}
                  id="landmark"
                  value={kycDetailsData.landmark}
                  onChange={(e) => handleKYCDetailsFieldChange('landmark', e.target.value)}
                  onKeyDown={(e) => handleKeyDown(e, 11, kycDetailsInputs)}
                  className="h-5 text-xs border-blue-300 bg-white"
                />
              </div>

              <div className="col-span-1 border border-blue-200 rounded bg-gradient-to-br from-blue-50 to-blue-100 p-0.5 shadow-sm">
                <Label htmlFor="pinCode" className="text-xs text-blue-800 mb-0 block">
                  <FileText className="w-2.5 h-2.5 inline mr-0.5 text-blue-600" />
                  Pincode
                </Label>
                <Input
                  ref={(el) => (kycDetailsInputs.current[12] = el)}
                  id="pinCode"
                  value={kycDetailsData.pinCode}
                  onChange={(e) => handleKYCDetailsFieldChange('pinCode', e.target.value)}
                  onKeyDown={(e) => handleKeyDown(e, 12, kycDetailsInputs)}
                  className="h-5 text-xs border-blue-300 bg-white"
                />
              </div>
            </div>
          </div>
        </TabsContent>

        {/* Tab 3: Society Details Content */}
        <TabsContent value="societydetails" className="mt-0">
          <div className="p-0.5">
            {/* Flex container to hold form and panel side-by-side */}
            <div className="flex gap-2">
              {/* Main Form Section */}
              <div className={`space-y-0.5 ${isApartmentMode ? 'flex-1' : 'w-full'}`}>
                {/* Row 1 - 4 fields */}
                <div className="grid grid-cols-4 gap-0.5">
                  <div className="border border-blue-200 rounded bg-gradient-to-br from-blue-50 to-blue-100 p-0.5 shadow-sm">
                    <Label htmlFor="landOwner" className="text-xs text-blue-800 mb-0 block">
                      <User className="w-2.5 h-2.5 inline mr-0.5 text-blue-600" />
                      Land Owner *
                    </Label>
                    <Input
                      ref={(el) => (societyDetailsInputs.current[0] = el)}
                      id="landOwner"
                      value={societyDetailsData.landOwner}
                      onChange={(e) => handleSocietyDetailsFieldChange('landOwner', e.target.value)}
                      onKeyDown={(e) => handleKeyDown(e, 0, societyDetailsInputs)}
                      className="h-5 text-xs border-blue-300 bg-white"
                    />
                  </div>

                  <div className="border border-blue-200 rounded bg-gradient-to-br from-blue-50 to-blue-100 p-0.5 shadow-sm">
                    <Label htmlFor="builderName" className="text-xs text-blue-800 mb-0 block flex items-center gap-1">
                      <Building2 className="w-2.5 h-2.5 inline text-blue-600" />
                      Builder Name {builderNameLang === 'marathi' && <span className="text-[10px] text-orange-600">(मराठी)</span>}
                    </Label>
                    <Input
                      ref={(el) => (societyDetailsInputs.current[1] = el)}
                      id="builderName"
                      value={builderNameLang === 'english' ? societyDetailsData.builderName : societyDetailsData.builderNameMarathi}
                      onChange={(e) => handleSocietyDetailsFieldChange(builderNameLang === 'english' ? 'builderName' : 'builderNameMarathi', e.target.value)}
                      onKeyDown={(e) => handleKeyDown(e, 1, societyDetailsInputs)}
                      className="h-5 text-xs border-blue-300 bg-white"
                    />
                  </div>

                  <div className="border border-blue-200 rounded bg-gradient-to-br from-blue-50 to-blue-100 pt-0.5 px-0.5 pb-0 shadow-sm">
                    <Label htmlFor="buildingSocietyName" className="text-xs text-blue-800 mb-0 block leading-tight flex items-center gap-1">
                      <Building2 className="w-2.5 h-2.5 inline text-blue-600" />
                      Building/Society Name {buildingSocietyNameLang === 'marathi' && <span className="text-[10px] text-orange-600">(मराठी)</span>}
                    </Label>
                    <Input
                      ref={(el) => (societyDetailsInputs.current[2] = el)}
                      id="buildingSocietyName"
                      value={buildingSocietyNameLang === 'english' ? societyDetailsData.buildingSocietyName : societyDetailsData.buildingSocietyNameMarathi}
                      onChange={(e) => handleSocietyDetailsFieldChange(buildingSocietyNameLang === 'english' ? 'buildingSocietyName' : 'buildingSocietyNameMarathi', e.target.value)}
                      onKeyDown={(e) => handleKeyDown(e, 2, societyDetailsInputs)}
                      className="h-5 text-xs border-blue-300 bg-white mb-0"
                    />
                  </div>

                  <div className="border border-blue-200 rounded bg-gradient-to-br from-blue-50 to-blue-100 p-0.5 shadow-sm">
                    <Label htmlFor="secretaryName" className="text-xs text-blue-800 mb-0 block flex items-center gap-1">
                      <User className="w-2.5 h-2.5 inline text-blue-600" />
                      Secretary Name {secretaryNameLang === 'marathi' && <span className="text-[10px] text-orange-600">(मराठी)</span>}
                    </Label>
                    <Input
                      ref={(el) => (societyDetailsInputs.current[3] = el)}
                      id="secretaryName"
                      value={secretaryNameLang === 'english' ? societyDetailsData.secretaryName : societyDetailsData.secretaryNameMarathi}
                      onChange={(e) => handleSocietyDetailsFieldChange(secretaryNameLang === 'english' ? 'secretaryName' : 'secretaryNameMarathi', e.target.value)}
                      onKeyDown={(e) => handleKeyDown(e, 3, societyDetailsInputs)}
                      className="h-5 text-xs border-blue-300 bg-white"
                    />
                  </div>
                </div>

                {/* Row 2 - 4 fields */}
                <div className="grid grid-cols-8 gap-0.5">
                  <div className="col-span-3 border border-blue-200 rounded bg-gradient-to-br from-blue-50 to-blue-100 p-0.5 shadow-sm">
                    <Label htmlFor="societyAddress" className="text-xs text-blue-800 mb-0 block flex items-center gap-1">
                      <button
                        type="button"
                        onClick={toggleSocietyAddressLanguage}
                        className="p-0.5 hover:bg-blue-200 rounded transition-colors"
                        title={societyAddressLang === 'english' ? 'Switch to Marathi' : 'Switch to English'}
                      >
                        <Languages className="w-3 h-3 text-blue-600" />
                      </button>
                      <Building2 className="w-2.5 h-2.5 inline text-blue-600" />
                      Society Address {societyAddressLang === 'marathi' && <span className="text-[10px] text-orange-600">(मराठी)</span>}
                    </Label>
                    <Input
                      ref={(el) => (societyDetailsInputs.current[4] = el)}
                      id="societyAddress"
                      value={societyAddressLang === 'english' ? societyDetailsData.societyAddress : societyDetailsData.societyAddressMarathi}
                      onChange={(e) => handleSocietyDetailsFieldChange(societyAddressLang === 'english' ? 'societyAddress' : 'societyAddressMarathi', e.target.value)}
                      onKeyDown={(e) => handleKeyDown(e, 4, societyDetailsInputs)}
                      className="h-5 text-xs border-blue-300 bg-white"
                    />
                  </div>

                  <div className="col-span-2 border border-blue-200 rounded bg-gradient-to-br from-blue-50 to-blue-100 p-0.5 shadow-sm">
                    <Label htmlFor="societyEmailMain" className="text-xs text-blue-800 mb-0 block">
                      <Mail className="w-2.5 h-2.5 inline mr-0.5 text-blue-600" />
                      Society Email
                    </Label>
                    <Input
                      ref={(el) => (societyDetailsInputs.current[5] = el)}
                      id="societyEmailMain"
                      type="email"
                      value={societyDetailsData.societyEmailMain}
                      onChange={(e) => handleSocietyDetailsFieldChange('societyEmailMain', e.target.value)}
                      onKeyDown={(e) => handleKeyDown(e, 5, societyDetailsInputs)}
                      placeholder="society@example.com"
                      className="h-5 text-xs border-blue-300 bg-white"
                    />
                  </div>

                  <div className="col-span-1 border border-blue-200 rounded bg-gradient-to-br from-blue-50 to-blue-100 p-0.5 shadow-sm">
                    <Label htmlFor="secretaryMobileNo" className="text-xs text-blue-800 mb-0 block">
                      <Phone className="w-2.5 h-2.5 inline mr-0.5 text-blue-600" />
                      Secretary Mobile
                    </Label>
                    <div className="relative">
                      <MessageCircle className="w-3 h-3 text-green-600 absolute left-1 top-1/2 -translate-y-1/2" />
                      <Input
                        ref={(el) => (societyDetailsInputs.current[6] = el)}
                        id="secretaryMobileNo"
                        value={societyDetailsData.secretaryMobileNo}
                        onChange={(e) => handleSocietyDetailsFieldChange('secretaryMobileNo', e.target.value)}
                        onKeyDown={(e) => handleKeyDown(e, 6, societyDetailsInputs)}
                        className="h-5 text-xs border-blue-300 bg-white pl-5"
                      />
                    </div>
                  </div>

                  <div className="col-span-2 border border-blue-200 rounded bg-gradient-to-br from-blue-50 to-blue-100 p-0.5 shadow-sm">
                    <Label htmlFor="societyEmail" className="text-xs text-blue-800 mb-0 block">
                      <Mail className="w-2.5 h-2.5 inline mr-0.5 text-blue-600" />
                      Secretary Email
                    </Label>
                    <Input
                      ref={(el) => (societyDetailsInputs.current[7] = el)}
                      id="societyEmail"
                      type="email"
                      value={societyDetailsData.societyEmail}
                      onChange={(e) => handleSocietyDetailsFieldChange('societyEmail', e.target.value)}
                      onKeyDown={(e) => handleKeyDown(e, 7, societyDetailsInputs)}
                      className="h-5 text-xs border-blue-300 bg-white"
                    />
                  </div>
                </div>
              </div>

              {/* Apartment Info Box - Only shown when in apartment mode */}
              {isApartmentMode && (
                <div className="w-44 flex-shrink-0 border border-amber-300 rounded-lg bg-gradient-to-br from-amber-50 to-orange-100 p-1 shadow-lg self-start">
                  <div className="space-y-1">
                    {/* Total Property Count - Clickable with Popover */}
                    <Popover>
                      <PopoverTrigger asChild>
                        <div className="bg-white/80 rounded-md p-1 border border-amber-200 cursor-pointer hover:bg-white hover:shadow-md transition-all">
                          <div className="flex items-center justify-between">
                            <span className="text-xs text-amber-900 leading-tight">Total Property:</span>
                            <span className="text-xs text-amber-900 leading-tight">{totalPropertyCount}</span>
                          </div>
                        </div>
                      </PopoverTrigger>
                      <PopoverContent className="w-80 p-2" align="start" side="bottom">
                        <div className="space-y-1">
                          <h4 className="text-xs text-amber-900 mb-1">Property Breakdown by Wing</h4>
                          <div className="border border-amber-200 rounded overflow-hidden">
                            <table className="w-full text-xs">
                              <thead>
                                <tr className="bg-amber-100 border-b border-amber-200">
                                  <th className="text-left py-1 px-2 text-amber-900">Wing Name</th>
                                  <th className="text-center py-1 px-2 text-amber-900">Assessed</th>
                                  <th className="text-center py-1 px-2 text-amber-900">Unassessed</th>
                                  <th className="text-center py-1 px-2 text-amber-900">Total</th>
                                </tr>
                              </thead>
                              <tbody className="bg-white">
                                <tr className="border-b border-amber-100 hover:bg-amber-50">
                                  <td className="py-1 px-2 text-amber-900">Wing A</td>
                                  <td className="text-center py-1 px-2 text-amber-900">45</td>
                                  <td className="text-center py-1 px-2 text-amber-900">5</td>
                                  <td className="text-center py-1 px-2 text-amber-900">50</td>
                                </tr>
                                <tr className="border-b border-amber-100 hover:bg-amber-50">
                                  <td className="py-1 px-2 text-amber-900">Wing B</td>
                                  <td className="text-center py-1 px-2 text-amber-900">38</td>
                                  <td className="text-center py-1 px-2 text-amber-900">7</td>
                                  <td className="text-center py-1 px-2 text-amber-900">45</td>
                                </tr>
                                <tr className="border-b border-amber-100 hover:bg-amber-50">
                                  <td className="py-1 px-2 text-amber-900">Wing C</td>
                                  <td className="text-center py-1 px-2 text-amber-900">42</td>
                                  <td className="text-center py-1 px-2 text-amber-900">3</td>
                                  <td className="text-center py-1 px-2 text-amber-900">45</td>
                                </tr>
                                <tr className="border-b border-amber-100 hover:bg-amber-50">
                                  <td className="py-1 px-2 text-amber-900">Wing D</td>
                                  <td className="text-center py-1 px-2 text-amber-900">50</td>
                                  <td className="text-center py-1 px-2 text-amber-900">0</td>
                                  <td className="text-center py-1 px-2 text-amber-900">50</td>
                                </tr>
                                <tr className="border-b border-amber-100 hover:bg-amber-50">
                                  <td className="py-1 px-2 text-amber-900">Wing E</td>
                                  <td className="text-center py-1 px-2 text-amber-900">35</td>
                                  <td className="text-center py-1 px-2 text-amber-900">5</td>
                                  <td className="text-center py-1 px-2 text-amber-900">40</td>
                                </tr>
                                <tr className="bg-amber-50 border-t-2 border-amber-300">
                                  <td className="py-1 px-2 text-amber-900">Total</td>
                                  <td className="text-center py-1 px-2 text-amber-900">210</td>
                                  <td className="text-center py-1 px-2 text-amber-900">20</td>
                                  <td className="text-center py-1 px-2 text-amber-900">230</td>
                                </tr>
                              </tbody>
                            </table>
                          </div>
                        </div>
                      </PopoverContent>
                    </Popover>

                    {/* Wing Selection Dropdown */}
                    <div className="space-y-0">
                      <Label className="text-xs text-amber-900 block leading-tight mb-0.5">Select Wing</Label>
                      <Select value={selectedWing} onValueChange={setSelectedWing}>
                        <SelectTrigger className="h-5 text-xs border-amber-300 bg-white">
                          <SelectValue placeholder="Select Wing" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="All">All</SelectItem>
                          <SelectItem value="Wing A">Wing A</SelectItem>
                          <SelectItem value="Wing B">Wing B</SelectItem>
                          <SelectItem value="Wing C">Wing C</SelectItem>
                          <SelectItem value="Wing D">Wing D</SelectItem>
                          <SelectItem value="Wing E">Wing E</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </TabsContent>

        {/* Tab 4: Building Permission Content */}
        <TabsContent value="buildingpermission" className="mt-0">
          <div className="p-1">
            {/* 5 Certificate Cards Side by Side */}
            <div className="grid grid-cols-5 gap-2">
              {/* Commencement Certificate Card */}
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 border-2 border-slate-300 rounded-lg p-1 shadow-sm hover:shadow-md transition-shadow">
                <div className="space-y-1">
                  {/* Card Title with Toggle */}
                  <div className="flex items-center justify-between pb-0.5 border-b border-slate-300">
                    <h3 className="text-sm text-slate-700">Commencement Cert.</h3>
                    <div className="flex items-center gap-0.5 mr-1">
                      <Switch
                        id="completionCertificateSwitch"
                        checked={buildingPermissionData.completionCertificate}
                        onCheckedChange={(checked) => handleBuildingPermissionFieldChange('completionCertificate', checked)}
                        className="h-2.5 w-5 data-[state=checked]:bg-green-600"
                      />
                      
                    </div>
                  </div>
                  
                  {/* Certificate Number */}
                  <div className="flex items-center gap-1">
                    <Label className="text-sm text-slate-600 whitespace-nowrap">No:</Label>
                    <Input
                      placeholder="CC Number"
                      value={buildingPermissionData.completionCertificateNumber}
                      onChange={(e) => handleBuildingPermissionFieldChange('completionCertificateNumber', e.target.value)}
                      className="h-5 text-[9px] border-slate-300 bg-white flex-1"
                      disabled={!buildingPermissionData.completionCertificate}
                    />
                  </div>
                  
                  {/* Date, Upload & View in one row */}
                  <div className="flex gap-0.5">
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          variant="outline"
                          disabled={!buildingPermissionData.completionCertificate}
                          className="h-5 flex-[0.85] text-[8px] justify-start text-left bg-white border-slate-300 px-1"
                        >
                          <Calendar className="mr-0.5 h-2 w-2" />
                          <span className="truncate text-sm">{buildingPermissionData.completionCertificateDate || "Date"}</span>
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <CalendarComponent
                          mode="single"
                          selected={buildingPermissionData.completionCertificateDate ? (() => {
                            const parts = buildingPermissionData.completionCertificateDate.split('/');
                            return new Date(parseInt(parts[2]), parseInt(parts[1]) - 1, parseInt(parts[0]));
                          })() : undefined}
                          onSelect={(date) => {
                            if (date) {
                              const formatted = format(date, 'dd/MM/yyyy');
                              handleBuildingPermissionFieldChange('completionCertificateDate', formatted);
                            }
                          }}
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
                    <label className={`flex items-center justify-center h-5 w-14 rounded border border-slate-300 bg-white cursor-pointer hover:bg-slate-50 transition-colors ${!buildingPermissionData.completionCertificate ? 'opacity-50 cursor-not-allowed' : ''}`} title="Upload">
                      <Upload className="h-2 w-2 text-slate-600" />
                      <input
                        type="file"
                        onChange={(e) => handleFileUpload('completionCertificateDoc', e)}
                        className="hidden"
                        disabled={!buildingPermissionData.completionCertificate}
                      />
                    </label>
                    <Button
                      variant="outline"
                      size="sm"
                      disabled={!buildingPermissionData.completionCertificate || !buildingPermissionData.completionCertificateDocData}
                      onClick={() => handleViewDocument(
                        buildingPermissionData.completionCertificateDoc,
                        buildingPermissionData.completionCertificateDocData,
                        buildingPermissionData.completionCertificateDocType
                      )}
                      className="h-5 w-5 p-0 border-slate-300 bg-white hover:bg-blue-50 hover:border-blue-400"
                      title="View document"
                    >
                      <Eye className="h-2 w-2 text-blue-600" />
                    </Button>
                  </div>
                </div>
              </div>

              {/* Occupancy Certificate Card */}
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 border-2 border-slate-300 rounded-lg p-1 shadow-sm hover:shadow-md transition-shadow">
                <div className="space-y-1">
                  {/* Card Title with Toggle */}
                  <div className="flex items-center justify-between pb-0.5 border-b border-slate-300">
                    <h3 className="text-sm text-slate-700">Occupancy Cert.</h3>
                    <div className="flex items-center gap-0.5">
                      <Switch
                        id="occupancyCertificateSwitch"
                        checked={buildingPermissionData.occupancyCertificate}
                        onCheckedChange={(checked) => handleBuildingPermissionFieldChange('occupancyCertificate', checked)}
                        className="h-2.5 w-5 data-[state=checked]:bg-green-600"
                      />
                     
                    </div>
                  </div>
                  
                  {/* Certificate Number */}
                  <div className="flex items-center gap-1">
                    <Label className="text-sm text-slate-600 whitespace-nowrap">No:</Label>
                    <Input
                      placeholder="OC Number"
                      value={buildingPermissionData.occupancyCertificateNumber}
                      onChange={(e) => handleBuildingPermissionFieldChange('occupancyCertificateNumber', e.target.value)}
                      className="h-5 text-[9px] border-slate-300 bg-white flex-1"
                      disabled={!buildingPermissionData.occupancyCertificate}
                    />
                  </div>
                  
                  {/* Date, Upload & View in one row */}
                  <div className="flex gap-0.5">
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          variant="outline"
                          disabled={!buildingPermissionData.occupancyCertificate}
                          className="h-5 flex-[0.85] text-[8px] justify-start text-left bg-white border-slate-300 px-1"
                        >
                          <Calendar className="mr-0.5 h-2 w-2" />
                          <span className="truncate text-sm">{buildingPermissionData.occupancyCertificateDate || "Date"}</span>
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <CalendarComponent
                          mode="single"
                          selected={buildingPermissionData.occupancyCertificateDate ? (() => {
                            const parts = buildingPermissionData.occupancyCertificateDate.split('/');
                            return new Date(parseInt(parts[2]), parseInt(parts[1]) - 1, parseInt(parts[0]));
                          })() : undefined}
                          onSelect={(date) => {
                            if (date) {
                              const formatted = format(date, 'dd/MM/yyyy');
                              handleBuildingPermissionFieldChange('occupancyCertificateDate', formatted);
                            }
                          }}
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
                    <label className={`flex items-center justify-center h-5 w-14 rounded border border-slate-300 bg-white cursor-pointer hover:bg-slate-50 transition-colors ${!buildingPermissionData.occupancyCertificate ? 'opacity-50 cursor-not-allowed' : ''}`} title="Upload">
                      <Upload className="h-2 w-2 text-slate-600" />
                      <input
                        type="file"
                        onChange={(e) => handleFileUpload('occupancyCertificateDoc', e)}
                        className="hidden"
                        disabled={!buildingPermissionData.occupancyCertificate}
                      />
                    </label>
                    <Button
                      variant="outline"
                      size="sm"
                      disabled={!buildingPermissionData.occupancyCertificate || !buildingPermissionData.occupancyCertificateDocData}
                      onClick={() => handleViewDocument(
                        buildingPermissionData.occupancyCertificateDoc,
                        buildingPermissionData.occupancyCertificateDocData,
                        buildingPermissionData.occupancyCertificateDocType
                      )}
                      className="h-5 w-5 p-0 border-slate-300 bg-white hover:bg-blue-50 hover:border-blue-400"
                      title="View document"
                    >
                      <Eye className="h-2 w-2 text-blue-600" />
                    </Button>
                  </div>
                </div>
              </div>

              {/* Possession Certificate Card */}
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 border-2 border-slate-300 rounded-lg p-1 shadow-sm hover:shadow-md transition-shadow">
                <div className="space-y-1">
                  {/* Card Title with Toggle */}
                  <div className="flex items-center justify-between pb-0.5 border-b border-slate-300">
                    <h3 className="text-sm text-slate-700">Possession Cert.</h3>
                    <div className="flex items-center gap-0.5">
                      <Switch
                        id="possessionCertificateSwitch"
                        checked={buildingPermissionData.possessionCertificate}
                        onCheckedChange={(checked) => handleBuildingPermissionFieldChange('possessionCertificate', checked)}
                        className="h-2.5 w-5 data-[state=checked]:bg-green-600"
                      />
                      
                    </div>
                  </div>
                  
                  {/* Certificate Number */}
                  <div className="flex items-center gap-1">
                    <Label className="text-sm text-slate-600 whitespace-nowrap">No:</Label>
                    <Input
                      placeholder="PC Number"
                      value={buildingPermissionData.possessionCertificateNumber}
                      onChange={(e) => handleBuildingPermissionFieldChange('possessionCertificateNumber', e.target.value)}
                      className="h-5 text-[9px] border-slate-300 bg-white flex-1"
                      disabled={!buildingPermissionData.possessionCertificate}
                    />
                  </div>
                  
                  {/* Date, Upload & View in one row */}
                  <div className="flex gap-0.5">
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          variant="outline"
                          disabled={!buildingPermissionData.possessionCertificate}
                          className="h-5 flex-[0.85] text-[8px] justify-start text-left bg-white border-slate-300 px-1"
                        >
                          <Calendar className="mr-0.5 h-2 w-2" />
                          <span className="truncate text-sm">{buildingPermissionData.possessionCertificateDate || "Date"}</span>
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <CalendarComponent
                          mode="single"
                          selected={buildingPermissionData.possessionCertificateDate ? (() => {
                            const parts = buildingPermissionData.possessionCertificateDate.split('/');
                            return new Date(parseInt(parts[2]), parseInt(parts[1]) - 1, parseInt(parts[0]));
                          })() : undefined}
                          onSelect={(date) => {
                            if (date) {
                              const formatted = format(date, 'dd/MM/yyyy');
                              handleBuildingPermissionFieldChange('possessionCertificateDate', formatted);
                            }
                          }}
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
                    <label className={`flex items-center justify-center h-5 w-14 rounded border border-slate-300 bg-white cursor-pointer hover:bg-slate-50 transition-colors ${!buildingPermissionData.possessionCertificate ? 'opacity-50 cursor-not-allowed' : ''}`} title="Upload">
                      <Upload className="h-2 w-2 text-slate-600" />
                      <input
                        type="file"
                        onChange={(e) => handleFileUpload('possessionCertificateDoc', e)}
                        className="hidden"
                        disabled={!buildingPermissionData.possessionCertificate}
                      />
                    </label>
                    <Button
                      variant="outline"
                      size="sm"
                      disabled={!buildingPermissionData.possessionCertificate || !buildingPermissionData.possessionCertificateDocData}
                      onClick={() => handleViewDocument(
                        buildingPermissionData.possessionCertificateDoc,
                        buildingPermissionData.possessionCertificateDocData,
                        buildingPermissionData.possessionCertificateDocType
                      )}
                      className="h-5 w-5 p-0 border-slate-300 bg-white hover:bg-blue-50 hover:border-blue-400"
                      title="View document"
                    >
                      <Eye className="h-2 w-2 text-blue-600" />
                    </Button>
                  </div>
                </div>
              </div>

              {/* Index 2 Card */}
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 border-2 border-slate-300 rounded-lg p-1 shadow-sm hover:shadow-md transition-shadow">
                <div className="space-y-1">
                  {/* Card Title with Toggle */}
                  <div className="flex items-center justify-between pb-0.5 border-b border-slate-300">
                    <h3 className="text-sm text-slate-700">Index 2</h3>
                    <div className="flex items-center gap-0.5">
                      <Switch
                        id="index2Switch"
                        checked={buildingPermissionData.index2}
                        onCheckedChange={(checked) => handleBuildingPermissionFieldChange('index2', checked)}
                        className="h-2.5 w-5 data-[state=checked]:bg-green-600"
                      />
                      
                    </div>
                  </div>
                  
                  {/* Certificate Number */}
                  <div className="flex items-center gap-1">
                    <Label className="text-sm text-slate-600 whitespace-nowrap">No:</Label>
                    <Input
                      placeholder="Index Number"
                      value={buildingPermissionData.index2Number}
                      onChange={(e) => handleBuildingPermissionFieldChange('index2Number', e.target.value)}
                      className="h-5 text-[9px] border-slate-300 bg-white flex-1"
                      disabled={!buildingPermissionData.index2}
                    />
                  </div>
                  
                  {/* Date, Upload & View in one row */}
                  <div className="flex gap-0.5">
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          variant="outline"
                          disabled={!buildingPermissionData.index2}
                          className="h-5 flex-[0.85] text-[8px] justify-start text-left bg-white border-slate-300 px-1"
                        >
                          <Calendar className="mr-0.5 h-2 w-2" />
                          <span className="truncate text-sm">{buildingPermissionData.index2Date || "Date"}</span>
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <CalendarComponent
                          mode="single"
                          selected={buildingPermissionData.index2Date ? (() => {
                            const parts = buildingPermissionData.index2Date.split('/');
                            return new Date(parseInt(parts[2]), parseInt(parts[1]) - 1, parseInt(parts[0]));
                          })() : undefined}
                          onSelect={(date) => {
                            if (date) {
                              const formatted = format(date, 'dd/MM/yyyy');
                              handleBuildingPermissionFieldChange('index2Date', formatted);
                            }
                          }}
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
                    <label className={`flex items-center justify-center h-5 w-14 rounded border border-slate-300 bg-white cursor-pointer hover:bg-slate-50 transition-colors ${!buildingPermissionData.index2 ? 'opacity-50 cursor-not-allowed' : ''}`} title="Upload">
                      <Upload className="h-2 w-2 text-slate-600" />
                      <input
                        type="file"
                        onChange={(e) => handleFileUpload('index2Doc', e)}
                        className="hidden"
                        disabled={!buildingPermissionData.index2}
                      />
                    </label>
                    <Button
                      variant="outline"
                      size="sm"
                      disabled={!buildingPermissionData.index2 || !buildingPermissionData.index2DocData}
                      onClick={() => handleViewDocument(
                        buildingPermissionData.index2Doc,
                        buildingPermissionData.index2DocData,
                        buildingPermissionData.index2DocType
                      )}
                      className="h-5 w-5 p-0 border-slate-300 bg-white hover:bg-blue-50 hover:border-blue-400"
                      title="View document"
                    >
                      <Eye className="h-2 w-2 text-blue-600" />
                    </Button>
                  </div>
                </div>
              </div>

              {/* Electric Bill Card */}
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 border-2 border-slate-300 rounded-lg p-1 shadow-sm hover:shadow-md transition-shadow">
                <div className="space-y-1">
                  {/* Card Title with Toggle */}
                  <div className="flex items-center justify-between pb-0.5 border-b border-slate-300">
                    <h3 className="text-sm text-slate-700">Electric Bill</h3>
                    <div className="flex items-center gap-0.5">
                      <Switch
                        id="electricBillSwitch"
                        checked={buildingPermissionData.electricBill}
                        onCheckedChange={(checked) => handleBuildingPermissionFieldChange('electricBill', checked)}
                        className="h-2.5 w-5 data-[state=checked]:bg-green-600"
                      />
                     
                    </div>
                  </div>
                  
                  {/* Certificate Number */}
                  <div className="flex items-center gap-1">
                    <Label className="text-sm text-slate-600 whitespace-nowrap">No:</Label>
                    <Input
                      placeholder="EB Number"
                      value={buildingPermissionData.electricBillNumber}
                      onChange={(e) => handleBuildingPermissionFieldChange('electricBillNumber', e.target.value)}
                      className="h-5 text-[9px] border-slate-300 bg-white flex-1"
                      disabled={!buildingPermissionData.electricBill}
                    />
                  </div>
                  
                  {/* Date, Upload & View in one row */}
                  <div className="flex gap-0.5">
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          variant="outline"
                          disabled={!buildingPermissionData.electricBill}
                          className="h-5 flex-[0.85] text-[8px] justify-start text-left bg-white border-slate-300 px-1"
                        >
                          <Calendar className="mr-0.5 h-2 w-2" />
                          <span className="truncate text-sm">{buildingPermissionData.electricBillDate || "Date"}</span>
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <CalendarComponent
                          mode="single"
                          selected={buildingPermissionData.electricBillDate ? (() => {
                            const parts = buildingPermissionData.electricBillDate.split('/');
                            return new Date(parseInt(parts[2]), parseInt(parts[1]) - 1, parseInt(parts[0]));
                          })() : undefined}
                          onSelect={(date) => {
                            if (date) {
                              const formatted = format(date, 'dd/MM/yyyy');
                              handleBuildingPermissionFieldChange('electricBillDate', formatted);
                            }
                          }}
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
                    <label className={`flex items-center justify-center h-5 w-14 rounded border border-slate-300 bg-white cursor-pointer hover:bg-slate-50 transition-colors ${!buildingPermissionData.electricBill ? 'opacity-50 cursor-not-allowed' : ''}`} title="Upload">
                      <Upload className="h-2 w-2 text-slate-600" />
                      <input
                        type="file"
                        onChange={(e) => handleFileUpload('electricBillDoc', e)}
                        className="hidden"
                        disabled={!buildingPermissionData.electricBill}
                      />
                    </label>
                    <Button
                      variant="outline"
                      size="sm"
                      disabled={!buildingPermissionData.electricBill || !buildingPermissionData.electricBillDocData}
                      onClick={() => handleViewDocument(
                        buildingPermissionData.electricBillDoc,
                        buildingPermissionData.electricBillDocData,
                        buildingPermissionData.electricBillDocType
                      )}
                      className="h-5 w-5 p-0 border-slate-300 bg-white hover:bg-blue-50 hover:border-blue-400"
                      title="View document"
                    >
                      <Eye className="h-2 w-2 text-blue-600" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </TabsContent>

        {/* Tab 5: Discount Data Content */}
        <TabsContent value="discountdata" className="mt-0">
          <DiscountData />
        </TabsContent>

        {/* Tab 6: Old Details Content */}
        <TabsContent value="oldtabdetails" className="mt-0">
            {/* Header - Old Information */}


            {/* Main Content - Boxed Layout */}
            <div className="bg-white rounded p-0.5 shadow-inner">
              <div className="space-y-0.5">
                {/* Top Section - Old Taxation Details */}
                <div className="w-full">
                  <div className="bg-gradient-to-br from-blue-50 via-blue-50 to-purple-50 rounded p-0.5 shadow-sm">
                  
                      {/* First Row */}
                      <div className="grid grid-cols-6 gap-x-0.5">
                        <div className="border border-blue-200 rounded bg-gradient-to-br from-blue-50 to-blue-100 p-0.5 shadow-sm">
                          <Label className="text-xs text-blue-800 mb-0 block">Zone Name</Label>
                          <Input
                            ref={(el) => (oldDetailsInputs.current[0] = el)}
                            onKeyDown={(e) => handleKeyDown(e, 0, oldDetailsInputs)}
                            placeholder="Zone A"
                            className="h-5 min-h-[20px] max-h-[20px] text-[9px] border-indigo-300 bg-white focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 px-1 py-0 leading-none"
                          />
                        </div>
                        <div className="border border-blue-200 rounded bg-gradient-to-br from-blue-50 to-blue-100 p-0.5 shadow-sm">
                          <Label className="text-xs text-blue-800 mb-0 block">Ward No</Label>
                          <Input
                            ref={(el) => (oldDetailsInputs.current[1] = el)}
                            onKeyDown={(e) => handleKeyDown(e, 1, oldDetailsInputs)}
                            placeholder="W-123"
                            className="h-5 min-h-[20px] max-h-[20px] text-[9px] border-indigo-300 bg-white focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 px-1 py-0 leading-none"
                          />
                        </div>
                        <div className="border border-blue-200 rounded bg-gradient-to-br from-blue-50 to-blue-100 p-0.5 shadow-sm">
                          <Label className="text-xs text-blue-800 mb-0 block">Property No</Label>
                          <Input
                            ref={(el) => (oldDetailsInputs.current[2] = el)}
                            onKeyDown={(e) => handleKeyDown(e, 2, oldDetailsInputs)}
                            placeholder="P-456"
                            className="h-5 min-h-[20px] max-h-[20px] text-[9px] border-indigo-300 bg-white focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 px-1 py-0 leading-none"
                          />
                        </div>
                        <div className="border border-blue-200 rounded bg-gradient-to-br from-blue-50 to-blue-100 p-0.5 shadow-sm">
                          <Label className="text-xs text-blue-800 mb-0 block">Partition No</Label>
                          <Input
                            ref={(el) => (oldDetailsInputs.current[3] = el)}
                            onKeyDown={(e) => handleKeyDown(e, 3, oldDetailsInputs)}
                            placeholder="01"
                            className="h-5 min-h-[20px] max-h-[20px] text-[9px] border-indigo-300 bg-white focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 px-1 py-0 leading-none"
                          />
                        </div>
                        <div className="border border-blue-200 rounded bg-gradient-to-br from-blue-50 to-blue-100 p-0.5 shadow-sm">
                          <Label className="text-xs text-blue-800 mb-0 block">C.Area (Sqft/SqMtr)</Label>
                          <Input
                            ref={(el) => (oldDetailsInputs.current[4] = el)}
                            onKeyDown={(e) => handleKeyDown(e, 4, oldDetailsInputs)}
                            placeholder="1200 / 111.48"
                            className="h-5 min-h-[20px] max-h-[20px] text-[9px] border-indigo-300 bg-white focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 px-1 py-0 leading-none"
                          />
                        </div>
                        <div className="border border-blue-200 rounded bg-gradient-to-br from-blue-50 to-blue-100 p-0.5 shadow-sm">
                          <Label className="text-xs text-blue-800 mb-0 block">Plot Area</Label>
                          <Input
                            ref={(el) => (oldDetailsInputs.current[5] = el)}
                            onKeyDown={(e) => handleKeyDown(e, 5, oldDetailsInputs)}
                            placeholder="1500"
                            className="h-5 min-h-[20px] max-h-[20px] text-[9px] border-indigo-300 bg-white focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 px-1 py-0 leading-none"
                          />
                        </div>
                      </div>
                      
                      {/* Second Row */}
                      <div className="grid grid-cols-6 gap-x-0.5">
                        <div className="border border-blue-200 rounded bg-gradient-to-br from-blue-50 to-blue-100 p-0.5 shadow-sm">
                          <Label className="text-xs text-blue-800 mb-0 block">Cont. Area</Label>
                          <Input
                            ref={(el) => (oldDetailsInputs.current[6] = el)}
                            onKeyDown={(e) => handleKeyDown(e, 6, oldDetailsInputs)}
                            placeholder="1300"
                            className="h-5 min-h-[20px] max-h-[20px] text-[9px] border-indigo-300 bg-white focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 px-1 py-0 leading-none"
                          />
                        </div>
                        <div className="border border-blue-200 rounded bg-gradient-to-br from-blue-50 to-blue-100 p-0.5 shadow-sm">
                          <Label className="text-xs text-blue-800 mb-0 block">RV</Label>
                          <Input
                            ref={(el) => (oldDetailsInputs.current[7] = el)}
                            onKeyDown={(e) => handleKeyDown(e, 7, oldDetailsInputs)}
                            placeholder="₹45,000"
                            className="h-5 min-h-[20px] max-h-[20px] text-[9px] border-indigo-300 bg-white focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 px-1 py-0 leading-none"
                          />
                        </div>
                        <div className="border border-blue-200 rounded bg-gradient-to-br from-blue-50 to-blue-100 p-0.5 shadow-sm">
                          <Label className="text-xs text-blue-800 mb-0 block">ALV</Label>
                          <Input
                            ref={(el) => (oldDetailsInputs.current[8] = el)}
                            onKeyDown={(e) => handleKeyDown(e, 8, oldDetailsInputs)}
                            placeholder="₹42,750"
                            className="h-5 min-h-[20px] max-h-[20px] text-[9px] border-indigo-300 bg-white focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 px-1 py-0 leading-none"
                          />
                        </div>
                        <div className="border border-blue-200 rounded bg-gradient-to-br from-blue-50 to-blue-100 p-0.5 shadow-sm">
                          <Label className="text-xs text-blue-800 mb-0 block">Property Tax</Label>
                          <Input
                            ref={(el) => (oldDetailsInputs.current[9] = el)}
                            onKeyDown={(e) => handleKeyDown(e, 9, oldDetailsInputs)}
                            placeholder="₹12,500"
                            className="h-5 min-h-[20px] max-h-[20px] text-[9px] border-indigo-300 bg-white focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 px-1 py-0 leading-none"
                          />
                        </div>
                        <div className="border border-blue-200 rounded bg-gradient-to-br from-blue-50 to-blue-100 p-0.5 shadow-sm">
                          <Label className="text-xs text-blue-800 mb-0 block">Total Tax</Label>
                          <Input
                            ref={(el) => (oldDetailsInputs.current[10] = el)}
                            onKeyDown={(e) => handleKeyDown(e, 10, oldDetailsInputs)}
                            placeholder="₹15,000"
                            className="h-5 min-h-[20px] max-h-[20px] text-[9px] border-indigo-300 bg-white focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 px-1 py-0 leading-none"
                          />
                        </div>
                        <div className="flex items-end">
                          <Button
                            size="sm"
                            onClick={() => setShowOldFloorInfo(!showOldFloorInfo)}
                            className="h-5 min-h-[20px] max-h-[20px] px-2 py-0 text-[9px] bg-indigo-600 hover:bg-indigo-700 leading-none"
                          >
                            {showOldFloorInfo ? "Hide Floor Details" : "Show Floor Details"}
                          </Button>
                        </div>
                     
                    </div>
                  </div>
                </div>

                {/* Bottom Section - Old Floor Information */}
                {showOldFloorInfo && (
                <div className="w-full">
                  {/* Old Floor Information Box */}
                  <div className="bg-gradient-to-br from-slate-50 to-gray-100 border-2 border-slate-400 rounded p-0.5 shadow-md">
                    {/* Form Fields Row */}
                    <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded p-0.5 mb-0.5 border border-slate-300">
                      <div className="grid grid-cols-7 gap-0.5 items-end">
                        <div>
                          <Label className="text-[10px] leading-none mb-0.5 block text-slate-700">
                            <span className="text-red-600">*</span> Floor
                          </Label>
                          <Select value={oldFloorFormData.floor} onValueChange={(value) => setOldFloorFormData(prev => ({ ...prev, floor: value }))}>
                            <SelectTrigger className="h-5 min-h-[20px] max-h-[20px] text-[10px] border-slate-300 px-1.5 py-0 leading-none [&>span]:leading-none">
                              <SelectValue placeholder="Select" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="Ground Floor">Ground Floor</SelectItem>
                              <SelectItem value="First Floor">First Floor</SelectItem>
                              <SelectItem value="Second Floor">Second Floor</SelectItem>
                              <SelectItem value="Third Floor">Third Floor</SelectItem>
                              <SelectItem value="Fourth Floor">Fourth Floor</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <Label className="text-[10px] leading-none mb-0.5 block text-slate-700">
                            <span className="text-red-600">*</span> Year
                          </Label>
                          <Input 
                            className="h-5 min-h-[20px] max-h-[20px] text-[10px] border-slate-300 px-1.5 py-0 leading-none" 
                            placeholder="YYYY" 
                            value={oldFloorFormData.year}
                            onChange={(e) => setOldFloorFormData(prev => ({ ...prev, year: e.target.value }))}
                          />
                        </div>
                        <div>
                          <Label className="text-[10px] leading-none mb-0.5 block text-slate-700">
                            <span className="text-red-600">*</span> Construction Type
                          </Label>
                          <Select value={oldFloorFormData.constructionType} onValueChange={(value) => setOldFloorFormData(prev => ({ ...prev, constructionType: value }))}>
                            <SelectTrigger className="5 min-h-[20px] max-h-[20px] text-[10px] border-slate-300 px-1.5 py-0 leading-none [&>span]:leading-none">
                              <SelectValue placeholder="h-Select" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="RCC">RCC</SelectItem>
                              <SelectItem value="Pucca">Pucca</SelectItem>
                              <SelectItem value="Semi-Pucca">Semi-Pucca</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <Label className="text-[10px] leading-none mb-0.5 block text-slate-700">
                            <span className="text-red-600">*</span> Type Of Use
                          </Label>
                          <Select value={oldFloorFormData.typeOfUse} onValueChange={(value) => setOldFloorFormData(prev => ({ ...prev, typeOfUse: value }))}>
                            <SelectTrigger className="h-5 min-h-[20px] max-h-[20px] text-[10px] border-slate-300 px-1.5 py-0 leading-none [&>span]:leading-none">
                              <SelectValue placeholder="Select" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="Residential">Residential</SelectItem>
                              <SelectItem value="Commercial">Commercial</SelectItem>
                              <SelectItem value="Mixed">Mixed</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <Label className="text-[10px] leading-none mb-0.5 block text-slate-700">
                            <span className="text-red-600">*</span> Carpet Area Sq Ft
                          </Label>
                          <Input 
                            className="h-5 min-h-[20px] max-h-[20px] text-[10px] border-slate-300 px-1.5 py-0 leading-none" 
                            type="number" 
                            value={oldFloorFormData.carpetAreaSqFt}
                            onChange={(e) => setOldFloorFormData(prev => ({ ...prev, carpetAreaSqFt: e.target.value }))}
                          />
                        </div>
                        <div>
                          <Label className="text-[10px] leading-none mb-0.5 block text-slate-700">
                            <span className="text-red-600">*</span> Carpet Area Sq Mtr
                          </Label>
                          <Select value={oldFloorFormData.autoCalculate} onValueChange={(value) => setOldFloorFormData(prev => ({ ...prev, autoCalculate: value }))}>
                            <SelectTrigger className="h-5 min-h-[20px] max-h-[20px] text-[10px] border-slate-300 px-1.5 py-0 leading-none [&>span]:leading-none">
                              <SelectValue placeholder="Select" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="auto">Auto Calculate</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="flex items-end gap-1">
                          <div className="flex items-center gap-0.5 h-5">
                            <Checkbox 
                              id="registration" 
                              className="h-3 w-3"
                              checked={oldFloorFormData.registration}
                              onCheckedChange={(checked) => setOldFloorFormData(prev => ({ ...prev, registration: checked as boolean }))}
                            />
                            <Label htmlFor="registration" className="text-[10px] leading-none cursor-pointer">Registration</Label>
                          </div>
                          <Button 
                            size="sm" 
                            className="h-5 min-h-[20px] max-h-[20px] px-1.5 py-0 text-[10px] bg-green-600 hover:bg-green-700 leading-none"
                            onClick={handleAddOldFloorData}
                          >
                            Add
                          </Button>
                        </div>
                      </div>
                    </div>

                    {/* Table */}
                    <div className="border-2 border-slate-400 rounded overflow-hidden shadow-sm">
                      <table className="w-full text-[10px]">
                        <thead>
                          <tr className="bg-gradient-to-r from-slate-200 to-gray-200 border-b-2 border-slate-400">
                            <th className="border-r border-slate-400 px-1 py-0.5 text-slate-800">Floor</th>
                            <th className="border-r border-slate-400 px-1 py-0.5 text-slate-800">Const Year</th>
                            <th className="border-r border-slate-400 px-1 py-0.5 text-slate-800">Const Type</th>
                            <th className="border-r border-slate-400 px-1 py-0.5 text-slate-800">Type Of Use</th>
                            <th className="border-r border-slate-400 px-1 py-0.5 text-slate-800">Carpet Area(ft)</th>
                            <th className="border-r border-slate-400 px-1 py-0.5 text-slate-800">Carpet Area(mtr)</th>
                            <th className="px-1 py-0.5 text-slate-800">Registration</th>
                          </tr>
                        </thead>
                        <tbody className="bg-white">
                          {oldFloorTableData.length === 0 ? (
                            <tr className="hover:bg-blue-50 transition-colors">
                              <td className="border-r border-slate-300 px-1 py-0.5 text-center">-</td>
                              <td className="border-r border-slate-300 px-1 py-0.5 text-center">-</td>
                              <td className="border-r border-slate-300 px-1 py-0.5 text-center">-</td>
                              <td className="border-r border-slate-300 px-1 py-0.5 text-center">-</td>
                              <td className="border-r border-slate-300 px-1 py-0.5 text-center">-</td>
                              <td className="border-r border-slate-300 px-1 py-0.5 text-center">-</td>
                              <td className="px-1 py-0.5 text-center">-</td>
                            </tr>
                          ) : (
                            oldFloorTableData.map((row, index) => (
                              <tr key={index} className="hover:bg-blue-50 transition-colors">
                                <td className="border-r border-slate-300 px-1 py-0.5 text-center">{row.floor}</td>
                                <td className="border-r border-slate-300 px-1 py-0.5 text-center">{row.year}</td>
                                <td className="border-r border-slate-300 px-1 py-0.5 text-center">{row.constructionType}</td>
                                <td className="border-r border-slate-300 px-1 py-0.5 text-center">{row.typeOfUse}</td>
                                <td className="border-r border-slate-300 px-1 py-0.5 text-center">{row.carpetAreaSqFt}</td>
                                <td className="border-r border-slate-300 px-1 py-0.5 text-center">{row.carpetAreaSqMtr}</td>
                                <td className="px-1 py-0.5 text-center">{row.registration}</td>
                              </tr>
                            ))
                          )}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
                )}
              </div>
            </div>
        </TabsContent>
      </Tabs>

      {/* Document Viewer Dialog */}
      <Dialog open={documentViewerOpen} onOpenChange={setDocumentViewerOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center justify-between">
              <span className="text-lg">{currentDocument?.name || 'Document Viewer'}</span>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setDocumentViewerOpen(false)}
                className="h-6 w-6 p-0"
              >
                <X className="h-4 w-4" />
              </Button>
            </DialogTitle>
            <DialogDescription>
              View uploaded document for building permission certificate
            </DialogDescription>
          </DialogHeader>
          <div className="mt-4">
            {currentDocument && currentDocument.data ? (
              <>
                {currentDocument.type.startsWith('image/') ? (
                  <div className="flex justify-center">
                    <img 
                      src={currentDocument.data} 
                      alt={currentDocument.name}
                      className="max-w-full h-auto rounded-lg shadow-lg"
                    />
                  </div>
                ) : currentDocument.type === 'application/pdf' ? (
                  <iframe
                    src={currentDocument.data}
                    className="w-full h-[70vh] rounded-lg border border-slate-300"
                    title={currentDocument.name}
                  />
                ) : (
                  <div className="text-center p-8 bg-slate-50 rounded-lg border border-slate-300">
                    <FileText className="h-16 w-16 mx-auto text-slate-400 mb-4" />
                    <p className="text-slate-600 mb-2">Preview not available for this file type</p>
                    <p className="text-sm text-slate-500">{currentDocument.type}</p>
                    <a 
                      href={currentDocument.data} 
                      download={currentDocument.name}
                      className="inline-block mt-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
                    >
                      Download File
                    </a>
                  </div>
                )}
              </>
            ) : (
              <div className="text-center p-8 bg-slate-50 rounded-lg border border-slate-300">
                <FileText className="h-16 w-16 mx-auto text-slate-400 mb-4" />
                <p className="text-slate-600">No document uploaded</p>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default React.memo(PropertyDetails);
