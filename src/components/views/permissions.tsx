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
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from '@/components/ui/dialog';
import {
  RadioGroup,
  RadioGroupItem
} from '@/components/ui/radio-group';
import { PlusCircle, ShieldCheck, Copy, Check } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { mockSchemas } from '@/lib/mock-data';
import type { Schema } from '@/lib/types';
import { Badge } from '../ui/badge';

export function PermissionsView() {
  const { toast } = useToast();
  const [schemas, setSchemas] = useState<Schema[]>(mockSchemas);
  const [selectedSchemaId, setSelectedSchemaId] = useState<string>(
    mockSchemas[0]?.id || ''
  );
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState('');

  const selectedSchema = schemas.find((s) => s.id === selectedSchemaId);

  const handleGrantAccess = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!selectedSchema) return;

    const formData = new FormData(event.currentTarget);
    const granteeAddress = formData.get('address') as string;
    const permission = formData.get('permission') as 'read' | 'write' | 'admin';

    if (!granteeAddress || !permission) {
        toast({ title: 'Error', description: 'Address and permission are required.', variant: 'destructive'});
        return;
    }

    setSchemas(schemas.map(s => {
        if (s.id === selectedSchemaId) {
            const newPermissions = {...s.permissions};
            if (!newPermissions[permission].includes(granteeAddress)) {
                newPermissions[permission].push(granteeAddress);
            }
            return {...s, permissions: newPermissions};
        }
        return s;
    }));

    toast({
      title: 'Success!',
      description: `${permission.toUpperCase()} access granted to ${granteeAddress.slice(0,10)}...`,
    });
    setOpen(false);
  };
  
  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(text);
    setTimeout(() => setCopied(''), 2000);
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <CardTitle>Access Control</CardTitle>
            <CardDescription>
              Grant and manage permissions for your data schemas.
            </CardDescription>
          </div>
          <div className="flex items-center gap-4">
            <Select value={selectedSchemaId} onValueChange={setSelectedSchemaId}>
              <SelectTrigger className="w-[220px]">
                <SelectValue placeholder="Select a schema" />
              </SelectTrigger>
              <SelectContent>
                {schemas.map((schema) => (
                  <SelectItem key={schema.id} value={schema.id}>
                    {schema.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Dialog open={open} onOpenChange={setOpen}>
              <DialogTrigger asChild>
                <Button disabled={!selectedSchemaId}>
                  <PlusCircle className="mr-2 h-4 w-4" />
                  Grant Access
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-md">
                <DialogHeader>
                  <DialogTitle>Grant Access</DialogTitle>
                  <DialogDescription>
                    Grant permissions for the "{selectedSchema?.name}" schema.
                  </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleGrantAccess}>
                  <div className="grid gap-4 py-4">
                    <div className="grid gap-2">
                        <Label htmlFor="address">Grantee Address</Label>
                        <Input id="address" name="address" placeholder="0x..." required />
                    </div>
                    <div className="grid gap-2">
                        <Label>Permission Type</Label>
                         <RadioGroup defaultValue="read" name="permission" className="flex gap-4">
                            <div className="flex items-center space-x-2">
                                <RadioGroupItem value="read" id="r-read" />
                                <Label htmlFor="r-read">Read</Label>
                            </div>
                            <div className="flex items-center space-x-2">
                                <RadioGroupItem value="write" id="r-write" />
                                <Label htmlFor="r-write">Write</Label>
                            </div>
                            <div className="flex items-center space-x-2">
                                <RadioGroupItem value="admin" id="r-admin" />
                                <Label htmlFor="r-admin">Admin</Label>
                            </div>
                        </RadioGroup>
                    </div>
                  </div>
                  <DialogFooter>
                    <Button type="submit" className="bg-accent hover:bg-accent/90">Grant Permission</Button>
                  </DialogFooter>
                </form>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {selectedSchema ? (
          <div className="grid gap-6 md:grid-cols-3">
            <div className='space-y-2'>
              <h3 className="font-semibold text-blue-600">Read Access</h3>
              {selectedSchema.permissions.read.map(addr => (
                <div key={addr} className="flex items-center justify-between p-2 rounded-md bg-slate-100 dark:bg-slate-800">
                    <span className="font-mono text-sm">{addr.slice(0,12)}...</span>
                     <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => handleCopy(addr)}>
                      {copied === addr ? <Check className="h-4 w-4 text-accent" /> : <Copy className="h-4 w-4" />}
                    </Button>
                </div>
              ))}
               {selectedSchema.permissions.read.length === 0 && <p className="text-sm text-muted-foreground">No read access granted.</p>}
            </div>
            <div className='space-y-2'>
              <h3 className="font-semibold text-green-600">Write Access</h3>
              {selectedSchema.permissions.write.map(addr => (
                <div key={addr} className="flex items-center justify-between p-2 rounded-md bg-slate-100 dark:bg-slate-800">
                    <span className="font-mono text-sm">{addr.slice(0,12)}...</span>
                     <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => handleCopy(addr)}>
                      {copied === addr ? <Check className="h-4 w-4 text-accent" /> : <Copy className="h-4 w-4" />}
                    </Button>
                </div>
              ))}
              {selectedSchema.permissions.write.length === 0 && <p className="text-sm text-muted-foreground">No write access granted.</p>}
            </div>
            <div className='space-y-2'>
              <h3 className="font-semibold text-red-600">Admin Access</h3>
              {selectedSchema.permissions.admin.map(addr => (
                 <div key={addr} className="flex items-center justify-between p-2 rounded-md bg-slate-100 dark:bg-slate-800">
                    <span className="font-mono text-sm">{addr.slice(0,12)}...</span>
                     <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => handleCopy(addr)}>
                      {copied === addr ? <Check className="h-4 w-4 text-accent" /> : <Copy className="h-4 w-4" />}
                    </Button>
                </div>
              ))}
               {selectedSchema.permissions.admin.length === 0 && <p className="text-sm text-muted-foreground">No admin access granted.</p>}
            </div>
          </div>
        ) : (
          <div className="flex h-48 items-center justify-center">
            <p className="text-muted-foreground">Select a schema to view permissions.</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
