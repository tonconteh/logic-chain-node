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
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { PlusCircle, FileText, Database, ShieldCheck, Copy, Check } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { mockSchemas } from '@/lib/mock-data';

const exampleSchema = {
  fields: [
    { "name": "fullName", "type": "string" },
    { "name": "visitCount", "type": "number" },
  ]
};

export function SchemasView() {
  const { toast } = useToast();
  const [schemas, setSchemas] = useState(mockSchemas);
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState('');

  const handleCreateSchema = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = formData.get('name') as string;
    const fieldsStr = formData.get('fields') as string;

    try {
      const fields = JSON.parse(fieldsStr).fields;
      if (!name || !Array.isArray(fields)) {
        throw new Error('Invalid input');
      }

      const newSchema = {
        id: name.toLowerCase().replace(/\s+/g, '_'),
        name,
        creator: '0x1A2b...9g0',
        fields,
        permissions: { read: [], write: [], admin: ['0x1A2b...9g0'] },
      };
      setSchemas((prev) => [...prev, newSchema]);
      toast({
        title: 'Success!',
        description: `Schema "${name}" created successfully.`,
        variant: 'default',
      });
      setOpen(false);
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to parse schema fields. Please provide valid JSON.',
        variant: 'destructive',
      });
    }
  };
  
  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(text);
    setTimeout(() => setCopied(''), 2000);
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>Schema Management</CardTitle>
          <CardDescription>
            Define and manage data structures for your datastore.
          </CardDescription>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button>
              <PlusCircle className="mr-2 h-4 w-4" />
              Create Schema
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-2xl">
            <DialogHeader>
              <DialogTitle>Create New Schema</DialogTitle>
              <DialogDescription>
                Define a new data structure. Provide a name and a JSON object for the fields.
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleCreateSchema}>
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="name" className="text-right">
                    Name
                  </Label>
                  <Input id="name" name="name" className="col-span-3" placeholder="e.g., Customer Profile" required />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="fields" className="text-right">
                    Fields (JSON)
                  </Label>
                  <Textarea
                    id="fields"
                    name="fields"
                    className="col-span-3 font-mono"
                    rows={10}
                    placeholder={JSON.stringify(exampleSchema, null, 2)}
                    required
                  />
                </div>
              </div>
              <DialogFooter>
                <Button type="submit" className="bg-accent hover:bg-accent/90">Create Schema</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Schema Name</TableHead>
              <TableHead>Creator</TableHead>
              <TableHead>Fields</TableHead>
              <TableHead>Permissions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {schemas.map((schema) => (
              <TableRow key={schema.id}>
                <TableCell className="font-medium">
                  <p>{schema.name}</p>
                  <p className="text-xs text-muted-foreground font-mono">{schema.id}</p>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-sm">{schema.creator.slice(0, 6)}...{schema.creator.slice(-4)}</span>
                    <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => handleCopy(schema.creator)}>
                      {copied === schema.creator ? <Check className="h-4 w-4 text-accent" /> : <Copy className="h-4 w-4" />}
                    </Button>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge variant="secondary">{schema.fields.length} fields</Badge>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="flex items-center gap-1 border-blue-500/50 text-blue-600">
                      <FileText className="h-3 w-3" /> {schema.permissions.read.length}
                    </Badge>
                    <Badge variant="outline" className="flex items-center gap-1 border-green-500/50 text-green-600">
                      <Database className="h-3 w-3" /> {schema.permissions.write.length}
                    </Badge>
                    <Badge variant="outline" className="flex items-center gap-1 border-red-500/50 text-red-600">
                      <ShieldCheck className="h-3 w-3" /> {schema.permissions.admin.length}
                    </Badge>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
