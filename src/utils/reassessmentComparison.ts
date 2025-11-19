// Utility functions for Property Reassessment Comparison Logic - Row by Row

export interface FloorRecord {
  id: number;
  floor: string;
  constructionYear: number;
  constructionType: string;
  natureTypeBuilding: string;
  carpetAreaSqFt: string;
  carpetAreaSqM: string;
  ocNumber?: string;
  [key: string]: any;
}

export interface ComparisonResult {
  changeType: 'noChange' | 'newFloorOnly' | 'areaChanged' | 'constructionTypeChanged' | 'useTypeChanged' | 'multipleChanges';
  changedRecords: number[];
  newRecords: number[];
  oldAreaRecords: FloorRecord[]; // Records to show in Old Area section
  newAreaRecords: FloorRecord[]; // Records to show in New Area section (includes area increases)
  shouldMoveAll: boolean;
  disableOldSection: boolean;
  changedFields: Map<number, string[]>; // Maps record ID to list of changed field names
  areaIncreases: Map<number, { oldArea: number; newArea: number; increase: number }>; // Track area increases
  timestamp: string; // When this comparison was made
  enableAreaSplitting?: boolean; // If true, show only area increase in New Area
}

/**
 * Compares old baseline data with current data to determine reassessment changes
 * ROW BY ROW: Individual row changes keep old version in Old Area, new version in New Area
 */
