'use client';

import { useState } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { PlusCircle, Copy, Check } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { mockSchemas, mockDataRecords } from '@/lib/mock-data';
import type { DataRecord } from '@/lib/types';
import { Badge } from '../ui/badge';

export function DataView() {
  const { toast } = useToast();
  const [selectedSchema, setSelectedSchema] = useState<string>(mockSchemas[0]?.id || '');
  const [dataRecords, setDataRecords] = useState<DataRecord[]>(mockDataRecords);
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState('');

  const handleAddData = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const payloadStr = formData.get('payload') as string;

    try {
      const payload = JSON.parse(payloadStr);
      // Basic validation
      if (typeof payload !== 'object' || payload === null) {
        throw new Error('Payload must be a JSON object.');
      }
      
      const schema = mockSchemas.find(s => s.id === selectedSchema);
      if (schema) {
        for (const field of schema.fields) {
            if (!(field.name in payload)) {
                throw new Error(`Missing field in payload: ${field.name}`);
            }
        }
      }


      const newRecord: DataRecord = {
        id: `data_${Date.now()}`,
        schemaId: selectedSchema,
        payload,
        createdAt: new Date().toISOString(),
        createdBy: '0x1A2b...9g0',
      };
      setDataRecords(prev => [newRecord, ...prev]);
      toast({
        title: 'Success!',
        description: 'Data stored successfully.',
      });
      setOpen(false);
    } catch (error: any) {
      toast({
        title: 'Error storing data',
        description: error.message || 'Please provide a valid JSON payload that matches the schema.',
        variant: 'destructive',
      });
    }
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(text);
    setTimeout(() => setCopied(''), 2000);
  };
  
  const getExamplePayload = () => {
    const schema = mockSchemas.find(s => s.id === selectedSchema);
    if (!schema) return "{}";
    const payload: Record<string, any> = {};
    schema.fields.forEach(field => {
        payload[field.name] = 
            field.type === 'string' ? "example text" :
            field.type === 'number' ? 123 :
            field.type === 'boolean' ? true :
            {};
    });
    return JSON.stringify(payload, null, 2);
  }

  const filteredData = dataRecords.filter(
    (record) => record.schemaId === selectedSchema
  );

  return (
    <Card>
      <CardHeader>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <CardTitle>Data Store</CardTitle>
            <CardDescription>
              View and manage records stored on the blockchain.
            </CardDescription>
          </div>
          <div className="flex items-center gap-4">
            <Select value={selectedSchema} onValueChange={setSelectedSchema}>
              <SelectTrigger className="w-[220px]">
                <SelectValue placeholder="Select a schema" />
              </SelectTrigger>
              <SelectContent>
                {mockSchemas.map((schema) => (
                  <SelectItem key={schema.id} value={schema.id}>
                    {schema.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Dialog open={open} onOpenChange={setOpen}>
              <DialogTrigger asChild>
                <Button disabled={!selectedSchema}>
                  <PlusCircle className="mr-2 h-4 w-4" />
                  Add Data
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-2xl">
                <DialogHeader>
                  <DialogTitle>Store New Data</DialogTitle>
                  <DialogDescription>
                    Provide data as a JSON payload to store in the "{mockSchemas.find(s => s.id === selectedSchema)?.name}" schema.
                  </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleAddData}>
                  <div className="grid gap-4 py-4">
                    <Label htmlFor="payload">Payload (JSON)</Label>
                    <Textarea
                      id="payload"
                      name="payload"
                      className="font-mono"
                      rows={12}
                      placeholder={getExamplePayload()}
                      required
                    />
                  </div>
                  <DialogFooter>
                    <Button type="submit" className="bg-accent hover:bg-accent/90">Store Data</Button>
                  </DialogFooter>
                </form>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Record ID</TableHead>
              <TableHead>Payload</TableHead>
              <TableHead>Created At</TableHead>
              <TableHead>Created By</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredData.length > 0 ? (
              filteredData.map((record) => (
                <TableRow key={record.id}>
                  <TableCell className="font-mono text-xs">{record.id}</TableCell>
                  <TableCell>
                    <Badge variant="secondary" className="font-mono text-xs">
                      {Object.keys(record.payload).length} keys
                    </Badge>
                  </TableCell>
                  <TableCell>{new Date(record.createdAt).toLocaleString()}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                        <span className="font-mono text-sm">{record.createdBy.slice(0, 6)}...{record.createdBy.slice(-4)}</span>
                        <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => handleCopy(record.createdBy)}>
                          {copied === record.createdBy ? <Check className="h-4 w-4 text-accent" /> : <Copy className="h-4 w-4" />}
                        </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={4} className="h-24 text-center">
                  No data found for this schema.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
