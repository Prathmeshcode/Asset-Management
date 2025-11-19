import { useState } from 'react';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Checkbox } from './ui/checkbox';
import { Label } from './ui/label';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

interface PropertyEntryDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  propertyData?: any;
}

export default function PropertyEntryDialog({ open, onOpenChange, propertyData }: PropertyEntryDialogProps) {
  const [formData, setFormData] = useState({
    oldGatNo: propertyData?.oldGatNo || '175',
    oldPropNo: propertyData?.oldPropertyNo || 'New',
    ownerType: propertyData?.ownerType || 'Self',
    propertyDescription: propertyData?.description || 'निवासी',
    shopName: propertyData?.shopName || '',
    remark: propertyData?.remark || 'घर नोंजे देणार होकार',
    shopFlatNo: propertyData?.shopNo || propertyData?.flatNo || '402',
    wing: propertyData?.wingName || 'B',
    oldRv: propertyData?.oldRV || '0',
    oldTotalTax: propertyData?.oldTotalTax || '0',
    mobileNo: propertyData?.mobileNo || '',
    adharNo: propertyData?.adharNo || '',
    email: propertyData?.emailId || ''
  });

  const [floorData, setFloorData] = useState([
    {
      floor: '4',
      ay: '2025',
      scy: '2014',
      ct: 'A',
      use: 'निवासी',
      area: '243.91',
      taxLiability: 'Self',
      renterName: ''
    }
  ]);

  const [checkboxes, setCheckboxes] = useState({
    prop: true,
    sign: true,
    plan: true
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleFloorChange = (index: number, field: string, value: string) => {
    const updated = [...floorData];
    updated[index] = { ...updated[index], [field]: value };
    setFloorData(updated);
  };

  const handleSave = () => {
    toast.success('Property data saved successfully');
    onOpenChange(false);
  };

  const handleCancel = () => {
    onOpenChange(false);
  };

  if (!open) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="!max-w-none !w-[48vw] !h-[48vh] p-0 gap-0 flex flex-col bg-white border-2 border-gray-400 [&>button]:hidden">
        <DialogTitle className="sr-only">Property Entry Form</DialogTitle>
        <DialogDescription className="sr-only">
          Enter and edit property details including owner information, floor details, and media attachments
        </DialogDescription>
        
        {/* Header with Property Number */}
        <div className="flex items-center justify-between px-3 py-1 border-b border-gray-300 bg-gray-50 flex-shrink-0">
          <h2 className="text-red-600 font-bold text-sm">PropertyNo : A10</h2>
          
          {/* Close Button */}
          <Button
            variant="ghost"
            onClick={() => onOpenChange(false)}
            className="h-6 w-6 p-0 hover:bg-gray-200"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </Button>
        </div>

        {/* Main Content */}
        <div className="flex-1 overflow-y-auto p-2">
          <div className="grid grid-cols-12 gap-2">
            {/* Left Section - Form Fields */}
            <div className="col-span-9 space-y-1.5">
              {/* Row 1 */}
              <div className="grid grid-cols-12 gap-2 items-center">
                <Label className="col-span-3 text-xs text-gray-700">OldGatNo :</Label>
                <Input 
                  value={formData.oldGatNo} 
                  onChange={(e) => handleInputChange('oldGatNo', e.target.value)}
                  className="col-span-3 h-6 text-xs border-gray-400"
                />
                
                <Label className="col-span-3 text-xs text-gray-700">OldPropNo :</Label>
                <Input 
                  value={formData.oldPropNo} 
                  onChange={(e) => handleInputChange('oldPropNo', e.target.value)}
                  className="col-span-3 h-6 text-xs border-gray-400 bg-blue-100"
                />
              </div>

              {/* Row 2 */}
              <div className="grid grid-cols-12 gap-2 items-center">
                <Label className="col-span-3 text-xs text-gray-700">OwnerType:</Label>
                <Input 
                  value={formData.ownerType} 
                  onChange={(e) => handleInputChange('ownerType', e.target.value)}
                  className="col-span-3 h-6 text-xs border-gray-400 bg-blue-100"
                />
                
                <Label className="col-span-3 text-xs text-gray-700 text-right">OldRv :</Label>
                <Input 
                  value={formData.oldRv} 
                  onChange={(e) => handleInputChange('oldRv', e.target.value)}
                  className="col-span-3 h-6 text-xs border-gray-400"
                />
              </div>

              {/* Row 3 */}
              <div className="grid grid-cols-12 gap-2 items-center">
                <Label className="col-span-3 text-xs text-gray-700">Property Description :</Label>
                <Select value={formData.propertyDescription} onValueChange={(val) => handleInputChange('propertyDescription', val)}>
                  <SelectTrigger className="col-span-3 h-6 text-xs border-gray-400">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="निवासी">निवासी</SelectItem>
                    <SelectItem value="Commercial">Commercial</SelectItem>
                    <SelectItem value="Mixed">Mixed</SelectItem>
                  </SelectContent>
                </Select>
                
                <Label className="col-span-3 text-xs text-gray-700 text-right">OldTotalTax :</Label>
                <Input 
                  value={formData.oldTotalTax} 
                  onChange={(e) => handleInputChange('oldTotalTax', e.target.value)}
                  className="col-span-3 h-6 text-xs border-gray-400"
                />
              </div>

              {/* Row 4 */}
              <div className="grid grid-cols-12 gap-2 items-center">
                <Label className="col-span-3 text-xs text-gray-700">ShopName:</Label>
                <Input 
                  value={formData.shopName} 
                  onChange={(e) => handleInputChange('shopName', e.target.value)}
                  className="col-span-3 h-6 text-xs border-gray-400"
                />
                
                <Label className="col-span-3 text-xs text-gray-700 text-right">MNo:</Label>
                <Input 
                  value={formData.mobileNo} 
                  onChange={(e) => handleInputChange('mobileNo', e.target.value)}
                  className="col-span-3 h-6 text-xs border-gray-400"
                />
              </div>

              {/* Row 5 */}
              <div className="grid grid-cols-12 gap-2 items-center">
                <Label className="col-span-3 text-xs text-gray-700">Remark :</Label>
                <Input 
                  value={formData.remark} 
                  onChange={(e) => handleInputChange('remark', e.target.value)}
                  className="col-span-3 h-6 text-xs border-gray-400"
                />
                
                <Label className="col-span-3 text-xs text-gray-700 text-right">AdharNo:</Label>
                <Input 
                  value={formData.adharNo} 
                  onChange={(e) => handleInputChange('adharNo', e.target.value)}
                  className="col-span-3 h-6 text-xs border-gray-400"
                />
              </div>

              {/* Row 6 */}
              <div className="grid grid-cols-12 gap-2 items-center">
                <Label className="col-span-3 text-xs text-gray-700">Shop/FlatNo:</Label>
                <Input 
                  value={formData.shopFlatNo} 
                  onChange={(e) => handleInputChange('shopFlatNo', e.target.value)}
                  className="col-span-2 h-6 text-xs border-gray-400"
                />
                
                <Label className="col-span-1 text-xs text-gray-700 text-center">Wing:</Label>
                <Input 
                  value={formData.wing} 
                  onChange={(e) => handleInputChange('wing', e.target.value)}
                  className="col-span-2 h-6 text-xs border-gray-400"
                />
                
                <Label className="col-span-1 text-xs text-gray-700 text-right">Email:</Label>
                <Input 
                  value={formData.email} 
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  className="col-span-3 h-6 text-xs border-gray-400"
                />
              </div>

              {/* Floor Details Table */}
              <div className="border-2 border-gray-400 mt-2">
                <div className="bg-blue-50/30 min-h-[120px]">
                  <table className="w-full text-[10px]">
                    <thead>
                      <tr className="border-b border-gray-400">
                        <th className="border-r border-gray-400 p-1 text-left text-gray-700">Floor</th>
                        <th className="border-r border-gray-400 p-1 text-left text-gray-700">A.Y.</th>
                        <th className="border-r border-gray-400 p-1 text-left text-gray-700">S.C.Y.</th>
                        <th className="border-r border-gray-400 p-1 text-left text-gray-700">C.T.</th>
                        <th className="border-r border-gray-400 p-1 text-left text-gray-700">Use</th>
                        <th className="border-r border-gray-400 p-1 text-left text-gray-700">Area</th>
                        <th className="border-r border-gray-400 p-1 text-left text-gray-700">TaxLiability</th>
                        <th className="p-1 text-left text-gray-700">RenterName</th>
                      </tr>
                    </thead>
                    <tbody>
                      {floorData.map((floor, idx) => (
                        <tr key={idx} className="border-b border-gray-300">
                          <td className="border-r border-gray-300 p-0.5">
                            <Input 
                              value={floor.floor}
                              onChange={(e) => handleFloorChange(idx, 'floor', e.target.value)}
                              className="h-5 text-[10px] border-0 bg-transparent p-1"
                            />
                          </td>
                          <td className="border-r border-gray-300 p-0.5">
                            <Input 
                              value={floor.ay}
                              onChange={(e) => handleFloorChange(idx, 'ay', e.target.value)}
                              className="h-5 text-[10px] border-0 bg-transparent p-1"
                            />
                          </td>
                          <td className="border-r border-gray-300 p-0.5">
                            <Input 
                              value={floor.scy}
                              onChange={(e) => handleFloorChange(idx, 'scy', e.target.value)}
                              className="h-5 text-[10px] border-0 bg-transparent p-1"
                            />
                          </td>
                          <td className="border-r border-gray-300 p-0.5">
                            <Input 
                              value={floor.ct}
                              onChange={(e) => handleFloorChange(idx, 'ct', e.target.value)}
                              className="h-5 text-[10px] border-0 bg-transparent p-1"
                            />
                          </td>
                          <td className="border-r border-gray-300 p-0.5">
                            <Input 
                              value={floor.use}
                              onChange={(e) => handleFloorChange(idx, 'use', e.target.value)}
                              className="h-5 text-[10px] border-0 bg-transparent p-1"
                            />
                          </td>
                          <td className="border-r border-gray-300 p-0.5">
                            <Input 
                              value={floor.area}
                              onChange={(e) => handleFloorChange(idx, 'area', e.target.value)}
                              className="h-5 text-[10px] border-0 bg-transparent p-1"
                            />
                          </td>
                          <td className="border-r border-gray-300 p-0.5">
                            <Input 
                              value={floor.taxLiability}
                              onChange={(e) => handleFloorChange(idx, 'taxLiability', e.target.value)}
                              className="h-5 text-[10px] border-0 bg-transparent p-1"
                            />
                          </td>
                          <td className="p-0.5">
                            <Input 
                              value={floor.renterName}
                              onChange={(e) => handleFloorChange(idx, 'renterName', e.target.value)}
                              className="h-5 text-[10px] border-0 bg-transparent p-1"
                            />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                
                {/* Scroll indicators */}
                <div className="bg-gray-200 border-t border-gray-400 p-1 flex items-center justify-between">
                  <button className="text-gray-600 hover:text-gray-900">
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <div className="flex-1 bg-gray-300 h-1 mx-2"></div>
                  <button className="text-gray-600 hover:text-gray-900">
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Right Section - Media Photos */}
            <div className="col-span-3 space-y-2">
              {/* Property Photo */}
              <div className="border-2 border-gray-400">
                <div className="aspect-[4/3] bg-gray-100 overflow-hidden">
                  <ImageWithFallback 
                    src="https://images.unsplash.com/photo-1712026258065-fa5d5f58584e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9wZXJ0eSUyMGJ1aWxkaW5nJTIwZnJvbnR8ZW58MXx8fHwxNzU5NTE2NzE3fDA&ixlib=rb-4.1.0&q=80&w=1080"
                    alt="Property Photo"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="bg-gray-100 border-t border-gray-400 px-1 py-0.5 text-center">
                  <span className="text-[10px] text-gray-700">PropertyPhoto</span>
                </div>
              </div>

              {/* Sign Photo */}
              <div className="border-2 border-gray-400">
                <div className="aspect-[4/3] bg-gray-50 flex items-center justify-center">
                  <ImageWithFallback 
                    src="https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=400"
                    alt="Sign Photo"
                    className="w-full h-full object-contain p-2"
                  />
                </div>
                <div className="bg-gray-100 border-t border-gray-400 px-1 py-0.5 text-center">
                  <span className="text-[10px] text-gray-700">Sign Photo</span>
                </div>
              </div>

              {/* Plan Photo */}
              <div className="border-2 border-gray-400">
                <div className="aspect-[4/3] bg-gray-50 flex items-center justify-center">
                  <ImageWithFallback 
                    src="https://images.unsplash.com/photo-1721244653580-79577d2822a2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidWlsZGluZyUyMGZsb29yJTIwcGxhbiUyMGJsdWVwcmludHxlbnwxfHx8fDE3NTk5Nzg4MDR8MA&ixlib=rb-4.1.0&q=80&w=1080"
                    alt="Plan Photo"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="bg-gray-100 border-t border-gray-400 px-1 py-0.5 text-center">
                  <span className="text-[10px] text-gray-700">PlanPhoto</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer - Buttons */}
        <div className="flex items-center justify-between px-3 py-1.5 border-t border-gray-300 bg-gray-50 flex-shrink-0">
          <div className="flex items-center gap-3">
            <Button
              onClick={handleSave}
              className="h-7 px-4 text-xs bg-gray-200 hover:bg-gray-300 text-gray-800 border border-gray-400"
            >
              Save
            </Button>
            <Button
              onClick={handleCancel}
              className="h-7 px-4 text-xs bg-gray-200 hover:bg-gray-300 text-gray-800 border border-gray-400"
            >
              Cancel
            </Button>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5">
              <Checkbox 
                id="prop-check" 
                checked={checkboxes.prop}
                onCheckedChange={(checked) => setCheckboxes(prev => ({ ...prev, prop: checked as boolean }))}
                className="h-3.5 w-3.5"
              />
              <Label htmlFor="prop-check" className="text-xs text-gray-700 cursor-pointer">Prop</Label>
            </div>
            <div className="flex items-center gap-1.5">
              <Checkbox 
                id="sign-check" 
                checked={checkboxes.sign}
                onCheckedChange={(checked) => setCheckboxes(prev => ({ ...prev, sign: checked as boolean }))}
                className="h-3.5 w-3.5"
              />
              <Label htmlFor="sign-check" className="text-xs text-gray-700 cursor-pointer">Sign</Label>
            </div>
            <div className="flex items-center gap-1.5">
              <Checkbox 
                id="plan-check" 
                checked={checkboxes.plan}
                onCheckedChange={(checked) => setCheckboxes(prev => ({ ...prev, plan: checked as boolean }))}
                className="h-3.5 w-3.5"
              />
              <Label htmlFor="plan-check" className="text-xs text-gray-700 cursor-pointer">Plan</Label>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button
              className="h-7 px-3 text-xs bg-gray-200 hover:bg-gray-300 text-gray-800 border border-gray-400"
            >
              ◄ Pre
            </Button>
            <Button
              className="h-7 px-3 text-xs bg-gray-200 hover:bg-gray-300 text-gray-800 border border-gray-400"
            >
              Nxt ►
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
