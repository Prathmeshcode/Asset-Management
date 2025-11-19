import React from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "./ui/dialog";
import { Button } from "./ui/button";
import { ScrollArea } from "./ui/scroll-area";
import { History, Calendar, User, FileText, Clock, RotateCcw } from "lucide-react";
import { ChangeHistoryEntry } from "../utils/reassessmentComparison";
import { format } from "date-fns";

interface ChangeHistoryDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  history: ChangeHistoryEntry[];
  onRevertToBaseline: (entry: ChangeHistoryEntry) => void;
}

export default function ChangeHistoryDialog({
  open,
  onOpenChange,
  history,
  onRevertToBaseline,
}: ChangeHistoryDialogProps) {
  const getChangeTypeColor = (changeType: string) => {
    switch (changeType) {
      case 'noChange':
        return 'bg-gray-100 text-gray-700 border-gray-300';
      case 'newFloorOnly':
        return 'bg-blue-100 text-blue-700 border-blue-300';
      case 'constructionTypeChanged':
      case 'useTypeChanged':
        return 'bg-red-100 text-red-700 border-red-300';
      case 'multipleChanges':
        return 'bg-amber-100 text-amber-700 border-amber-300';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-300';
    }
  };

  const getChangeTypeLabel = (changeType: string) => {
    const labels = {
      noChange: 'No Changes',
      newFloorOnly: 'New Floors Added',
      areaChanged: 'Area Changed',
      constructionTypeChanged: 'Construction Type Changed',
      useTypeChanged: 'Use Type Changed',
      multipleChanges: 'Multiple Changes',
    };
    return labels[changeType as keyof typeof labels] || changeType;
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-indigo-700">
            <History className="w-5 h-5" />
            Change History
          </DialogTitle>
          <DialogDescription>
            View all property reassessment changes and revert to previous baselines
          </DialogDescription>
        </DialogHeader>

        <ScrollArea className="h-[600px] pr-4">
          <div className="space-y-3">
            {history.length === 0 && (
              <div className="text-center py-12 text-gray-500">
                <History className="w-12 h-12 mx-auto mb-3 opacity-30" />
                <p>No change history available</p>
                <p className="text-xs mt-1">Changes will appear here as you modify property data</p>
              </div>
            )}

            {history.map((entry, index) => (
              <div
                key={entry.id}
                className="border border-gray-200 rounded-lg p-4 bg-white hover:shadow-md transition-shadow"
              >
                {/* Header */}
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className={`px-2 py-1 rounded text-xs border ${getChangeTypeColor(entry.comparison.changeType)}`}>
                        {getChangeTypeLabel(entry.comparison.changeType)}
                      </span>
                      {index === 0 && (
                        <span className="bg-green-100 text-green-700 px-2 py-1 rounded text-xs border border-green-300">
                          Current
                        </span>
                      )}
                    </div>

                    <p className="text-sm text-gray-700 mb-2">{entry.description}</p>

                    <div className="flex items-center gap-4 text-xs text-gray-500">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        <span>{format(new Date(entry.timestamp), 'MMM dd, yyyy HH:mm:ss')}</span>
                      </div>
                      {entry.userName && (
                        <div className="flex items-center gap-1">
                          <User className="w-3 h-3" />
                          <span>{entry.userName}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {index !== 0 && (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => onRevertToBaseline(entry)}
                      className="flex items-center gap-1 text-xs border-indigo-600 text-indigo-600 hover:bg-indigo-50"
                    >
                      <RotateCcw className="w-3 h-3" />
                      Revert to this
                    </Button>
                  )}
                </div>

                {/* Details */}
                <div className="bg-gray-50 rounded p-3 border border-gray-200">
                  <div className="grid grid-cols-3 gap-3 text-xs">
                    <div>
                      <div className="text-gray-500 mb-1">Baseline Floors</div>
                      <div className="font-medium text-gray-700">{entry.baseline.length}</div>
                    </div>
                    <div>
                      <div className="text-gray-500 mb-1">Current Floors</div>
                      <div className="font-medium text-gray-700">{entry.current.length}</div>
                    </div>
                    <div>
                      <div className="text-gray-500 mb-1">Changes</div>
                      <div className="font-medium text-gray-700">
                        {entry.comparison.newRecords.length > 0 && (
                          <span className="text-blue-600">+{entry.comparison.newRecords.length} new</span>
                        )}
                        {entry.comparison.newRecords.length > 0 && entry.comparison.changedRecords.length > 0 && ', '}
                        {entry.comparison.changedRecords.length > 0 && (
                          <span className="text-amber-600">{entry.comparison.changedRecords.length} modified</span>
                        )}
                        {entry.comparison.newRecords.length === 0 && entry.comparison.changedRecords.length === 0 && (
                          <span className="text-gray-500">None</span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Area Increases */}
                  {entry.comparison.areaIncreases.size > 0 && (
                    <div className="mt-3 pt-3 border-t border-gray-200">
                      <div className="text-gray-500 mb-2 flex items-center gap-1">
                        <FileText className="w-3 h-3" />
                        <span>Area Increases</span>
                      </div>
                      <div className="space-y-1">
                        {Array.from(entry.comparison.areaIncreases.entries()).map(([id, data]) => {
                          const floor = entry.current.find(f => f.id === id);
                          return (
                            <div key={id} className="text-xs text-gray-600 flex items-center gap-2">
                              <span className="font-medium">{floor?.floor || `Floor ${id}`}:</span>
                              <span className="text-gray-500">{data.oldArea.toFixed(2)} sq.ft</span>
                              <span>→</span>
                              <span className="text-green-600 font-medium">{data.newArea.toFixed(2)} sq.ft</span>
                              <span className="bg-green-100 text-green-700 px-1.5 py-0.5 rounded">
                                +{data.increase.toFixed(2)} sq.ft
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