export function comparePropertyData(
  oldData: FloorRecord[],
  currentData: FloorRecord[]
): ComparisonResult {
  const result: ComparisonResult = {
    changeType: 'noChange',
    changedRecords: [],
    newRecords: [],
    oldAreaRecords: [],
    newAreaRecords: [],
    shouldMoveAll: false,
    disableOldSection: false,
    changedFields: new Map(),
    areaIncreases: new Map(),
    timestamp: new Date().toISOString(),
  };

  // If no current data, nothing to compare
  if (!currentData || currentData.length === 0) {
    result.oldAreaRecords = oldData || [];
    return result;
  }

  // If no old data, everything is new
  if (!oldData || oldData.length === 0) {
    result.changeType = 'newFloorOnly';
    result.newRecords = currentData.map(r => r.id);
    result.newAreaRecords = currentData.map(r => ({ ...r, _status: 'new' }));
    return result;
  }

  // Create maps for easier lookup
  const oldDataMap = new Map(oldData.map(record => [record.id, record]));
  const currentDataMap = new Map(currentData.map(record => [record.id, record]));

  // Find new records (exist in current but not in old)
  const newRecordIds: number[] = [];
  currentData.forEach(record => {
    if (!oldDataMap.has(record.id)) {
      newRecordIds.push(record.id);
    }
  });

  // Check for CRITICAL CHANGES that require moving entire property
  let hasCriticalConstructionTypeChange = false;
  let hasCriticalUseTypeChange = false;
  const changedRecordIds: number[] = [];

  // Track which records have changes
  oldData.forEach(oldRecord => {
    const currentRecord = currentDataMap.get(oldRecord.id);
    
    if (!currentRecord) {
      // Record was deleted from current data, keep in old
      return;
    }

    const changedFields: string[] = [];

    // Check CRITICAL construction type change (move all)
    if (oldRecord.constructionType !== currentRecord.constructionType) {
      hasCriticalConstructionTypeChange = true;
      changedFields.push('constructionType');
    }

    // Check CRITICAL use type change (move all)
    if (oldRecord.natureTypeBuilding !== currentRecord.natureTypeBuilding) {
      hasCriticalUseTypeChange = true;
      changedFields.push('natureTypeBuilding');
    }

    // Check area changes (NON-CRITICAL - handle floor by floor)
    if (oldRecord.carpetAreaSqFt !== currentRecord.carpetAreaSqFt ||
        oldRecord.carpetAreaSqM !== currentRecord.carpetAreaSqM) {
      changedFields.push('carpetAreaSqFt', 'carpetAreaSqM');
      const oldArea = parseFloat(oldRecord.carpetAreaSqFt) || 0;
      const newArea = parseFloat(currentRecord.carpetAreaSqFt) || 0;
      const increase = newArea - oldArea;
      if (increase > 0) {
        result.areaIncreases.set(oldRecord.id, { oldArea, newArea, increase });
      }
    }

    // Check other non-critical fields
    if (oldRecord.floor !== currentRecord.floor) {
      changedFields.push('floor');
    }
    if (oldRecord.constructionYear !== currentRecord.constructionYear) {
      changedFields.push('constructionYear');
    }
    if (oldRecord.ocNumber !== currentRecord.ocNumber) {
      changedFields.push('ocNumber');
    }

    if (changedFields.length > 0) {
      changedRecordIds.push(oldRecord.id);
      result.changedFields.set(oldRecord.id, changedFields);
    }
  });

  // Store these for later
  result.newRecords = newRecordIds;
  result.changedRecords = changedRecordIds;

  // SCENARIO 4, 5, 6, 7: CRITICAL CHANGES - Move entire property to New Area
  if (hasCriticalConstructionTypeChange) {
    result.changeType = 'constructionTypeChanged';
    result.shouldMoveAll = true;
    result.disableOldSection = true;
    result.oldAreaRecords = oldData.map(r => ({ ...r, _status: 'reference' })); // Keep for reference
    result.newAreaRecords = currentData.map(r => ({ ...r, _status: 'moved_critical' }));
    return result;
  }

  if (hasCriticalUseTypeChange) {
    result.changeType = 'useTypeChanged';
    result.shouldMoveAll = true;
    result.disableOldSection = true;
    result.oldAreaRecords = oldData.map(r => ({ ...r, _status: 'reference' }));
    result.newAreaRecords = currentData.map(r => ({ ...r, _status: 'moved_critical' }));
    return result;
  }

  // SCENARIO 1: No changes at all
  if (newRecordIds.length === 0 && changedRecordIds.length === 0) {
    result.changeType = 'noChange';
    result.oldAreaRecords = oldData.map(r => ({ ...r, _status: 'unchanged' }));
    result.newAreaRecords = [];
    return result;
  }

  // SCENARIO 3: Only new floors added (no modifications to existing)
  if (newRecordIds.length > 0 && changedRecordIds.length === 0) {
    result.changeType = 'newFloorOnly';
    // Old area: all original records unchanged
    result.oldAreaRecords = oldData.map(r => ({ ...r, _status: 'unchanged' }));
    // New area: only the new floors
    result.newAreaRecords = currentData
      .filter(r => newRecordIds.includes(r.id))
      .map(r => ({ ...r, _status: 'new' }));
    return result;
  }

  // SCENARIO 2 & COMBINED: ROW-BY-ROW CHANGES
  // Some records modified (but not critical fields)
  // Area changes are handled floor-by-floor, not as critical changes
  if (changedRecordIds.length > 0) {
    result.changeType = 'multipleChanges';
  } else if (newRecordIds.length > 0) {
    result.changeType = 'newFloorOnly';
  }
  
  // Old Area: Keep unchanged records + OLD versions of modified records
  result.oldAreaRecords = [];
  oldData.forEach(oldRecord => {
    if (changedRecordIds.includes(oldRecord.id)) {
      // This record was modified - keep OLD version in Old Area
      result.oldAreaRecords.push({ ...oldRecord, _status: 'old_version' });
    } else if (currentDataMap.has(oldRecord.id)) {
      // This record is unchanged
      result.oldAreaRecords.push({ ...oldRecord, _status: 'unchanged' });
    }
  });

  // New Area: New records + NEW versions of modified records
  result.newAreaRecords = [];
  currentData.forEach(currentRecord => {
    if (newRecordIds.includes(currentRecord.id)) {
      // Entirely new record
      result.newAreaRecords.push({ ...currentRecord, _status: 'new' });
    } else if (changedRecordIds.includes(currentRecord.id)) {
      // Modified record - show NEW version in New Area
      result.newAreaRecords.push({ ...currentRecord, _status: 'modified' });
    }
  });

  return result;
}

