'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import {
  Activity,
  Database,
  FileText,
  ShieldCheck,
  User,
} from 'lucide-react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { mockSchemas, mockDataRecords } from '@/lib/mock-data';

const chartData = [
  { day: 'Mon', schemas: 2, data: 10 },
  { day: 'Tue', schemas: 1, data: 15 },
  { day: 'Wed', schemas: 3, data: 8 },
  { day: 'Thu', schemas: 0, data: 22 },
  { day: 'Fri', schemas: 2, data: 18 },
  { day: 'Sat', schemas: 1, data: 30 },
  { day: 'Sun', schemas: 4, data: 25 },
];

const recentActivities = [
  {
    id: 1,
    type: 'SCHEMA_CREATE',
    description: 'Schema "User Activity" created',
    user: '0x3C4d...h2i3',
    time: '2h ago',
  },
  {
    id: 2,
    type: 'DATA_STORE',
    description: 'New data stored in "Product Inventory"',
    user: '0x1A2b...9g0',
    time: '5h ago',
  },
  {
    id: 3,
    type: 'GRANT_ACCESS',
    description: 'Read access granted to 0x... on "User Profile"',
    user: '0x1A2b...9g0',
    time: '1d ago',
  },
    {
    id: 4,
    type: 'DATA_STORE',
    description: 'New data stored in "User Profile"',
    user: '0x1A2b...9g0',
    time: '2d ago',
  },
];

export function DashboardView() {
  const totalSchemas = mockSchemas.length;
  const totalRecords = mockDataRecords.length;
  const totalPermissions = mockSchemas.reduce((acc, s) => acc + s.permissions.read.length + s.permissions.write.length + s.permissions.admin.length, 0);

  return (
    <div className="flex flex-col gap-8">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Schemas</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalSchemas}</div>
            <p className="text-xs text-muted-foreground">+2 since last week</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Data Records</CardTitle>
            <Database className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalRecords}</div>
            <p className="text-xs text-muted-foreground">+180 since last week</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Access Grants</CardTitle>
            <ShieldCheck className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalPermissions}</div>
            <p className="text-xs text-muted-foreground">+5 since last week</p>
          </CardContent>
        </Card>
      </div>
      <div className="grid gap-8 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="h-5 w-5" />
              Weekly Activity
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="day" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip
                  cursor={{ fill: 'hsl(var(--accent) / 0.1)' }}
                  contentStyle={{
                    backgroundColor: 'hsl(var(--background))',
                    borderColor: 'hsl(var(--border))',
                    borderRadius: 'var(--radius)',
                  }}
                />
                <Bar dataKey="schemas" stackId="a" fill="hsl(var(--primary))" name="Schemas" radius={[4, 4, 0, 0]} />
                <Bar dataKey="data" stackId="a" fill="hsl(var(--accent))" name="Data" radius={[4, 4, 0, 0]}/>
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="h-5 w-5" />
              Recent Activities
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableBody>
                {recentActivities.map((activity) => (
                  <TableRow key={activity.id}>
                    <TableCell>
                      <div className="font-medium">{activity.description}</div>
                      <div className="text-sm text-muted-foreground">
                        by {activity.user.slice(0, 6)}...{activity.user.slice(-4)}
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                       <Badge variant={
                          activity.type === 'SCHEMA_CREATE' ? 'default' :
                          activity.type === 'DATA_STORE' ? 'secondary' :
                          'outline'
                        }
                        className={activity.type === 'GRANT_ACCESS' ? 'text-accent border-accent' : ''}
                       >
                         {activity.type.split('_')[0]}
                       </Badge>
                       <p className="text-xs text-muted-foreground mt-1">{activity.time}</p>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
