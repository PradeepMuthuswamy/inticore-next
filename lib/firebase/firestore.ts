/**
 * Firestore utility functions for CRUD operations
 */

import {
  collection,
  doc,
  getDoc,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  limit,
  Timestamp,
  QueryConstraint,
  DocumentData,
  WithFieldValue,
} from 'firebase/firestore';
import { db } from './config';
import type { CollectionName } from './collections';

/**
 * Generic document interface
 */
export interface FirestoreDocument {
  id: string;
  createdAt: Date;
  updatedAt: Date;
  createdBy?: string;
  updatedBy?: string;
}

/**
 * Convert Firestore timestamp to Date
 */
function convertTimestamps(data: DocumentData): DocumentData {
  const converted: DocumentData = {};
  
  for (const [key, value] of Object.entries(data)) {
    if (value instanceof Timestamp) {
      converted[key] = value.toDate();
    } else if (value && typeof value === 'object' && !Array.isArray(value)) {
      converted[key] = convertTimestamps(value);
    } else {
      converted[key] = value;
    }
  }
  
  return converted;
}

/**
 * Get a single document by ID
 */
export async function getDocument<T extends FirestoreDocument>(
  collectionName: CollectionName,
  documentId: string
): Promise<T | null> {
  try {
    const docRef = doc(db, collectionName, documentId);
    const docSnap = await getDoc(docRef);
    
    if (docSnap.exists()) {
      const data = convertTimestamps(docSnap.data());
      return {
        ...data,
        id: docSnap.id,
      } as T;
    }
    
    return null;
  } catch (error) {
    console.error(`Error getting document from ${collectionName}:`, error);
    throw error;
  }
}

/**
 * Get all documents from a collection
 */
export async function getDocuments<T extends FirestoreDocument>(
  collectionName: CollectionName,
  constraints: QueryConstraint[] = []
): Promise<T[]> {
  try {
    const collectionRef = collection(db, collectionName);
    const q = constraints.length > 0 ? query(collectionRef, ...constraints) : query(collectionRef);
    const querySnapshot = await getDocs(q);
    
    return querySnapshot.docs.map(doc => {
      const data = convertTimestamps(doc.data());
      return {
        ...data,
        id: doc.id,
      } as T;
    });
  } catch (error) {
    console.error(`Error getting documents from ${collectionName}:`, error);
    throw error;
  }
}

/**
 * Create a new document
 */
export async function createDocument<T extends Omit<FirestoreDocument, 'id' | 'createdAt' | 'updatedAt'>>(
  collectionName: CollectionName,
  data: T,
  userId?: string
): Promise<string> {
  try {
    const collectionRef = collection(db, collectionName);
    const now = Timestamp.now();
    
    const docData: WithFieldValue<DocumentData> = {
      ...data,
      createdAt: now,
      updatedAt: now,
      ...(userId && { createdBy: userId, updatedBy: userId }),
    };
    
    const docRef = await addDoc(collectionRef, docData);
    return docRef.id;
  } catch (error) {
    console.error(`Error creating document in ${collectionName}:`, error);
    throw error;
  }
}

/**
 * Update an existing document
 */
export async function updateDocument<T extends Partial<FirestoreDocument>>(
  collectionName: CollectionName,
  documentId: string,
  data: T,
  userId?: string
): Promise<void> {
  try {
    const docRef = doc(db, collectionName, documentId);
    const now = Timestamp.now();
    
    const updateData: WithFieldValue<DocumentData> = {
      ...data,
      updatedAt: now,
      ...(userId && { updatedBy: userId }),
    };
    
    await updateDoc(docRef, updateData);
  } catch (error) {
    console.error(`Error updating document in ${collectionName}:`, error);
    throw error;
  }
}

/**
 * Delete a document
 */
export async function deleteDocument(
  collectionName: CollectionName,
  documentId: string
): Promise<void> {
  try {
    const docRef = doc(db, collectionName, documentId);
    await deleteDoc(docRef);
  } catch (error) {
    console.error(`Error deleting document from ${collectionName}:`, error);
    throw error;
  }
}

/**
 * Query documents with conditions
 */
export async function queryDocuments<T extends FirestoreDocument>(
  collectionName: CollectionName,
  conditions: {
    field: string;
    operator: '==' | '!=' | '<' | '<=' | '>' | '>=' | 'array-contains' | 'in' | 'array-contains-any';
    value: unknown;
  }[],
  orderByField?: string,
  orderDirection: 'asc' | 'desc' = 'asc',
  limitCount?: number
): Promise<T[]> {
  try {
    const collectionRef = collection(db, collectionName);
    const constraints: QueryConstraint[] = conditions.map(({ field, operator, value }) =>
      where(field, operator, value)
    );
    
    if (orderByField) {
      constraints.push(orderBy(orderByField, orderDirection));
    }
    
    if (limitCount) {
      constraints.push(limit(limitCount));
    }
    
    return await getDocuments<T>(collectionName, constraints);
  } catch (error) {
    console.error(`Error querying documents from ${collectionName}:`, error);
    throw error;
  }
}

