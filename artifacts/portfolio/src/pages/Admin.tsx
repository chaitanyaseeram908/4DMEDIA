import React, { useState, useEffect } from 'react';
import { useLocation } from 'wouter';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { 
  useListPortfolioItems, 
  useCreatePortfolioItem, 
  useDeletePortfolioItem,
  useListLeads,
  useDeleteLead,
  useGetSettings,
  useUpdateSettings,
  getListPortfolioItemsQueryKey,
  getListLeadsQueryKey,
  getGetSettingsQueryKey
} from '@workspace/api-client-react';
import { useQueryClient } from '@tanstack/react-query';
import { Trash2, Plus, Download } from 'lucide-react';

export default function Admin() {
  const [password, setPassword] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(() => localStorage.getItem('4d_admin_auth') === 'true');
  const [, setLocation] = useLocation();

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <Card className="w-full max-w-md border-border shadow-xl">
          <CardHeader>
            <CardTitle className="text-2xl text-center">4D MEDIA Admin</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={(e) => {
              e.preventDefault();
              if (password === '4dmedia2024') {
                localStorage.setItem('4d_admin_auth', 'true');
                setIsAuthenticated(true);
              } else {
                alert('Incorrect password');
              }
            }} className="space-y-4">
              <Input 
                type="password" 
                placeholder="Enter admin password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <Button type="submit" className="w-full">Login</Button>
              <Button type="button" variant="ghost" className="w-full" onClick={() => setLocation('/')}>Back to Site</Button>
            </form>
          </CardContent>
        </Card>
      </div>
    );
  }

  return <AdminDashboard onLogout={() => {
    localStorage.removeItem('4d_admin_auth');
    setIsAuthenticated(false);
  }} />;
}

