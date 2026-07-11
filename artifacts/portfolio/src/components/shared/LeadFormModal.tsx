import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useCreateLead } from '@workspace/api-client-react';
import { useToast } from '@/hooks/use-toast';

interface LeadFormModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function LeadFormModal({ isOpen, onClose }: LeadFormModalProps) {
  const { toast } = useToast();
  const createLead = useCreateLead();
  const [formData, setFormData] = useState({
    fullName: '',
    mobile: '',
    email: '',
    service: '',
    source: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createLead.mutate({ data: formData }, {
      onSuccess: () => {
        toast({
          title: "Request Sent!",
          description: "We'll be in touch with you shortly.",
        });
        setFormData({ fullName: '', mobile: '', email: '', service: '', source: '' });
        onClose();
      },
      onError: () => {
        toast({
          title: "Error",
          description: "There was a problem sending your request.",
          variant: "destructive"
        });
      }
    });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[9999]"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-lg bg-background border border-border shadow-2xl rounded-2xl p-6 sm:p-8 z-[10000] max-h-[90vh] overflow-y-auto"
          >
            <button onClick={onClose} className="absolute right-4 top-4 text-muted-foreground hover:text-foreground">
              <X className="w-5 h-5" />
            </button>
            <h2 className="text-2xl font-bold mb-6">Let's Create Something.</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Full Name</label>
                <Input required value={formData.fullName} onChange={e => setFormData({...formData, fullName: e.target.value})} placeholder="John Doe" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Email Address</label>
                <Input required type="email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} placeholder="john@example.com" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Mobile Number</label>
                <Input required value={formData.mobile} onChange={e => setFormData({...formData, mobile: e.target.value})} placeholder="+1 (555) 000-0000" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">What do you need?</label>
                <Textarea required value={formData.service} onChange={e => setFormData({...formData, service: e.target.value})} placeholder="Thumbnail for my new video..." rows={3} />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Where did you hear about us?</label>
                <Select required value={formData.source} onValueChange={v => setFormData({...formData, source: v})}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select an option" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Instagram">Instagram</SelectItem>
                    <SelectItem value="YouTube">YouTube</SelectItem>
                    <SelectItem value="Friend">Friend</SelectItem>
                    <SelectItem value="Google">Google</SelectItem>
                    <SelectItem value="Other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button type="submit" disabled={createLead.isPending} className="w-full bg-primary hover:bg-primary/90 text-white rounded-full py-6 mt-4 interactive">
                {createLead.isPending ? "Sending..." : "Send Request"}
              </Button>
            </form>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
