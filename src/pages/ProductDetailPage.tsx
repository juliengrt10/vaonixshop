import { useState, useEffect, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Skeleton } from '@/components/ui/skeleton';
import { SEOHead } from '@/components/SEOHead';
import { Header } from '@/components/Header';
import Footer from '@/components/Footer';
import { useLanguage } from '@/context/LanguageContext';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableRow } from '@/components/ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ShoppingCart, Shield, Award, Truck, Clock, Phone, ChevronRight, FileText, Mail, Loader2 } from 'lucide-react';
import { toast } from '@/hooks/use-toast';
import productsData from '@/config/products.example.json';
import { trackViewItem, trackAddToCart } from '@/lib/analytics';
import { useShopifyProduct } from '@/hooks/useShopifyProducts';
import { useCart } from '@/context/CartContext';
import { mapShopifyToUnified, mapMockToUnified, type UnifiedProduct } from '@/lib/productMapper';
import { formatPrice } from '@/lib/utils';
import { COMPATIBILITY_OPTIONS } from '@/config/categories';
import { parseProductSpecs } from '@/lib/product-parser';
import { DynamicProductImage } from '@/components/DynamicProductImage';
import { siteConfig } from '@/config/site';

type Product = UnifiedProduct;

export default function ProductDetailPage() {
  const { handle } = useParams<{ handle: string }>();
  const { t, language } = useLanguage();
  const [product, setProduct] = useState<Product | null>(null);
  const [selectedCompatibility, setSelectedCompatibility] = useState<string>('');
  const [selectedTemperature, setSelectedTemperature] = useState<string>('standard');
  const [datasheetExists, setDatasheetExists] = useState<boolean | null>(null);

  const { product: shopifyProduct, loading: shopifyLoading } = useShopifyProduct(handle || '');
  const { addToCart, isEnabled: cartEnabled } = useCart();

  useEffect(() => {
    if (handle) {
      if (shopifyProduct) {
        const unifiedProduct = mapShopifyToUnified(shopifyProduct);
        setProduct(unifiedProduct);
        trackViewItem(unifiedProduct.id, unifiedProduct.title);
      } else {
        const foundProduct = productsData.products.find(p => p.handle === handle);
        if (foundProduct) {
          setProduct(mapMockToUnified(foundProduct));
        }
      }
    }
  }, [handle, shopifyProduct]);

  // LOGIQUE DE VARIANTES DYNAMIQUES
  const selectedVariant = useMemo(() => {
    if (!shopifyProduct || !selectedCompatibility) return null;

    return shopifyProduct.variants.nodes.find((variant: any) => {
      const isCompatMatch = variant.selectedOptions.some(
        (opt: any) => opt.value === selectedCompatibility
      );
      const isTempMatch = variant.selectedOptions.some(
        (opt: any) => opt.value.toLowerCase().includes(selectedTemperature.toLowerCase())
      );
      return isCompatMatch && isTempMatch;
    });
  }, [shopifyProduct, selectedCompatibility, selectedTemperature]);

  const displayPrice = selectedVariant ? parseFloat(selectedVariant.price.amount) : (product?.price || 0);
  const displayPN = selectedVariant?.sku || product?.pn || '-';

  // VERIFICATION DYNAMIQUE DE LA DATASHEET
  useEffect(() => {
    if (displayPN && displayPN !== '-') {
      setDatasheetExists(null); // Reset l'état pendant le check
      const url = `https://cdn.shopify.com/s/files/1/0737/6833/7703/files/datasheet-${displayPN}.pdf`;

      fetch(url, { method: 'HEAD' })
        .then(res => setDatasheetExists(res.ok))
        .catch(() => setDatasheetExists(false));
    }
  }, [displayPN]);

  const datasheetUrl = `https://cdn.shopify.com/s/files/1/0737/6833/7703/files/datasheet-${displayPN}.pdf`;
  const mailtoLink = `mailto:support@infractive.fr?subject=${language === 'fr' ? 'Demande de datasheet' : 'Datasheet request'} - ${displayPN}&body=${language === 'fr' ? 'Bonjour, je souhaiterais recevoir la fiche technique pour la référence suivante' : 'Hello, I would like to receive the datasheet for the following reference'} : ${displayPN}.`;

  const specs = useMemo(() => product ? parseProductSpecs(product.title) : null, [product]);

  if (shopifyLoading && !product) {
    return (
      <div className="min-h-screen bg-background">
        <Header /><main className="pt-20 container mx-auto px-4"><Skeleton className="h-[500px] w-full" /></main>
      </div>
    );
  }

  if (!product) return null;

  const handleAddToCart = async () => {
    if (!cartEnabled || !product) return;
    try {
      const variantId = selectedVariant?.id || product.id;
      await addToCart(variantId, 1, {
        id: variantId,
        title: product.title,
        price: displayPrice,
        image: product.images[0],
        compatibility: selectedCompatibility
      });
      toast({ title: t('shopify.addedToCart') });
      trackAddToCart(variantId, product.title, displayPrice);
    } catch (error) {
      toast({ title: "Error", variant: "destructive" });
    }
  };

  return (
    <>
      <SEOHead title={`${product.title} - Vaonix`} description={product.description} />
      <div className="min-h-screen bg-background">
        <Header />
        <main className="pt-20">
          <section className="py-4 border-b border-border">
            <div className="container mx-auto px-4 text-sm text-muted-foreground flex items-center gap-2">
              <Link to="/" className="hover:text-foreground">{t('nav.home')}</Link>
              <ChevronRight size={12} />
              <Link to="/produits" className="hover:text-foreground">{t('nav.products')}</Link>
              <ChevronRight size={12} />
              <span className="text-foreground font-medium">{product.title}</span>
            </div>
          </section>

          <section className="py-16">
            <div className="container mx-auto px-4">
              <div className="grid lg:grid-cols-2 gap-12">
                {/* Image Produit */}
                <div className="aspect-square rounded-xl overflow-hidden bg-secondary/20 relative group border border-border/50">
                  <DynamicProductImage
                    product={{ title: product.title, handle: product.handle, specs: { ...specs, wavelength: product.wavelength } }}
                    className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                {/* Infos Produit */}
                <div className="space-y-6">
                  <div>
                    <Badge className="mb-3">{product.platform}</Badge>
                    <h1 className="text-3xl lg:text-4xl font-heading font-bold mb-2 uppercase tracking-tighter">{product.title}</h1>
                    <p className="text-muted-foreground text-lg">
                      REF: <span className="font-mono font-bold text-foreground">{displayPN}</span>
                    </p>
                  </div>

                  <div className="flex flex-col pb-6 border-b space-y-1">
                    <div className="flex items-baseline gap-2">
                      <span className="text-4xl font-bold text-primary">
                        {formatPrice(displayPrice)}
                      </span>
                      <span className="text-lg font-semibold text-muted-foreground">{t('products.delivery.exclTaxLabel')}</span>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <span className="text-lg font-medium">
                        {formatPrice(displayPrice * 1.20)}
                      </span>
                      <span className="text-[10px] font-bold uppercase tracking-widest bg-secondary/20 px-1.5 py-0.5 rounded text-foreground">
                        {t('products.delivery.inclTaxLabel')}
                      </span>
                      <span className="text-xs italic">({t('products.delivery.inclVat20')})</span>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-bold mb-2 uppercase tracking-tight">{t('products.delivery.compatibilityCoding')}</label>
                      <Select value={selectedCompatibility} onValueChange={setSelectedCompatibility}>
                        <SelectTrigger className="w-full h-12 border-2 focus:ring-primary">
                          <SelectValue placeholder={t('products.delivery.selectBrand')} />
                        </SelectTrigger>
                        <SelectContent>
                          {COMPATIBILITY_OPTIONS.map(opt => (
                            <SelectItem key={opt} value={opt}>{opt}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <label className="block text-sm font-bold mb-2 uppercase tracking-tight">{t('products.delivery.temperatureRange')}</label>
                      <Select value={selectedTemperature} onValueChange={setSelectedTemperature}>
                        <SelectTrigger className="w-full h-12 border-2">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="standard">0°C ~ +70°C (Standard)</SelectItem>
                          <SelectItem value="industrial">-40°C ~ +85°C (Industriel)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="pt-6 space-y-4">
                    <Button
                      onClick={handleAddToCart}
                      size="lg"
                      className="w-full h-14 bg-slate-900 font-bold uppercase tracking-widest text-white hover:bg-primary transition-colors"
                      disabled={!selectedCompatibility}
                    >
                      <ShoppingCart className="mr-2 h-5 w-5" /> {t('products.addToCart')}
                    </Button>

                    {/* BLOC DATASHEET AVEC GESTION D'ERREUR */}
                    {displayPN !== '-' && (
                      <div className="w-full">
                        {datasheetExists === null ? (
                          <div className="w-full h-12 flex items-center justify-center text-muted-foreground border-2 rounded-md border-dashed">
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            {t('products.delivery.checking')}
                          </div>
                        ) : datasheetExists ? (
                          <Button variant="outline" className="w-full h-12 border-2 font-bold uppercase tracking-tight group" asChild>
                            <a href={datasheetUrl} target="_blank" rel="noopener noreferrer">
                              <FileText className="mr-2 h-5 w-5 text-red-600 group-hover:scale-110 transition-transform" />
                              {t('products.delivery.datasheetPdf')}
                            </a>
                          </Button>
                        ) : (
                          <Button variant="ghost" className="w-full h-auto py-3 border-2 border-amber-200 bg-amber-50 text-amber-700 hover:bg-amber-100 hover:text-amber-800 transition-colors flex flex-col gap-1 items-center shadow-sm" asChild>
                            <a href={mailtoLink}>
                              <div className="flex items-center font-bold uppercase tracking-tight">
                                <Mail className="mr-2 h-5 w-5" />
                                {t('products.delivery.datasheetUnavailable')}
                              </div>
                              <span className="text-[10px] lowercase font-normal italic">
                                {t('products.delivery.datasheetContact')}
                              </span>
                            </a>
                          </Button>
                        )}
                      </div>
                    )}

                    <div className="grid grid-cols-3 gap-4 mt-8">
                      <div className="flex flex-col items-center text-center p-3 rounded-lg bg-secondary/10 border border-border/50">
                        <Shield className="h-6 w-6 mb-2 text-primary" />
                        <span className="text-[10px] font-bold uppercase">{t('products.delivery.warranty5years')}</span>
                      </div>
                      <div className="flex flex-col items-center text-center p-3 rounded-lg bg-secondary/10 border border-border/50">
                        <Truck className="h-6 w-6 mb-2 text-primary" />
                        <span className="text-[10px] font-bold uppercase">{t('products.delivery.shipping48h')}</span>
                      </div>
                      <div className="flex flex-col items-center text-center p-3 rounded-lg bg-secondary/10 border border-border/50">
                        <Award className="h-6 w-6 mb-2 text-primary" />
                        <span className="text-[10px] font-bold uppercase">{t('products.delivery.labTested')}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="mt-16 bg-muted/20 py-16">
            <div className="container mx-auto px-4">
              <h2 className="text-2xl font-bold border-b-2 border-primary w-fit pb-2 mb-8 uppercase tracking-tight">
                {t('products.techSpecsTitle')}
              </h2>
              <Card className="border-none shadow-sm overflow-hidden">
                <CardContent className="p-0">
                  <Table>
                    <TableBody>
                      <TableRow>
                        <TableCell className="font-bold uppercase text-[10px] text-slate-400 bg-muted/30 w-1/3">Format</TableCell>
                        <TableCell className="font-bold">{specs?.formFactor || '-'}</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="font-bold uppercase text-[10px] text-slate-400 bg-muted/30">{t('products.specs.speed')}</TableCell>
                        <TableCell className="font-bold">{specs?.speed || '-'}</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="font-bold uppercase text-[10px] text-slate-400 bg-muted/30">{t('products.specs.range')}</TableCell>
                        <TableCell className="font-bold">{specs?.distance || '-'}</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="font-bold uppercase text-[10px] text-slate-400 bg-muted/30">{t('products.specs.media')}</TableCell>
                        <TableCell className="font-bold">{specs?.media || '-'}</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="font-bold uppercase text-[10px] text-slate-400 bg-muted/30">{t('products.delivery.connector')}</TableCell>
                        <TableCell className="font-bold">{specs?.connector || 'LC Duplex'}</TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </>
  );
}