function AdminDashboard({ onLogout }: { onLogout: () => void }) {
  const [, setLocation] = useLocation();
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const { data: portfolioItems = [] } = useListPortfolioItems(undefined, { query: { queryKey: getListPortfolioItemsQueryKey() }});
  const deletePortfolioItem = useDeletePortfolioItem();

  const { data: leads = [] } = useListLeads({ query: { queryKey: getListLeadsQueryKey() }});
  const deleteLead = useDeleteLead();

  const exportLeadsCSV = () => {
    if (!leads.length) return;
    const headers = ['Name', 'Email', 'Mobile', 'Service', 'Source', 'Date'];
    const csvContent = [
      headers.join(','),
      ...leads.map(l => `"${l.fullName}","${l.email}","${l.mobile}","${l.service.replace(/"/g, '""')}","${l.source}","${new Date(l.createdAt).toLocaleDateString()}"`)
    ].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', '4dmedia_leads.csv');
    link.click();
  };

  return (
    <div className="min-h-screen bg-muted/30 p-6">
      <div className="max-w-6xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold tracking-tighter">4D <span className="text-primary">ADMIN</span></h1>
          <div className="flex gap-4">
             <Button variant="outline" onClick={() => setLocation('/')}>View Site</Button>
             <Button onClick={onLogout} variant="secondary">Logout</Button>
          </div>
        </div>
        
        <Tabs defaultValue="portfolio" className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-8">
            <TabsTrigger value="portfolio">Portfolio</TabsTrigger>
            <TabsTrigger value="leads">Leads</TabsTrigger>
            <TabsTrigger value="settings">Site Settings</TabsTrigger>
          </TabsList>

          <TabsContent value="portfolio" className="space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-xl font-semibold">Portfolio Manager</h2>
                <p className="text-muted-foreground">Manage your gallery items</p>
              </div>
              <AddPortfolioItemForm />
            </div>

            <Card>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Image</TableHead>
                    <TableHead>Title</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead className="w-[100px]">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {portfolioItems.map(item => (
                    <TableRow key={item.id}>
                      <TableCell>
                        <img src={item.imageUrl} alt={item.title} className="w-16 h-12 object-cover rounded" />
                      </TableCell>
                      <TableCell className="font-medium">{item.title}</TableCell>
                      <TableCell>{item.category}</TableCell>
                      <TableCell>
                        <Button 
                          variant="destructive" 
                          size="icon"
                          onClick={() => {
                            if (confirm('Delete this item?')) {
                              deletePortfolioItem.mutate({ id: item.id }, {
                                onSuccess: () => {
                                  toast({ title: "Deleted" });
                                  queryClient.invalidateQueries({ queryKey: getListPortfolioItemsQueryKey() });
                                }
                              })
                            }
                          }}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                  {portfolioItems.length === 0 && (
                    <TableRow>
                      <TableCell colSpan={4} className="text-center py-8 text-muted-foreground">No items found.</TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </Card>
          </TabsContent>

          <TabsContent value="leads" className="space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-xl font-semibold">Leads Manager</h2>
                <p className="text-muted-foreground">Contact form submissions</p>
              </div>
              <Button onClick={exportLeadsCSV} variant="outline" className="gap-2">
                <Download className="w-4 h-4" /> Export CSV
              </Button>
            </div>

            <Card>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead>Name</TableHead>
                    <TableHead>Contact</TableHead>
                    <TableHead>Service / Needs</TableHead>
                    <TableHead>Source</TableHead>
                    <TableHead className="w-[80px]"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {leads.map(lead => (
                    <TableRow key={lead.id}>
                      <TableCell className="text-muted-foreground whitespace-nowrap">
                        {new Date(lead.createdAt).toLocaleDateString()}
                      </TableCell>
                      <TableCell className="font-medium">{lead.fullName}</TableCell>
                      <TableCell>
                        <div className="text-sm">{lead.email}</div>
                        <div className="text-sm text-muted-foreground">{lead.mobile}</div>
                      </TableCell>
                      <TableCell className="max-w-[300px] truncate">{lead.service}</TableCell>
                      <TableCell>{lead.source}</TableCell>
                      <TableCell>
                        <Button 
                          variant="ghost" 
                          className="text-destructive hover:text-destructive hover:bg-destructive/10"
                          size="icon"
                          onClick={() => {
                            if (confirm('Delete this lead?')) {
                              deleteLead.mutate({ id: lead.id }, {
                                onSuccess: () => {
                                  toast({ title: "Lead deleted" });
                                  queryClient.invalidateQueries({ queryKey: getListLeadsQueryKey() });
                                }
                              })
                            }
                          }}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                  {leads.length === 0 && (
                    <TableRow>
                      <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">No leads yet.</TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </Card>
          </TabsContent>

          <TabsContent value="settings">
            <SettingsForm />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

function AddPortfolioItemForm() {
  const [open, setOpen] = useState(false);
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const createItem = useCreatePortfolioItem();
  
  const [formData, setFormData] = useState({
    title: '', category: '', imageUrl: '', beforeImageUrl: '', afterImageUrl: '', description: '', featured: false
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createItem.mutate({ data: {
      ...formData,
      beforeImageUrl: formData.beforeImageUrl || null,
      afterImageUrl: formData.afterImageUrl || null,
      description: formData.description || null
    }}, {
      onSuccess: () => {
        toast({ title: "Item added" });
        queryClient.invalidateQueries({ queryKey: getListPortfolioItemsQueryKey() });
        setOpen(false);
        setFormData({ title: '', category: '', imageUrl: '', beforeImageUrl: '', afterImageUrl: '', description: '', featured: false });
      }
    });
  };

  if (!open) {
    return <Button onClick={() => setOpen(true)} className="gap-2"><Plus className="w-4 h-4"/> Add New</Button>;
  }

  return (
    <Card className="w-full mb-6 border-primary/20">
      <CardHeader>
        <CardTitle>Add New Portfolio Item</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>Title</Label>
              <Input required value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} />
            </div>
            <div>
              <Label>Category</Label>
              <Input required value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})} placeholder="e.g. Thumbnails" />
            </div>
          </div>
          <div>
            <Label>Image URL (Main)</Label>
            <Input required value={formData.imageUrl} onChange={e => setFormData({...formData, imageUrl: e.target.value})} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>Before Image URL (Optional)</Label>
              <Input value={formData.beforeImageUrl} onChange={e => setFormData({...formData, beforeImageUrl: e.target.value})} />
            </div>
            <div>
              <Label>After Image URL (Optional)</Label>
              <Input value={formData.afterImageUrl} onChange={e => setFormData({...formData, afterImageUrl: e.target.value})} />
            </div>
          </div>
          <div className="flex gap-2 justify-end pt-4">
            <Button type="button" variant="ghost" onClick={() => setOpen(false)}>Cancel</Button>
            <Button type="submit" disabled={createItem.isPending}>Save Item</Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}

function SettingsForm() {
  const { data: settings } = useGetSettings({ query: { queryKey: getGetSettingsQueryKey() }});
  const updateSettings = useUpdateSettings();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const [formData, setFormData] = useState({
    heroHeading: '',
    heroTaglineOptions: '',
    statsDesigns: '',
    statsClients: '',
    statsYears: '',
    statsSatisfaction: ''
  });

  useEffect(() => {
    if (settings) {
      setFormData({
        heroHeading: settings.heroHeading,
        heroTaglineOptions: settings.heroTaglineOptions.join(', '),
        statsDesigns: settings.statsDesigns,
        statsClients: settings.statsClients,
        statsYears: settings.statsYears,
        statsSatisfaction: settings.statsSatisfaction
      });
    }
  }, [settings]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!settings) return;
    updateSettings.mutate({ 
      data: {
        ...formData,
        heroTaglineOptions: formData.heroTaglineOptions.split(',').map(s => s.trim()).filter(Boolean)
      }
    }, {
      onSuccess: () => {
        toast({ title: "Settings updated successfully" });
        queryClient.invalidateQueries({ queryKey: getGetSettingsQueryKey() });
      }
    });
  };

  if (!settings) return null;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Site Settings</CardTitle>
        <CardDescription>Update text and statistics shown on the main site</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-4">
            <h3 className="font-medium border-b pb-2">Hero Section</h3>
            <div>
              <Label>Hero Heading</Label>
              <Input required value={formData.heroHeading} onChange={e => setFormData({...formData, heroHeading: e.target.value})} />
            </div>
            <div>
              <Label>Hero Animated Taglines (comma separated)</Label>
              <Textarea required value={formData.heroTaglineOptions} onChange={e => setFormData({...formData, heroTaglineOptions: e.target.value})} />
            </div>
          </div>
          
          <div className="space-y-4">
            <h3 className="font-medium border-b pb-2">Statistics</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Designs Target (e.g. 999)</Label>
                <Input required value={formData.statsDesigns} onChange={e => setFormData({...formData, statsDesigns: e.target.value})} />
              </div>
              <div>
                <Label>Clients Target</Label>
                <Input required value={formData.statsClients} onChange={e => setFormData({...formData, statsClients: e.target.value})} />
              </div>
              <div>
                <Label>Years Experience Target</Label>
                <Input required value={formData.statsYears} onChange={e => setFormData({...formData, statsYears: e.target.value})} />
              </div>
              <div>
                <Label>Satisfaction %</Label>
                <Input required value={formData.statsSatisfaction} onChange={e => setFormData({...formData, statsSatisfaction: e.target.value})} />
              </div>
            </div>
          </div>

          <Button type="submit" disabled={updateSettings.isPending}>Save Settings</Button>
        </form>
      </CardContent>
    </Card>
  );
}
