export interface SchemaField {
  name: string;
  type: 'string' | 'number' | 'boolean' | 'object';
}

export interface Schema {
  id: string;
  name: string;
  creator: string;
  fields: SchemaField[];
  permissions: {
    read: string[];
    write: string[];
    admin: string[];
  };
}

export interface DataRecord {
  id: string;
  schemaId: string;
  payload: Record<string, any>;
  createdAt: string;
  createdBy: string;
}
