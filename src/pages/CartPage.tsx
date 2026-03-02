import { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { Header } from '@/components/Header';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert'; // Ajout pour le feedback
import { useLanguage } from '@/context/LanguageContext';
import {
  ShoppingCart,
  Plus,
  Minus,
  Trash2,
  ExternalLink,
  ArrowLeft,
  Package,
  Truck,
  Lock,
  ShieldCheck,
  AlertCircle
} from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { formatPrice } from '@/lib/utils';
import { Link, useNavigate } from 'react-router-dom';
import productsData from '@/config/products.example.json';
import { mapMockToUnified } from '@/lib/productMapper';

export default function CartPage() {
  const navigate = useNavigate();
  const { t, language } = useLanguage();
  const {
    cart,
    loading,
    totalItems,
    totalPrice,
    updateCartLine,
    removeFromCart,
    checkoutUrl,
    isEnabled,
  } = useCart();

  const [feedback, setFeedback] = useState<{ message: string; type: 'error' | 'success' } | null>(null);

  // Configuration livraison (à synchroniser avec i18n si possible)
  const shippingThreshold = 500;
  const shippingCost = totalPrice >= shippingThreshold ? 0 : 29.9;
  const grandTotal = totalPrice + shippingCost;

  const cartItems = cart?.lines?.edges ?? [];

  // Auto-hide feedback
  useEffect(() => {
    if (feedback) {
      const timer = setTimeout(() => setFeedback(null), 5000);
      return () => clearTimeout(timer);
    }
  }, [feedback]);

  if (!isEnabled) {
    return (
      <div className="flex min-h-screen flex-col bg-background">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center p-8">
            <ShoppingCart className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <h1 className="text-2xl font-bold mb-2">{t('cart.notAvailable.title')}</h1>
            <p className="text-muted-foreground">{t('cart.notAvailable.description')}</p>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>{`${t('cart.title')} (${totalItems}) | Vaonix`}</title>
      </Helmet>

      <div className="flex min-h-screen flex-col bg-background">
        <Header />

        <main className="flex-1">
          <div className="container max-w-6xl mx-auto py-8 px-4 space-y-6">

            <button
              type="button"
              onClick={() => navigate(-1)}
              className="inline-flex items-center text-sm text-muted-foreground hover:text-brand transition-colors font-bold"
            >
              <ArrowLeft className="w-4 h-4 mr-1" />
              {t('cart.back')}
            </button>

            {/* Zone de notification / Feedback */}
            {feedback && (
              <Alert variant={feedback.type === 'error' ? 'destructive' : 'default'} className="animate-in fade-in slide-in-from-top-2">
                <AlertCircle className="h-4 h-4" />
                <AlertDescription>{feedback.message}</AlertDescription>
              </Alert>
            )}

            <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
              <div className="flex items-center gap-3">
                <div className="bg-brand/10 p-2 rounded-lg text-brand">
                  <ShoppingCart className="w-6 h-6" />
                </div>
                <div>
                  <h1 className="text-2xl font-black uppercase tracking-tight">{t('cart.title')}</h1>
                  <p className="text-sm text-muted-foreground font-medium">
                    {totalItems > 0
                      ? t('cart.itemsCount').replace('{{count}}', totalItems.toString())
                      : t('cart.noItems')}
                  </p>
                </div>
              </div>
            </div>

            {cartItems.length === 0 ? (
              <div className="py-20 flex flex-col items-center justify-center text-center">
                <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mb-6">
                  <ShoppingCart className="w-10 h-10 text-slate-200" />
                </div>
                <h2 className="text-xl font-bold mb-2">{t('cart.empty')}</h2>
                <p className="text-muted-foreground mb-8 max-w-xs mx-auto">{t('cart.emptySubtitle')}</p>
                <Button asChild size="lg" className="rounded-full px-8">
                  <Link to="/produits">{t('cart.browseProducts')}</Link>
                </Button>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                <div className="lg:col-span-2 space-y-4">
                  {cartItems.map(({ node: item }: any) => (
                    <CartItemCard
                      key={item.id}
                      item={item}
                      loading={loading}
                      onUpdateQuantity={(q) => updateCartLine(item.id, q)}
                      onRemove={() => removeFromCart(item.id)}
                    />
                  ))}
                </div>

                <div className="space-y-6">
                  <Card className="border-slate-200 shadow-sm sticky top-24">
                    <CardContent className="p-6 space-y-4">
                      <h2 className="text-lg font-bold uppercase tracking-tight">{t('cart.summary.title')}</h2>

                      <div className="space-y-3 pt-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-slate-500">{t('cart.summary.subtotal')}</span>
                          <span className="font-bold">{formatPrice(totalPrice)} €</span>
                        </div>

                        <div className="flex justify-between text-sm">
                          <span className="flex items-center gap-2 text-slate-500">
                            <Truck className="w-4 h-4" />
                            {t('cart.summary.shipping')}
                          </span>
                          <span className="font-bold text-green-600">
                            {shippingCost === 0 ? t('cart.summary.free') : `${formatPrice(shippingCost)} €`}
                          </span>
                        </div>

                        {totalPrice < shippingThreshold && (
                          <div className="bg-slate-50 p-3 rounded-xl space-y-2">
                            <p className="text-[11px] font-bold text-slate-600">
                              {t('cart.summary.freeShippingNotice').replace('{{amount}}', formatPrice(shippingThreshold - totalPrice))}
                            </p>
                            <div className="h-1.5 w-full bg-slate-200 rounded-full overflow-hidden">
                              <div
                                className="h-full bg-brand transition-all duration-500"
                                style={{ width: `${(totalPrice / shippingThreshold) * 100}%` }}
                              />
                            </div>
                          </div>
                        )}
                      </div>

                      <div className="space-y-2 text-sm pt-2">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground uppercase text-[10px] font-bold">Total HT</span>
                          <span className="font-bold">
                            {formatPrice(grandTotalHT)} €
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground uppercase text-[10px] font-bold">TVA (20%)</span>
                          <span className="font-bold">
                            {formatPrice(grandTotalHT * 0.2)} €
                          </span>
                        </div>
                      </div>

                      <Separator />

                      <div className="flex justify-between items-center">
                        <span className="text-sm font-bold uppercase tracking-tight">Total TTC</span>
                        <div className="text-right">
                          <p className="text-2xl font-black text-slate-900 tracking-tighter">
                            {formatPrice(grandTotalTTC)} €
                          </p>
                          <p className="text-[10px] text-slate-400 font-bold uppercase">
                            {t('cart.summary.disclaimer')}
                          </p>
                        </div>
                      </div>

                      <Button
                        className="w-full h-12 text-md font-bold bg-slate-900 hover:bg-brand"
                        disabled={!checkoutUrl || loading}
                        onClick={() => {
                          if (checkoutUrl) {
                            setFeedback({ message: t('cart.notifications.redirecting'), type: 'success' });
                            window.location.href = checkoutUrl;
                          }
                        }}
                      >
                        {t('cart.checkout')}
                        <ExternalLink className="w-4 h-4 ml-2" />
                      </Button>
                    </CardContent>
                  </Card>

                  <div className="px-2 space-y-4">
                    <div className="flex items-center gap-3 text-xs font-bold text-slate-600">
                      <ShieldCheck className="w-4 h-4 text-green-500" />
                      {t('cart.securePayment')}
                    </div>
                    <p className="text-[10px] text-slate-400 leading-relaxed italic">
                      <Lock className="w-3 h-3 inline mr-1" />
                      {t('cart.encryptedData')}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
}

// Composant de ligne d'article
function CartItemCard({ item, onUpdateQuantity, onRemove, loading }: any) {
  const { t } = useLanguage();
  const { merchandise, cost, quantity } = item;
  const product = merchandise.product;
  const unitPrice = parseFloat(cost?.amountPerQuantity?.amount || merchandise?.price?.amount || '0');
  const lineTotal = unitPrice * quantity;

  return (
    <Card className="overflow-hidden border-slate-100 hover:border-slate-200 transition-colors">
      <CardContent className="p-4">
        <div className="flex gap-4 items-center">
          <Link to={`/produit/${product.handle}`} className="w-20 h-20 bg-slate-50 rounded-lg flex-shrink-0 flex items-center justify-center border border-slate-100">
            {product.featuredImage ? (
              <img src={product.featuredImage.url} alt={product.title} className="max-h-16 object-contain" />
            ) : (
              <Package className="w-8 h-8 text-slate-200" />
            )}
          </Link>

          <div className="flex-1 min-w-0">
            <Link to={`/produit/${product.handle}`} className="font-bold text-slate-900 hover:text-brand truncate block">
              {product.title}
            </Link>
            <p className="text-[11px] font-bold text-slate-400 uppercase tracking-tighter">
              {merchandise.sku || 'N/A'}
            </p>
            {merchandise.title !== 'Default Title' && (
              <Badge variant="secondary" className="mt-1 text-[9px] font-black uppercase">
                {merchandise.title}
              </Badge>
            )}
          </div>

          <div className="flex flex-col items-end gap-2">
            <div className="flex items-center border rounded-lg bg-white">
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8"
                onClick={() => onUpdateQuantity(Math.max(1, quantity - 1))}
                disabled={loading || quantity <= 1}
              >
                <Minus className="w-3 h-3" />
              </Button>
              <span className="w-8 text-center text-xs font-bold">{quantity}</span>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8"
                onClick={() => onUpdateQuantity(quantity + 1)}
                disabled={loading}
              >
                <Plus className="w-3 h-3" />
              </Button>
            </div>
            <p className="font-black text-slate-900">{formatPrice(lineTotal)} €</p>
            <button onClick={onRemove} className="text-[10px] font-bold text-red-500 hover:underline uppercase">
              {t('cart.item.remove')}
            </button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}