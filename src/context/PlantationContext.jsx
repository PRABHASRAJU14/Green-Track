import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  PLANTATION_TYPES, 
  INITIAL_PLANTATIONS, 
  INITIAL_TREES, 
  DEMO_USER,
  generateNextTreeId,
  getCropCode 
} from '../mock/initialData';

const PlantationContext = createContext();

const STORAGE_KEYS = {
  SELECTED_TYPES: 'greentrack_selected_types',
  PLANTATIONS: 'greentrack_plantations',
  TREES: 'greentrack_trees',
  USER: 'greentrack_user',
  ONBOARDED: 'greentrack_onboarded'
};

function getMonthYearLabel(dateStr) {
  if (!dateStr) return 'Current Month';
  const d = new Date(dateStr);
  if (isNaN(d.getTime())) return dateStr;
  return d.toLocaleString('en-US', { month: 'long', year: 'numeric' });
}

export function PlantationProvider({ children }) {
  // Initialize state with localStorage fallback to initialData
  const [selectedPlantationTypes, setSelectedPlantationTypesState] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.SELECTED_TYPES);
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { console.error(e); }
    }
    return ['Palm Oil', 'Coconut', 'Mango', 'Orange', 'Apple'];
  });

  const [isOnboarded, setIsOnboarded] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.ONBOARDED);
    return saved ? JSON.parse(saved) : false;
  });

  const [plantations, setPlantations] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.PLANTATIONS);
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { console.error(e); }
    }
    return INITIAL_PLANTATIONS;
  });

  const [trees, setTrees] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.TREES);
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { console.error(e); }
    }
    return INITIAL_TREES;
  });

  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.USER);
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { console.error(e); }
    }
    return DEMO_USER;
  });

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.SELECTED_TYPES, JSON.stringify(selectedPlantationTypes));
  }, [selectedPlantationTypes]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.PLANTATIONS, JSON.stringify(plantations));
  }, [plantations]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.TREES, JSON.stringify(trees));
  }, [trees]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.ONBOARDED, JSON.stringify(isOnboarded));
  }, [isOnboarded]);

  // Actions
  const setSelectedPlantationTypes = (typesArray) => {
    setSelectedPlantationTypesState(typesArray);
    setIsOnboarded(true);
  };

  const togglePlantationType = (typeName) => {
    setSelectedPlantationTypesState((prev) => {
      if (prev.includes(typeName)) {
        if (prev.length === 1) return prev;
        return prev.filter(t => t !== typeName);
      } else {
        return [...prev, typeName];
      }
    });
  };

  const addPlantation = (plantationData) => {
    const newId = `PL-${Date.now().toString().slice(-4)}`;
    const newPlantation = {
      id: newId,
      treeCount: 0,
      yearPlanted: new Date().getFullYear(),
      status: 'Active',
      ...plantationData
    };
    setPlantations(prev => [newPlantation, ...prev]);
    return newPlantation;
  };

  const updatePlantation = (id, updatedData) => {
    setPlantations(prev => prev.map(p => p.id === id ? { ...p, ...updatedData } : p));
  };

  const deletePlantation = (id) => {
    setPlantations(prev => prev.filter(p => p.id !== id));
    setTrees(prev => prev.filter(t => t.plantationId !== id));
  };

  // Auto Tree ID Generator Helper using current state
  const getNextAvailableTreeId = (plantationType) => {
    return generateNextTreeId(plantationType, trees);
  };

  const addTree = (treeData) => {
    const pType = treeData.plantationType || 'Palm Oil';
    const autoTagId = treeData.tagId && treeData.tagId.startsWith('GT-') 
      ? treeData.tagId 
      : generateNextTreeId(pType, trees);

    const todayStr = new Date().toISOString().split('T')[0];
    const monthName = new Date().toLocaleString('en-US', { month: 'long' });
    const yearStr = new Date().getFullYear().toString();

    const initialInsp = {
      id: `insp-${Date.now()}`,
      date: treeData.plantedDate || todayStr,
      month: monthName,
      year: yearStr,
      monthYear: getMonthYearLabel(treeData.plantedDate || todayStr),
      heightMeters: parseFloat(treeData.heightMeters) || 1.0,
      healthStatus: treeData.healthStatus || 'Healthy',
      notes: treeData.notes || 'Initial tree registration.',
      inspector: user.name || 'Farm Owner'
    };

    const newId = `TREE-${Date.now().toString().slice(-6)}`;
    const newTree = {
      ...treeData,
      id: newId,
      tagId: autoTagId, // Enforce unchanged unique Tree ID
      inspectionHistory: [initialInsp],
      healthLogs: [{
        id: `hl-${Date.now()}`,
        date: initialInsp.date,
        inspector: user.name,
        status: initialInsp.healthStatus,
        observation: initialInsp.notes,
        action: 'Planted & Registered'
      }],
      yieldLogs: []
    };

    setTrees(prev => [newTree, ...prev]);

    if (treeData.plantationId) {
      setPlantations(prev => prev.map(p => {
        if (p.id === treeData.plantationId) {
          return { ...p, treeCount: (p.treeCount || 0) + 1 };
        }
        return p;
      }));
    }

    return newTree;
  };

  const updateTree = (id, updatedData) => {
    setTrees(prev => prev.map(t => {
      if (t.id === id) {
        const todayStr = new Date().toISOString().split('T')[0];
        const monthName = new Date().toLocaleString('en-US', { month: 'long' });
        const yearStr = new Date().getFullYear().toString();

        const newInspEntry = {
          id: `insp-${Date.now()}`,
          date: todayStr,
          month: monthName,
          year: yearStr,
          monthYear: getMonthYearLabel(todayStr),
          heightMeters: updatedData.heightMeters !== undefined && !isNaN(parseFloat(updatedData.heightMeters)) 
            ? parseFloat(updatedData.heightMeters) 
            : t.heightMeters,
          healthStatus: updatedData.healthStatus || t.healthStatus,
          notes: updatedData.notes ? updatedData.notes : `Tree details updated.`,
          inspector: user.name || 'Farm Inspector'
        };

        // Existing history preserved intact (DO NOT DELETE PREVIOUS HISTORY)
        const existingHistory = t.inspectionHistory || [];
        const updatedHistory = [newInspEntry, ...existingHistory];

        const autoLog = {
          id: `hl-${Date.now()}`,
          date: todayStr,
          inspector: user.name,
          status: newInspEntry.healthStatus,
          observation: newInspEntry.notes,
          action: 'Record Update'
        };

        return {
          ...t,
          ...updatedData,
          tagId: t.tagId, // Tree ID remains unchanged!
          healthStatus: newInspEntry.healthStatus, // Current status represents latest inspection
          heightMeters: newInspEntry.heightMeters, // Current height represents latest inspection
          lastInspected: todayStr,
          inspectionHistory: updatedHistory,
          healthLogs: [autoLog, ...(t.healthLogs || [])]
        };
      }
      return t;
    }));
  };

  const deleteTree = (id) => {
    const targetTree = trees.find(t => t.id === id);
    if (targetTree && targetTree.plantationId) {
      setPlantations(prev => prev.map(p => {
        if (p.id === targetTree.plantationId && p.treeCount > 0) {
          return { ...p, treeCount: p.treeCount - 1 };
        }
        return p;
      }));
    }
    setTrees(prev => prev.filter(t => t.id !== id));
  };

  const addInspectionRecord = (treeId, record) => {
    setTrees(prev => prev.map(t => {
      if (t.id === treeId) {
        const dateStr = record.date || new Date().toISOString().split('T')[0];
        const monthName = new Date(dateStr).toLocaleString('en-US', { month: 'long' });
        const yearStr = new Date(dateStr).getFullYear().toString();

        const newInspEntry = {
          id: `insp-${Date.now()}`,
          date: dateStr,
          month: monthName,
          year: yearStr,
          monthYear: getMonthYearLabel(dateStr),
          heightMeters: record.heightMeters !== undefined && !isNaN(parseFloat(record.heightMeters)) 
            ? parseFloat(record.heightMeters) 
            : t.heightMeters,
          healthStatus: record.healthStatus || t.healthStatus,
          notes: record.notes || record.observation || 'Monthly inspection check.',
          inspector: record.inspector || user.name || 'Inspector'
        };

        // Do NOT delete previous history
        const existingHistory = t.inspectionHistory || [];
        const updatedHistory = [newInspEntry, ...existingHistory];

        return {
          ...t,
          healthStatus: newInspEntry.healthStatus, // Current status = latest inspection
          heightMeters: newInspEntry.heightMeters,
          lastInspected: dateStr,
          inspectionHistory: updatedHistory,
          healthLogs: [
            {
              id: `hl-${Date.now()}`,
              date: dateStr,
              inspector: newInspEntry.inspector,
              status: newInspEntry.healthStatus,
              observation: newInspEntry.notes,
              action: 'Monthly Inspection'
            },
            ...(t.healthLogs || [])
          ]
        };
      }
      return t;
    }));
  };

  const addHealthLog = (treeId, logEntry) => {
    addInspectionRecord(treeId, {
      date: logEntry.date,
      status: logEntry.status,
      observation: logEntry.observation,
      notes: logEntry.observation,
      inspector: logEntry.inspector
    });
  };

  const addYieldLog = (treeId, yieldEntry) => {
    setTrees(prev => prev.map(t => {
      if (t.id === treeId) {
        const newYield = {
          id: `yl-${Date.now()}`,
          date: yieldEntry.date || new Date().toISOString().split('T')[0],
          weightKg: parseFloat(yieldEntry.weightKg) || 0,
          quality: yieldEntry.quality || 'Grade A',
          harvester: yieldEntry.harvester || user.name,
          notes: yieldEntry.notes || ''
        };
        return {
          ...t,
          yieldLogs: [newYield, ...(t.yieldLogs || [])]
        };
      }
      return t;
    }));
  };

  const resetToDefaults = () => {
    localStorage.removeItem(STORAGE_KEYS.SELECTED_TYPES);
    localStorage.removeItem(STORAGE_KEYS.PLANTATIONS);
    localStorage.removeItem(STORAGE_KEYS.TREES);
    localStorage.removeItem(STORAGE_KEYS.ONBOARDED);
    setSelectedPlantationTypesState(['Palm Oil', 'Coconut', 'Mango', 'Orange', 'Apple']);
    setPlantations(INITIAL_PLANTATIONS);
    setTrees(INITIAL_TREES);
    setIsOnboarded(false);
  };

  // Helper getters
  const filteredTrees = trees.filter(t => 
    selectedPlantationTypes.length === 0 || selectedPlantationTypes.includes(t.plantationType)
  );

  const filteredPlantations = plantations.filter(p =>
    selectedPlantationTypes.length === 0 || selectedPlantationTypes.includes(p.type)
  );

  return (
    <PlantationContext.Provider
      value={{
        plantationTypes: PLANTATION_TYPES,
        selectedPlantationTypes,
        setSelectedPlantationTypes,
        togglePlantationType,
        isOnboarded,
        setIsOnboarded,
        plantations,
        filteredPlantations,
        addPlantation,
        updatePlantation,
        deletePlantation,
        trees,
        filteredTrees,
        getNextAvailableTreeId,
        addTree,
        updateTree,
        deleteTree,
        addInspectionRecord,
        addHealthLog,
        addYieldLog,
        user,
        setUser,
        resetToDefaults
      }}
    >
      {children}
    </PlantationContext.Provider>
  );
}

export function usePlantation() {
  const context = useContext(PlantationContext);
  if (!context) {
    throw new Error('usePlantation must be used within a PlantationProvider');
  }
  return context;
}
