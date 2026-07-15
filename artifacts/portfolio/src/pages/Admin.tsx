import React, { useState, useEffect, useRef } from 'react';
import { useLocation } from 'wouter';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import {
  useListPortfolioItems,
  useCreatePortfolioItem,
  useDeletePortfolioItem,
  useListLeads,
  useDeleteLead,
  useGetSettings,
  useUpdateSettings,
  useListComparisons,
  useCreateComparison,
  useDeleteComparison,
  getListPortfolioItemsQueryKey,
  getListLeadsQueryKey,
  getGetSettingsQueryKey,
  getListComparisonsQueryKey,
} from '@workspace/api-client-react';
import { useQueryClient } from '@tanstack/react-query';
import { Trash2, Plus, Download, Upload, X, ArrowLeftRight, Image } from 'lucide-react';

const PORTFOLIO_CATEGORIES = ['YouTube Thumbnails', 'Posters', 'Logos', 'Banners', 'Social Media Designs'];

export default function Admin() {
  const [password, setPassword] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(() => localStorage.getItem('4d_admin_auth') === 'true');
  const [, setLocation] = useLocation();

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <Card className="w-full max-w-md border-border shadow-xl">
          <CardHeader>
            <div className="text-center mb-4">
              <div className="text-3xl font-bold tracking-tighter">4D <span className="text-primary">MEDIA</span></div>
            </div>
            <CardTitle className="text-xl text-center text-muted-foreground">Admin Dashboard</CardTitle>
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
                autoFocus
              />
              <Button type="submit" className="w-full bg-primary">Login</Button>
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

  const { data: portfolioItems = [] } = useListPortfolioItems(undefined, { query: { queryKey: getListPortfolioItemsQueryKey() } });
  const deletePortfolioItem = useDeletePortfolioItem();

  const { data: leads = [] } = useListLeads({ query: { queryKey: getListLeadsQueryKey() } });
  const deleteLead = useDeleteLead();

  const { data: comparisons = [] } = useListComparisons({ query: { queryKey: getListComparisonsQueryKey() } });
  const deleteComparison = useDeleteComparison();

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
    <div className="min-h-screen bg-muted/30 p-4 md:p-6">
      <div className="max-w-6xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold tracking-tighter">4D <span className="text-primary">ADMIN</span></h1>
          <div className="flex gap-3">
            <Button variant="outline" onClick={() => setLocation('/')} className="text-sm">View Site</Button>
            <Button onClick={onLogout} variant="secondary" className="text-sm">Logout</Button>
          </div>
        </div>

        <Tabs defaultValue="portfolio" className="w-full">
          <TabsList className="grid w-full grid-cols-4 mb-8 h-auto">
            <TabsTrigger value="portfolio" className="text-xs sm:text-sm py-2">Portfolio</TabsTrigger>
            <TabsTrigger value="comparisons" className="text-xs sm:text-sm py-2">Before/After</TabsTrigger>
            <TabsTrigger value="leads" className="text-xs sm:text-sm py-2">Leads</TabsTrigger>
            <TabsTrigger value="settings" className="text-xs sm:text-sm py-2">Settings</TabsTrigger>
          </TabsList>

          {/* Portfolio Tab */}
          <TabsContent value="portfolio" className="space-y-6">
            <div className="flex justify-between items-start gap-4 flex-wrap">
              <div>
                <h2 className="text-xl font-semibold">Portfolio Manager</h2>
                <p className="text-muted-foreground text-sm">Manage your gallery images and categories</p>
              </div>
              <AddPortfolioItemForm onAdded={() => queryClient.invalidateQueries({ queryKey: getListPortfolioItemsQueryKey() })} />
            </div>

            <Card>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-20">Image</TableHead>
                    <TableHead>Title</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead className="w-20">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {portfolioItems.map(item => (
                    <TableRow key={item.id}>
                      <TableCell>
                        <img src={item.imageUrl} alt={item.title} className="w-16 h-12 object-cover rounded-lg" onError={(e) => { (e.target as HTMLImageElement).src = 'https://placehold.co/64x48?text=img'; }} />
                      </TableCell>
                      <TableCell className="font-medium">{item.title}</TableCell>
                      <TableCell>
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary/10 text-primary">
                          {item.category}
                        </span>
                      </TableCell>
                      <TableCell>
                        <Button
                          variant="destructive" size="icon"
                          onClick={() => {
                            if (confirm('Delete this portfolio item?')) {
                              deletePortfolioItem.mutate({ id: item.id }, {
                                onSuccess: () => {
                                  toast({ title: "Deleted" });
                                  queryClient.invalidateQueries({ queryKey: getListPortfolioItemsQueryKey() });
                                }
                              });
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
                      <TableCell colSpan={4} className="text-center py-12 text-muted-foreground">
                        <Image className="w-8 h-8 mx-auto mb-2 opacity-50" />
                        No portfolio items yet. Add your first one above.
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </Card>
          </TabsContent>

          {/* Before/After Tab */}
          <TabsContent value="comparisons" className="space-y-6">
            <div className="flex justify-between items-start gap-4 flex-wrap">
              <div>
                <h2 className="text-xl font-semibold">Before/After Manager</h2>
                <p className="text-muted-foreground text-sm">Manage comparison sliders shown in the Transformation section</p>
              </div>
              <AddComparisonForm onAdded={() => queryClient.invalidateQueries({ queryKey: getListComparisonsQueryKey() })} />
            </div>

            <Card>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Before</TableHead>
                    <TableHead>After</TableHead>
                    <TableHead>Title</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead className="w-20">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {comparisons.map(item => (
                    <TableRow key={item.id}>
                      <TableCell>
                        <img src={item.beforeImageUrl} alt="Before" className="w-16 h-12 object-cover rounded-lg" onError={(e) => { (e.target as HTMLImageElement).src = 'https://placehold.co/64x48?text=before'; }} />
                      </TableCell>
                      <TableCell>
                        <img src={item.afterImageUrl} alt="After" className="w-16 h-12 object-cover rounded-lg" onError={(e) => { (e.target as HTMLImageElement).src = 'https://placehold.co/64x48?text=after'; }} />
                      </TableCell>
                      <TableCell className="font-medium">{item.title}</TableCell>
                      <TableCell>
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary/10 text-primary">
                          {item.category}
                        </span>
                      </TableCell>
                      <TableCell>
                        <Button
                          variant="destructive" size="icon"
                          onClick={() => {
                            if (confirm('Delete this comparison?')) {
                              deleteComparison.mutate({ id: item.id }, {
                                onSuccess: () => {
                                  toast({ title: "Deleted" });
                                  queryClient.invalidateQueries({ queryKey: getListComparisonsQueryKey() });
                                }
                              });
                            }
                          }}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                  {comparisons.length === 0 && (
                    <TableRow>
                      <TableCell colSpan={5} className="text-center py-12 text-muted-foreground">
                        <ArrowLeftRight className="w-8 h-8 mx-auto mb-2 opacity-50" />
                        No comparisons yet. Add your first one above.
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </Card>
          </TabsContent>

          {/* Leads Tab */}
          <TabsContent value="leads" className="space-y-6">
            <div className="flex justify-between items-center flex-wrap gap-4">
              <div>
                <h2 className="text-xl font-semibold">Leads Manager</h2>
                <p className="text-muted-foreground text-sm">{leads.length} total submissions</p>
              </div>
              <Button onClick={exportLeadsCSV} variant="outline" className="gap-2 text-sm">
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
                    <TableHead className="w-16"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {leads.map(lead => (
                    <TableRow key={lead.id}>
                      <TableCell className="text-muted-foreground whitespace-nowrap text-sm">
                        {new Date(lead.createdAt).toLocaleDateString()}
                      </TableCell>
                      <TableCell className="font-medium">{lead.fullName}</TableCell>
                      <TableCell>
                        <div className="text-sm">{lead.email}</div>
                        <div className="text-sm text-muted-foreground">{lead.mobile}</div>
                      </TableCell>
                      <TableCell className="max-w-[200px] truncate text-sm">{lead.service}</TableCell>
                      <TableCell className="text-sm">{lead.source}</TableCell>
                      <TableCell>
                        <Button
                          variant="ghost" className="text-destructive hover:text-destructive hover:bg-destructive/10" size="icon"
                          onClick={() => {
                            if (confirm('Delete this lead?')) {
                              deleteLead.mutate({ id: lead.id }, {
                                onSuccess: () => {
                                  toast({ title: "Lead deleted" });
                                  queryClient.invalidateQueries({ queryKey: getListLeadsQueryKey() });
                                }
                              });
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
                      <TableCell colSpan={6} className="text-center py-12 text-muted-foreground">No leads yet. They'll appear here when visitors contact you.</TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </Card>
          </TabsContent>

          {/* Settings Tab */}
          <TabsContent value="settings">
            <SettingsForm />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

function ImageUploadField({ label, value, onChange }: { label: string; value: string; onChange: (url: string) => void }) {
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFile = async (file: File) => {
    if (!file) return;
    setUploading(true);
    try {
      const res = await fetch('/api/storage/uploads/request-url', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: file.name, size: file.size, contentType: file.type }),
      });
      if (!res.ok) throw new Error('Failed to get upload URL');
      const { uploadURL, objectPath } = await res.json();

      await fetch(uploadURL, {
        method: 'PUT',
        headers: { 'Content-Type': file.type },
        body: file,
      });

      onChange(`/api/storage${objectPath}`);
    } catch {
      alert('Upload failed. Please try again.');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-2">
      <Label>{label}</Label>
      <div className="flex gap-2">
        <Input
          value={value}
          onChange={e => onChange(e.target.value)}
          placeholder="Paste image URL or upload below"
          className="flex-1 text-sm"
        />
        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled={uploading}
          onClick={() => fileInputRef.current?.click()}
          className="gap-2 shrink-0"
        >
          <Upload className="w-4 h-4" />
          {uploading ? 'Uploading...' : 'Upload'}
        </Button>
      </div>
      {value && (
        <div className="flex items-center gap-2 mt-2">
          <img src={value} alt="preview" className="w-20 h-14 object-cover rounded-lg border" onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }} />
          <button type="button" onClick={() => onChange('')} className="text-muted-foreground hover:text-destructive transition-colors">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={e => { const f = e.target.files?.[0]; if (f) handleFile(f); e.target.value = ''; }}
      />
    </div>
  );
}

function AddPortfolioItemForm({ onAdded }: { onAdded: () => void }) {
  const [open, setOpen] = useState(false);
  const { toast } = useToast();
  const createItem = useCreatePortfolioItem();

  const [formData, setFormData] = useState({
    title: '', category: 'YouTube Thumbnails', imageUrl: '', description: '', featured: false
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.imageUrl) { alert('Please provide an image URL or upload an image.'); return; }
    createItem.mutate({ data: {
      ...formData,
      beforeImageUrl: null,
      afterImageUrl: null,
      description: formData.description || null
    }}, {
      onSuccess: () => {
        toast({ title: "Item added to portfolio" });
        onAdded();
        setOpen(false);
        setFormData({ title: '', category: 'YouTube Thumbnails', imageUrl: '', description: '', featured: false });
      }
    });
  };

  if (!open) {
    return <Button onClick={() => setOpen(true)} className="gap-2 bg-primary"><Plus className="w-4 h-4" /> Add Item</Button>;
  }

  return (
    <Card className="w-full mb-6 border-primary/20">
      <CardHeader>
        <div className="flex justify-between items-center">
          <CardTitle className="text-lg">Add Portfolio Item</CardTitle>
          <button onClick={() => setOpen(false)} className="text-muted-foreground hover:text-foreground"><X className="w-5 h-5" /></button>
        </div>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Title *</Label>
              <Input required value={formData.title} onChange={e => setFormData({ ...formData, title: e.target.value })} placeholder="e.g. Gaming Thumbnail" />
            </div>
            <div className="space-y-2">
              <Label>Category *</Label>
              <Select value={formData.category} onValueChange={v => setFormData({ ...formData, category: v })}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {PORTFOLIO_CATEGORIES.map(cat => <SelectItem key={cat} value={cat}>{cat}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
          </div>
          <ImageUploadField label="Portfolio Image *" value={formData.imageUrl} onChange={v => setFormData({ ...formData, imageUrl: v })} />
          <div className="space-y-2">
            <Label>Description (optional)</Label>
            <Input value={formData.description} onChange={e => setFormData({ ...formData, description: e.target.value })} placeholder="Brief description of the project" />
          </div>
          <div className="flex gap-2 justify-end pt-2">
            <Button type="button" variant="ghost" onClick={() => setOpen(false)}>Cancel</Button>
            <Button type="submit" disabled={createItem.isPending} className="bg-primary">
              {createItem.isPending ? 'Saving...' : 'Save Item'}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}

function AddComparisonForm({ onAdded }: { onAdded: () => void }) {
  const [open, setOpen] = useState(false);
  const { toast } = useToast();
  const createComparison = useCreateComparison();

  const [formData, setFormData] = useState({
    title: '', category: 'YouTube Thumbnails', beforeImageUrl: '', afterImageUrl: '', sortOrder: 0
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.beforeImageUrl || !formData.afterImageUrl) {
      alert('Please provide both before and after images.');
      return;
    }
    createComparison.mutate({ data: formData }, {
      onSuccess: () => {
        toast({ title: "Comparison added" });
        onAdded();
        setOpen(false);
        setFormData({ title: '', category: 'YouTube Thumbnails', beforeImageUrl: '', afterImageUrl: '', sortOrder: 0 });
      }
    });
  };

  if (!open) {
    return <Button onClick={() => setOpen(true)} className="gap-2 bg-primary"><Plus className="w-4 h-4" /> Add Comparison</Button>;
  }

  return (
    <Card className="w-full mb-6 border-primary/20">
      <CardHeader>
        <div className="flex justify-between items-center">
          <CardTitle className="text-lg">Add Before/After Comparison</CardTitle>
          <button onClick={() => setOpen(false)} className="text-muted-foreground hover:text-foreground"><X className="w-5 h-5" /></button>
        </div>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Title *</Label>
              <Input required value={formData.title} onChange={e => setFormData({ ...formData, title: e.target.value })} placeholder="e.g. Thumbnail Transformation" />
            </div>
            <div className="space-y-2">
              <Label>Category *</Label>
              <Select value={formData.category} onValueChange={v => setFormData({ ...formData, category: v })}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {PORTFOLIO_CATEGORIES.map(cat => <SelectItem key={cat} value={cat}>{cat}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
          </div>
          <ImageUploadField label="Before Image *" value={formData.beforeImageUrl} onChange={v => setFormData({ ...formData, beforeImageUrl: v })} />
          <ImageUploadField label="After Image *" value={formData.afterImageUrl} onChange={v => setFormData({ ...formData, afterImageUrl: v })} />
          <div className="space-y-2">
            <Label>Sort Order (lower = first)</Label>
            <Input type="number" value={formData.sortOrder} onChange={e => setFormData({ ...formData, sortOrder: Number(e.target.value) })} />
          </div>
          <div className="flex gap-2 justify-end pt-2">
            <Button type="button" variant="ghost" onClick={() => setOpen(false)}>Cancel</Button>
            <Button type="submit" disabled={createComparison.isPending} className="bg-primary">
              {createComparison.isPending ? 'Saving...' : 'Save Comparison'}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}

function SettingsForm() {
  const { data: settings } = useGetSettings({ query: { queryKey: getGetSettingsQueryKey() } });
  const updateSettings = useUpdateSettings();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const [formData, setFormData] = useState({
    heroHeading: '',
    heroTaglineOptions: '',
    statsDesigns: '',
    statsClients: '',
    statsYears: '',
    statsSatisfaction: '',
    whatsappNumber: '',
    instagramUrl: '',
    youtubeUrl: '',
    emailAddress: '',
  });

  useEffect(() => {
    if (settings) {
      setFormData({
        heroHeading: settings.heroHeading,
        heroTaglineOptions: settings.heroTaglineOptions.join(', '),
        statsDesigns: settings.statsDesigns,
        statsClients: settings.statsClients,
        statsYears: settings.statsYears,
        statsSatisfaction: settings.statsSatisfaction,
        whatsappNumber: settings.whatsappNumber || '',
        instagramUrl: settings.instagramUrl || '',
        youtubeUrl: settings.youtubeUrl || '',
        emailAddress: settings.emailAddress || '',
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
        toast({ title: "Settings saved" });
        queryClient.invalidateQueries({ queryKey: getGetSettingsQueryKey() });
      }
    });
  };

  if (!settings) return <div className="py-12 text-center text-muted-foreground">Loading settings...</div>;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Site Settings</CardTitle>
        <CardDescription>Update text, statistics, and contact details shown on the main site</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-8">

          <div className="space-y-4">
            <h3 className="font-semibold border-b pb-2">Hero Section</h3>
            <div className="space-y-2">
              <Label>Hero Heading</Label>
              <Input value={formData.heroHeading} onChange={e => setFormData({ ...formData, heroHeading: e.target.value })} />
            </div>
            <div className="space-y-2">
              <Label>Animated Taglines (comma-separated)</Label>
              <Textarea value={formData.heroTaglineOptions} onChange={e => setFormData({ ...formData, heroTaglineOptions: e.target.value })} rows={3} />
              <p className="text-xs text-muted-foreground">Separate each tagline with a comma. They'll cycle on the homepage.</p>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold border-b pb-2">Statistics</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Designs Created (e.g. 999)</Label>
                <Input value={formData.statsDesigns} onChange={e => setFormData({ ...formData, statsDesigns: e.target.value })} />
              </div>
              <div className="space-y-2">
                <Label>Happy Clients</Label>
                <Input value={formData.statsClients} onChange={e => setFormData({ ...formData, statsClients: e.target.value })} />
              </div>
              <div className="space-y-2">
                <Label>Years Experience</Label>
                <Input value={formData.statsYears} onChange={e => setFormData({ ...formData, statsYears: e.target.value })} />
              </div>
              <div className="space-y-2">
                <Label>Satisfaction %</Label>
                <Input value={formData.statsSatisfaction} onChange={e => setFormData({ ...formData, statsSatisfaction: e.target.value })} />
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold border-b pb-2">Contact & Social Links</h3>
            <div className="space-y-2">
              <Label>WhatsApp Number</Label>
              <Input
                value={formData.whatsappNumber}
                onChange={e => setFormData({ ...formData, whatsappNumber: e.target.value })}
                placeholder="e.g. 919876543210 (country code + number, no spaces)"
              />
              <p className="text-xs text-muted-foreground">Include country code. Example: 919876543210 for +91 India.</p>
            </div>
            <div className="space-y-2">
              <Label>Instagram URL</Label>
              <Input
                value={formData.instagramUrl}
                onChange={e => setFormData({ ...formData, instagramUrl: e.target.value })}
                placeholder="https://instagram.com/your_handle"
              />
            </div>
            <div className="space-y-2">
              <Label>YouTube URL</Label>
              <Input
                value={formData.youtubeUrl}
                onChange={e => setFormData({ ...formData, youtubeUrl: e.target.value })}
                placeholder="https://youtube.com/@yourchannel"
              />
            </div>
            <div className="space-y-2">
              <Label>Email Address</Label>
              <Input
                value={formData.emailAddress}
                onChange={e => setFormData({ ...formData, emailAddress: e.target.value })}
                placeholder="hello@4dmedia.com"
                type="email"
              />
            </div>
          </div>

          <Button type="submit" disabled={updateSettings.isPending} className="bg-primary">
            {updateSettings.isPending ? 'Saving...' : 'Save All Settings'}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
