/**
 * Firestore collection references
 */

export const COLLECTIONS = {
  // Master Data Collections
  MATERIAL_GRADES: 'materialGrades',
  CONVERSION_RATES: 'conversionRates',
  MACHINES: 'machines',
  HEAT_TREATMENT_RATES: 'heatTreatmentRates',
  SURFACE_TREATMENT_RATES: 'surfaceTreatmentRates',
  TESTING_RATES: 'testingRates',
  CORE_RATES: 'coreRates',
  SHOT_BLASTING_RATES: 'shotBlastingRates',
  OVERHEAD_RATES: 'overheadRates',
  PACKAGING_RATES: 'packagingRates',
  TRANSPORTATION_RATES: 'transportationRates',

  // Operational Collections
  ESTIMATIONS: 'estimations',
  QUOTES: 'quotes',
  USERS: 'users',
  
  // Audit and Logs
  AUDIT_LOGS: 'auditLogs',
  MASTER_DATA_LOGS: 'masterDataLogs',
} as const;

export type CollectionName = typeof COLLECTIONS[keyof typeof COLLECTIONS];

