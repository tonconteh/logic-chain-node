import type { Schema, DataRecord } from './types';

export const mockSchemas: Schema[] = [
  {
    id: 'user_profile',
    name: 'User Profile',
    creator: '0x1A2b3C4d5E6f7A8b9C0d1E2F3a4B5c6D7e8F9g0',
    fields: [
      { name: 'username', type: 'string' },
      { name: 'email', type: 'string' },
      { name: 'age', type: 'number' },
      { name: 'isActive', type: 'boolean' },
    ],
    permissions: {
      read: ['0x1A2b3C4d5E6f7A8b9C0d1E2F3a4B5c6D7e8F9g0', '0x2B3c4D5e6F7a8B9c0D1e2F3a4B5c6D7e8F9g0h1'],
      write: ['0x1A2b3C4d5E6f7A8b9C0d1E2F3a4B5c6D7e8F9g0'],
      admin: ['0x1A2b3C4d5E6f7A8b9C0d1E2F3a4B5c6D7e8F9g0'],
    },
  },
  {
    id: 'product_inventory',
    name: 'Product Inventory',
    creator: '0x1A2b3C4d5E6f7A8b9C0d1E2F3a4B5c6D7e8F9g0',
    fields: [
      { name: 'productName', type: 'string' },
      { name: 'stock', type: 'number' },
      { name: 'inStock', type: 'boolean' },
    ],
    permissions: {
      read: ['0x1A2b3C4d5E6f7A8b9C0d1E2F3a4B5c6D7e8F9g0', '0x3C4d5E6f7A8b9C0d1E2f3A4b5C6d7E8f9G0h2i3'],
      write: ['0x1A2b3C4d5E6f7A8b9C0d1E2F3a4B5c6D7e8F9g0'],
      admin: ['0x1A2b3C4d5E6f7A8b9C0d1E2F3a4B5c6D7e8F9g0'],
    },
  },
  {
    id: 'event_log',
    name: 'Event Log',
    creator: '0x4D5e6F7a8B9c0D1e2F3a4B5c6D7e8F9g0H1i2',
    fields: [
        { name: 'timestamp', type: 'string' },
        { name: 'level', type: 'string' },
        { name: 'message', type: 'string' },
    ],
    permissions: {
        read: ['0x4D5e6F7a8B9c0D1e2F3a4B5c6D7e8F9g0H1i2'],
        write: ['0x4D5e6F7a8B9c0D1e2F3a4B5c6D7e8F9g0H1i2'],
        admin: ['0x4D5e6F7a8B9c0D1e2F3a4B5c6D7e8F9g0H1i2'],
    }
  }
];

export const mockDataRecords: DataRecord[] = [
  {
    id: 'data_1',
    schemaId: 'user_profile',
    payload: { username: 'Alice', email: 'alice@logicchain.dev', age: 30, isActive: true },
    createdAt: '2024-07-29T10:00:00Z',
    createdBy: '0x1A2b3C4d5E6f7A8b9C0d1E2F3a4B5c6D7e8F9g0',
  },
  {
    id: 'data_2',
    schemaId: 'user_profile',
    payload: { username: 'Bob', email: 'bob@logicchain.dev', age: 25, isActive: false },
    createdAt: '2024-07-29T11:00:00Z',
    createdBy: '0x1A2b3C4d5E6f7A8b9C0d1E2F3a4B5c6D7e8F9g0',
  },
  {
    id: 'data_3',
    schemaId: 'product_inventory',
    payload: { productName: 'Quantum Laptop', stock: 50, inStock: true },
    createdAt: '2024-07-28T14:00:00Z',
    createdBy: '0x1A2b3C4d5E6f7A8b9C0d1E2F3a4B5c6D7e8F9g0',
  },
  {
    id: 'data_4',
    schemaId: 'product_inventory',
    payload: { productName: 'Neutrino Mouse', stock: 250, inStock: true },
    createdAt: '2024-07-28T14:05:00Z',
    createdBy: '0x1A2b3C4d5E6f7A8b9C0d1E2F3a4B5c6D7e8F9g0',
  },
    {
    id: 'data_5',
    schemaId: 'event_log',
    payload: { timestamp: '2024-07-30T09:30:00Z', level: 'info', message: 'User logged in' },
    createdAt: '2024-07-30T09:30:00Z',
    createdBy: '0x4D5e6F7a8B9c0D1e2F3a4B5c6D7e8F9g0H1i2',
  },
];