/**
 * Get status badge info for a record
 */
export function getRecordStatus(record: any): {
  status: 'unchanged' | 'new' | 'modified' | 'old_version' | 'reference' | 'moved_critical' | 'area_increase';
  badge: string;
  badgeColor: string;
} {
  const status = record._status || 'unchanged';
  
  const statusMap = {
    unchanged: { status: 'unchanged' as const, badge: '', badgeColor: '' },
    new: { status: 'new' as const, badge: 'NEW', badgeColor: 'bg-blue-500' },
    modified: { status: 'modified' as const, badge: 'UPDATED', badgeColor: 'bg-amber-500' },
    old_version: { status: 'old_version' as const, badge: 'OLD', badgeColor: 'bg-gray-500' },
    reference: { status: 'reference' as const, badge: 'REF', badgeColor: 'bg-gray-400' },
    moved_critical: { status: 'moved_critical' as const, badge: 'REASSESS', badgeColor: 'bg-red-500' },
    area_increase: { status: 'area_increase' as const, badge: 'INCREASE', badgeColor: 'bg-green-500' },
  };

  return statusMap[status] || statusMap.unchanged;
}

/**
 * Get human-readable description of change type
 */
export function getChangeDescription(changeType: ComparisonResult['changeType']): string {
  const descriptions = {
    noChange: 'No changes detected in property data',
    newFloorOnly: 'New floor(s) added to property',
    areaChanged: 'Property area has been modified - Full reassessment required',
    constructionTypeChanged: 'Construction type has changed - Full reassessment required',
    useTypeChanged: 'Type of use has changed - Full reassessment required',
    multipleChanges: 'Multiple property details have been modified',
  };
  return descriptions[changeType];
}

/**
 * Split area increases into separate records
 * For area increases, creates a new row with ONLY the increase amount
 */
export function splitAreaIncreases(
  comparison: ComparisonResult,
  oldData: FloorRecord[],
  currentData: FloorRecord[]
): ComparisonResult {
  if (comparison.areaIncreases.size === 0) {
    return comparison;
  }

  const splitResult = { ...comparison };
  splitResult.newAreaRecords = [];

  // For each modified record with area increase
  comparison.areaIncreases.forEach((areaData, recordId) => {
    const currentRecord = currentData.find(r => r.id === recordId);
    if (!currentRecord) return;

    // Create a new record representing ONLY the increase
    const increaseRecord: FloorRecord = {
      ...currentRecord,
      id: recordId + 10000, // Generate unique ID for increase row
      floor: `${currentRecord.floor} (Increased)`,
      carpetAreaSqFt: areaData.increase.toFixed(2),
      carpetAreaSqM: (areaData.increase * 0.092903).toFixed(2), // Convert to sq.m
      _status: 'area_increase',
      _originalId: recordId,
      _increaseAmount: areaData.increase,
    };

    splitResult.newAreaRecords.push(increaseRecord);
  });

  // Add other new/modified records that aren't area increases
  comparison.newAreaRecords.forEach(record => {
    const hasAreaIncrease = comparison.areaIncreases.has(record.id);
    const changedFields = comparison.changedFields.get(record.id) || [];
    const onlyAreaChange = changedFields.every(field => 
      field === 'carpetAreaSqFt' || field === 'carpetAreaSqM'
    );

    // If only area changed and we're splitting, skip (already added as increase row)
    if (hasAreaIncrease && onlyAreaChange) {
      return;
    }

    // Otherwise include the full record
    splitResult.newAreaRecords.push(record);
  });

  splitResult.enableAreaSplitting = true;
  return splitResult;
}

/**
 * Change History Entry
 */
export interface ChangeHistoryEntry {
  id: string;
  timestamp: string;
  comparison: ComparisonResult;
  baseline: FloorRecord[];
  current: FloorRecord[];
  description: string;
  userName?: string;
}