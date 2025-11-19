import { useState } from 'react';
import { Button } from './ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { 
  ChevronsLeft, 
  ChevronLeft, 
  ChevronRight, 
  ChevronsRight,
  RefreshCw,
  Save,
  Printer,
  FileDown,
  Copy,
  Ban,
  Calendar
} from 'lucide-react';

interface BottomActionBarProps {
  currentPage?: number;
  totalPages?: number;
  onPageChange?: (page: number) => void;
  onRefreshTaxes?: () => void;
  onSaveLastRow?: () => void;
}

export default function BottomActionBar({
  currentPage = 280620,
  totalPages = 760328,
  onPageChange,
  onRefreshTaxes,
  onSaveLastRow
}: BottomActionBarProps) {
  const [policyValue, setPolicyValue] = useState<string>('');
  const [actionValue, setActionValue] = useState<string>('');

  const handleFirstPage = () => {
    onPageChange?.(1);
  };

  const handlePreviousPage = () => {
    if (currentPage > 1) {
      onPageChange?.(currentPage - 1);
    }
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      onPageChange?.(currentPage + 1);
    }
  };

  const handleLastPage = () => {
    onPageChange?.(totalPages);
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-gradient-to-r from-slate-100 via-gray-100 to-slate-100 border-t-2 border-slate-300 shadow-[0_-4px_12px_rgba(0,0,0,0.1)]">
      <div className="flex items-center justify-between px-3 py-1.5 gap-3">
        {/* Left Section - Navigation Controls */}
        <div className="flex items-center gap-2">
          {/* First Page */}
          <Button
            variant="outline"
            size="sm"
            onClick={handleFirstPage}
            disabled={currentPage === 1}
            className="h-7 w-7 p-0 bg-white hover:bg-blue-50 border-slate-300 disabled:opacity-50"
            title="First Page"
          >
            <ChevronsLeft className="w-4 h-4 text-blue-600" />
          </Button>

          {/* Previous Page */}
          <Button
            variant="outline"
            size="sm"
            onClick={handlePreviousPage}
            disabled={currentPage === 1}
            className="h-7 w-7 p-0 bg-white hover:bg-blue-50 border-slate-300 disabled:opacity-50"
            title="Previous Page"
          >
            <ChevronLeft className="w-4 h-4 text-blue-600" />
          </Button>

          {/* Page Counter */}
          <div className="bg-white border-2 border-blue-400 rounded px-3 py-0.5 shadow-sm min-w-[140px] text-center">
            <span className="text-blue-700 text-xs">
              <span className="font-semibold">{currentPage.toLocaleString()}</span>
              <span className="mx-1 text-slate-500">of</span>
              <span className="font-semibold">{totalPages.toLocaleString()}</span>
            </span>
          </div>

          {/* Next Page */}
          <Button
            variant="outline"
            size="sm"
            onClick={handleNextPage}
            disabled={currentPage === totalPages}
            className="h-7 w-7 p-0 bg-white hover:bg-blue-50 border-slate-300 disabled:opacity-50"
            title="Next Page"
          >
            <ChevronRight className="w-4 h-4 text-blue-600" />
          </Button>

          {/* Last Page */}
          <Button
            variant="outline"
            size="sm"
            onClick={handleLastPage}
            disabled={currentPage === totalPages}
            className="h-7 w-7 p-0 bg-white hover:bg-blue-50 border-slate-300 disabled:opacity-50"
            title="Last Page"
          >
            <ChevronsRight className="w-4 h-4 text-blue-600" />
          </Button>

          {/* Divider */}
          <div className="h-6 w-px bg-slate-300 mx-1"></div>

          {/* Quick Action Icons */}
          <Button
            variant="outline"
            size="sm"
            className="h-7 w-7 p-0 bg-white hover:bg-green-50 border-slate-300"
            title="Save"
          >
            <Save className="w-4 h-4 text-green-600" />
          </Button>

          <Button
            variant="outline"
            size="sm"
            className="h-7 w-7 p-0 bg-white hover:bg-purple-50 border-slate-300"
            title="Print"
          >
            <Printer className="w-4 h-4 text-purple-600" />
          </Button>

          <Button
            variant="outline"
            size="sm"
            className="h-7 w-7 p-0 bg-white hover:bg-orange-50 border-slate-300"
            title="Export"
          >
            <FileDown className="w-4 h-4 text-orange-600" />
          </Button>

          <Button
            variant="outline"
            size="sm"
            className="h-7 w-7 p-0 bg-white hover:bg-cyan-50 border-slate-300"
            title="Copy"
          >
            <Copy className="w-4 h-4 text-cyan-600" />
          </Button>

          <Button
            variant="outline"
            size="sm"
            className="h-7 w-7 p-0 bg-white hover:bg-red-50 border-slate-300"
            title="Cancel"
          >
            <Ban className="w-4 h-4 text-red-600" />
          </Button>

          <Button
            variant="outline"
            size="sm"
            className="h-7 w-7 p-0 bg-white hover:bg-indigo-50 border-slate-300"
            title="Calendar"
          >
            <Calendar className="w-4 h-4 text-indigo-600" />
          </Button>
        </div>

        {/* Right Section - Actions and Dropdowns */}
        <div className="flex items-center gap-2">
          {/* Refresh Taxes Button */}
          <Button
            onClick={onRefreshTaxes}
            className="h-7 px-3 bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white shadow-md text-xs gap-1.5 border border-orange-600"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Refresh Taxes
          </Button>

          {/* Policy Dropdown */}
          <div className="flex items-center gap-1.5">
            <Select value={policyValue} onValueChange={setPolicyValue}>
              <SelectTrigger className="h-7 w-[140px] bg-white border-slate-300 text-xs">
                <div className="flex items-center gap-1.5">
                  <span className="text-slate-600">Policy</span>
                  <SelectValue />
                </div>
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="policy1">Residential Policy</SelectItem>
                <SelectItem value="policy2">Commercial Policy</SelectItem>
                <SelectItem value="policy3">Industrial Policy</SelectItem>
                <SelectItem value="policy4">Mixed Use Policy</SelectItem>
                <SelectItem value="policy5">Agricultural Policy</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Action Dropdown */}
          <div className="flex items-center gap-1.5">
            <Select value={actionValue} onValueChange={setActionValue}>
              <SelectTrigger className="h-7 w-[140px] bg-white border-slate-300 text-xs">
                <div className="flex items-center gap-1.5">
                  <span className="text-slate-600">Action</span>
                  <SelectValue />
                </div>
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="approve">Approve</SelectItem>
                <SelectItem value="reject">Reject</SelectItem>
                <SelectItem value="pending">Mark as Pending</SelectItem>
                <SelectItem value="review">Send for Review</SelectItem>
                <SelectItem value="archive">Archive</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Save Last Row Button */}
          <Button
            onClick={onSaveLastRow}
            className="h-7 px-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-md text-xs gap-1.5 border border-blue-700"
          >
            <Save className="w-3.5 h-3.5" />
            Save Last Row
          </Button>
        </div>
      </div>
    </div>
  );
}
