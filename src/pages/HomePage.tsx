import React, { useState, useEffect, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Toaster, toast } from 'sonner';
import { Link as LinkIcon, Plus, Trash2, Copy, Loader2, X, AlertTriangle, CheckCircle, MessageSquare } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Skeleton } from '@/components/ui/skeleton';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import type { RotatorLink, ApiResponse } from '@shared/types';
export function HomePage() {
  const [urls, setUrls] = useState<{ id: number; value: string }[]>([{ id: 1, value: '' }]);
  const [whatsappNumbers, setWhatsappNumbers] = useState('');
  const nextId = React.useRef(2);
  const [links, setLinks] = useState<RotatorLink[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const fetchLinks = useCallback(async () => {
    try {
      setIsLoading(true);
      const res = await fetch('/api/links');
      const data: ApiResponse<RotatorLink[]> = await res.json();
      if (data.success && data.data) {
        setLinks(data.data);
      } else {
        toast.error('获取链接��表失败');
      }
    } catch (error) {
      toast.error('网络错误，请稍���重试');
    } finally {
      setIsLoading(false);
    }
  }, []);
  useEffect(() => {
    fetchLinks();
  }, [fetchLinks]);
  const handleUrlChange = (id: number, value: string) => {
    setUrls(currentUrls =>
      currentUrls.map(url => (url.id === id ? { ...url, value } : url))
    );
  };
  const addUrlInput = () => {
    setUrls(prev => [...prev, { id: nextId.current++, value: '' }]);
  };
  const removeUrlInput = (id: number) => {
    if (urls.length > 1) {
      setUrls(prev => prev.filter(url => url.id !== id));
    }
  };
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const manualUrls = urls
      .map(url => url.value.trim())
      .filter(value => value !== '');
    const whatsappUrls = whatsappNumbers
      .split('\n')
      .map(num => num.trim().replace(/\D/g, '')) // Remove non-digit characters
      .filter(num => num !== '')
      .map(num => `https://wa.me/${num}`);
    const allUrls = [...manualUrls, ...whatsappUrls];
    if (allUrls.length === 0) {
      toast.warning('请至少输入一个目标URL或WhatsApp号码');
      return;
    }
    setIsSubmitting(true);
    try {
      const res = await fetch('/api/links', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ urls: allUrls }),
      });
      const data: ApiResponse<RotatorLink> = await res.json();
      if (res.ok && data.success && data.data) {
        toast.success('短链已生成！');
        setLinks(prev => [data.data!, ...prev]);
        setUrls([{ id: nextId.current++, value: '' }]);
        setWhatsappNumbers('');
      } else {
        const errorMsg = data.error || '创��失败，请检查URL是否有效';
        toast.error(errorMsg);
      }
    } catch (error) {
      toast.error('网络错误，创建失败');
    } finally {
      setIsSubmitting(false);
    }
  };
  const handleDelete = async (id: string) => {
    try {
      const res = await fetch(`/api/links/${id}`, { method: 'DELETE' });
      if (res.ok) {
        toast.success('链接���删除');
        setLinks(prev => prev.filter(link => link.id !== id));
      } else {
        toast.error('删除失败');
      }
    } catch (error) {
      toast.error('网络错误，删除失败');
    }
  };
  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      toast.success('已复制到剪贴板！');
    } catch (err) {
      console.error('Clipboard error:', err);
      toast.error('复制失败，请检查浏览器权限。');
    }
  };
  const getShortUrl = (id: string) => `${window.location.origin}/api/r/${id}`;
  return (
    <>
      <Toaster richColors position="top-center" />
      <div className="min-h-screen bg-slate-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 font-sans">
        <main className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="space-y-16">
            <header className="text-center space-y-4 animate-fade-in">
              <h1 className="text-5xl md:text-6xl font-bold tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-cyan-400">
                云转 (Yún Zhuǎn)
              </h1>
              <p className="text-lg md:text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                ��能URL分流器。创建一个短链，随���重定向到多个目标地址。
              </p>
            </header>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }}>
              <Card className="shadow-lg dark:bg-gray-800/50 border-border/50">
                <CardHeader>
                  <CardTitle className="text-2xl font-semibold">创建新的分流链接</CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-4">
                      <Label>目标 URLs</Label>
                      <AnimatePresence>
                        {urls.map((urlItem) => (
                          <motion.div
                            key={urlItem.id}
                            layout
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 20 }}
                            transition={{ duration: 0.3 }}
                            className="flex items-center gap-2"
                          >
                            <Input
                              type="url"
                              placeholder="https://example.com"
                              value={urlItem.value}
                              onChange={(e) => handleUrlChange(urlItem.id, e.target.value)}
                              className="flex-grow"
                            />
                            {urls.length > 1 && (
                              <Button type="button" variant="ghost" size="icon" onClick={() => removeUrlInput(urlItem.id)} className="text-gray-500 hover:text-red-500">
                                <X className="h-4 w-4" />
                              </Button>
                            )}
                          </motion.div>
                        ))}
                      </AnimatePresence>
                       <Button type="button" variant="outline" onClick={addUrlInput} className="w-full sm:w-auto">
                        <Plus className="mr-2 h-4 w-4" /> 添加URL
                      </Button>
                    </div>
                    <Separator />
                    <div className="space-y-2">
                      <Label htmlFor="whatsapp-bulk" className="flex items-center gap-2">
                        <MessageSquare className="h-4 w-4" />
                        批量添加WhatsApp号码 (每行一个)
                      </Label>
                      <Textarea
                        id="whatsapp-bulk"
                        placeholder="15551234567&#10;447700900123"
                        value={whatsappNumbers}
                        onChange={(e) => setWhatsappNumbers(e.target.value)}
                        rows={4}
                      />
                    </div>
                    <div className="flex flex-col sm:flex-row gap-4 pt-4">
                      <Button type="submit" disabled={isSubmitting} className="w-full bg-blue-600 hover:bg-blue-700 text-white transition-all duration-200 active:scale-95">
                        {isSubmitting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <LinkIcon className="mr-2 h-4 w-4" />}
                        {isSubmitting ? '生成中...' : '生成短链'}
                      </Button>
                    </div>
                  </form>
                </CardContent>
              </Card>
            </motion.div>
            <div className="space-y-8">
              <h2 className="text-3xl font-bold text-center">已创建的链接</h2>
              <div className="space-y-4">
                {isLoading ? (
                  Array.from({ length: 3 }).map((_, i) => <Skeleton key={i} className="h-40 w-full rounded-lg" />)
                ) : links.length > 0 ? (
                  <AnimatePresence>
                    {links.map((link) => (
                      <motion.div key={link.id} layout initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.4 }}>
                        <Card className="shadow-md hover:shadow-xl transition-shadow duration-300 dark:bg-gray-800/50 border-border/50">
                          <CardHeader className="flex flex-col sm:flex-row items-start justify-between gap-4">
                            <div className="flex-grow">
                              <CardTitle className="text-lg font-semibold text-blue-500 break-all">{getShortUrl(link.id)}</CardTitle>
                              <CardDescription>创建于: {new Date(link.createdAt).toLocaleString()}</CardDescription>
                            </div>
                            <div className="flex items-center gap-2 flex-shrink-0">
                              <TooltipProvider>
                                <Tooltip>
                                  <TooltipTrigger asChild>
                                    <Button variant="outline" size="icon" onClick={() => copyToClipboard(getShortUrl(link.id))}>
                                      <Copy className="h-4 w-4" />
                                    </Button>
                                  </TooltipTrigger>
                                  <TooltipContent><p>复制链接</p></TooltipContent>
                                </Tooltip>
                              </TooltipProvider>
                              <AlertDialog>
                                <AlertDialogTrigger asChild>
                                  <Button variant="destructive" size="icon">
                                    <Trash2 className="h-4 w-4" />
                                  </Button>
                                </AlertDialogTrigger>
                                <AlertDialogContent>
                                  <AlertDialogHeader>
                                    <AlertDialogTitle>确��要删除吗？</AlertDialogTitle>
                                    <AlertDialogDescription>此操作无��撤销。这将永久删除您的短链接。</AlertDialogDescription>
                                  </AlertDialogHeader>
                                  <AlertDialogFooter>
                                    <AlertDialogCancel>取消</AlertDialogCancel>
                                    <AlertDialogAction onClick={() => handleDelete(link.id)} className="bg-red-600 hover:bg-red-700">删除</AlertDialogAction>
                                  </AlertDialogFooter>
                                </AlertDialogContent>
                              </AlertDialog>
                            </div>
                          </CardHeader>
                          <CardContent>
                            <p className="font-medium mb-2 text-sm text-gray-500 dark:text-gray-400">目标URL ({link.urls.length}):</p>
                            <ul className="space-y-2 max-h-48 overflow-y-auto">
                              {link.urls.map((url, i) => (
                                <li key={i} className="text-sm text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-700/50 p-2 rounded-md truncate">
                                  {url}
                                </li>
                              ))}
                            </ul>
                          </CardContent>
                        </Card>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                ) : (
                  <div className="text-center py-12 text-gray-500 dark:text-gray-400 border-2 border-dashed rounded-lg">
                    <p>还没有创建任何链接。</p>
                    <p>在上面的表单中创建一个吧！</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </main>
        <footer className="text-center py-8">
            <p className="text-sm text-gray-500 dark:text-gray-400">Built with ❤️ at Cloudflare</p>
        </footer>
      </div>
    </>
  );
}