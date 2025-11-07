// utils/transformDocument.js
/**
 * Transforms MongoDB document(s) to match frontend expectations
 * Converts _id to id and removes MongoDB-specific fields
 */
export const transformDocument = (doc) => {
  if (!doc) return null;

  if (doc.toObject) {
    doc = doc.toObject();
  }

  const { _id, __v, ...rest } = doc;
  return {
    id: _id?.toString() || _id,
    ...rest,
  };
};

export const transformDocuments = (docs) => {
  if (!docs) return [];
  if (!Array.isArray(docs)) return [transformDocument(docs)];

  return docs.map((doc) => transformDocument(doc));
};
