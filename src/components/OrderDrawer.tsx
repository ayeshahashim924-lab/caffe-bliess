import React, { useState } from 'react';
import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { SIGNATURE_SPOTLIGHT } from '../cafeConfig';
import { cafeAudio } from '../utils/ambientAudio';

export interface CartItem {
  id: string;
  name: string;
  price: number;
  category: string;
  quantity: number;
}

interface OrderDrawerProps {
  open: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQty: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onQuickAddSignature: () => void;
  onClearCart: () => void;
}

export const OrderDrawer: React.FC<OrderDrawerProps> = ({
  open,
  onClose,
  items,
  onUpdateQty,
  onRemoveItem,
  onQuickAddSignature,
  onClearCart,
}) => {
  const [serviceMode, setServiceMode] = useState<'Pickup' | 'Table'>('Pickup');
  const [guestName, setGuestName] = useState('');
  const [notes, setNotes] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<{
    orderNumber: string;
    total: number;
    guest: string;
    mode: string;
  } | null>(null);

  if (!open) return null;

  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;
    cafeAudio.playClickChime();
    const orderNum = `CB-${Math.floor(100 + Math.random() * 899)}`;
    setConfirmedOrder({
      orderNumber: orderNum,
      total: subtotal,
      guest: guestName.trim() || 'Salon Guest',
      mode: serviceMode === 'Pickup' ? 'Barista Counter Pickup' : 'Salon Table Service',
    });
    onClearCart();
  };

  const handleResetAndClose = () => {
    setConfirmedOrder(null);
    setGuestName('');
    setNotes('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-[90] flex justify-end bg-black/70 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Your Caffe Bliess Order"
    >
      <div className="flex h-full w-full max-w-md flex-col border-l border-[#f5c76a]/25 bg-[#1b0f0a] text-[#f6e7d0] shadow-2xl">
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-[#f5c76a]/18 px-6 py-5">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#f5c76a]" />
            <h2 className="font-serif-display text-xl font-semibold">Your Salon Order</h2>
          </div>
          <button
            type="button"
            aria-label="Close order drawer"
            onClick={() => {
              cafeAudio.playClickChime();
              handleResetAndClose();
            }}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#f5c76a]/25 text-[#f6e7d0]/80 transition-colors hover:border-[#f5c76a] hover:text-[#f5c76a]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {confirmedOrder ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <CheckCircle2 className="mb-4 h-12 w-12 text-[#f5c76a]" />
              <p className="text-xs tracking-[0.2em] text-[#d99a5b] uppercase">Order Confirmed</p>
              <h3 className="mt-2 font-serif-display text-2xl font-semibold text-[#f6e7d0]">
                Thank you, {confirmedOrder.guest}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#f6e7d0]/78">
                Ticket <span className="tabular-nums font-semibold text-[#f5c76a]">#{confirmedOrder.orderNumber}</span>{' '}
                is now brewing for <span className="text-[#f6e7d0]">{confirmedOrder.mode}</span>.
              </p>
              <div className="mt-6 w-full rounded-2xl border border-[#f5c76a]/22 bg-[#25150e] p-5">
                <div className="flex justify-between text-sm">
                  <span className="text-[#f6e7d0]/70">Total Paid at Salon</span>
                  <span className="tabular-nums font-semibold text-[#f5c76a]">
                    ${confirmedOrder.total.toFixed(2)}
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={handleResetAndClose}
                className="mt-8 rounded-full bg-gradient-to-r from-[#f5c76a] to-[#d99a5b] px-7 py-3 text-xs font-semibold text-[#1b0f0a]"
              >
                Return to Salon
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <p className="font-serif-display text-xl text-[#f6e7d0]">Your tray is currently empty</p>
              <p className="mt-2 max-w-xs text-sm text-[#f6e7d0]/70">
                Select espresso pours or French patisserie from our menu, or begin with our house
                favorite.
              </p>
              <button
                type="button"
                onClick={() => {
                  cafeAudio.playClickChime();
                  onQuickAddSignature();
                }}
                className="mt-6 rounded-full border border-[#f5c76a]/45 bg-[#25150e] px-5 py-2.5 text-xs font-medium text-[#f5c76a] transition-colors hover:bg-[#f5c76a] hover:text-[#1b0f0a]"
              >
                Add {SIGNATURE_SPOTLIGHT.name} (${SIGNATURE_SPOTLIGHT.price.toFixed(2)})
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-4 rounded-2xl border border-[#f5c76a]/18 bg-[#25150e] p-4"
                >
                  <div className="min-w-0">
                    <p className="text-xs text-[#d99a5b]">{item.category}</p>
                    <h3 className="truncate font-serif-display text-base font-medium text-[#f6e7d0]">
                      {item.name}
                    </h3>
                    <p className="tabular-nums mt-0.5 text-sm text-[#f5c76a]">
                      ${(item.price * item.quantity).toFixed(2)}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      aria-label={`Decrease quantity of ${item.name}`}
                      onClick={() => onUpdateQty(item.id, -1)}
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-[#f5c76a]/25 text-[#f6e7d0] hover:border-[#f5c76a]"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="tabular-nums w-5 text-center text-sm font-medium">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      aria-label={`Increase quantity of ${item.name}`}
                      onClick={() => onUpdateQty(item.id, 1)}
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-[#f5c76a]/25 text-[#f6e7d0] hover:border-[#f5c76a]"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      aria-label={`Remove ${item.name}`}
                      onClick={() => onRemoveItem(item.id)}
                      className="ml-1 flex h-8 w-8 items-center justify-center rounded-full text-[#f6e7d0]/50 hover:text-[#ffb8c6]"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}

              {/* Service Mode & Guest Details */}
              <form id="order-checkout-form" onSubmit={handleSubmit} className="space-y-4 pt-4">
                <div>
                  <label className="mb-2 block text-xs font-medium text-[#d99a5b]">
                    Service Preference
                  </label>
                  <div className="grid grid-cols-2 gap-2 rounded-xl border border-[#f5c76a]/20 bg-[#25150e] p-1">
                    {(['Pickup', 'Table'] as const).map((mode) => (
                      <button
                        key={mode}
                        type="button"
                        onClick={() => setServiceMode(mode)}
                        className={`rounded-lg py-2 text-xs font-medium transition-colors ${
                          serviceMode === mode
                            ? 'bg-[#f5c76a] text-[#1b0f0a]'
                            : 'text-[#f6e7d0]/75 hover:text-[#f6e7d0]'
                        }`}
                      >
                        {mode === 'Pickup' ? 'Counter Pickup' : 'Table Service'}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="guest-name"
                    className="mb-1.5 block text-xs font-medium text-[#d99a5b]"
                  >
                    Your Name
                  </label>
                  <input
                    id="guest-name"
                    type="text"
                    required
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    placeholder="e.g. Clara Sterling"
                    className="w-full rounded-xl border border-[#f5c76a]/25 bg-[#25150e] px-3.5 py-2.5 text-sm text-[#f6e7d0] placeholder:text-[#f6e7d0]/35 focus:border-[#f5c76a] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="order-notes"
                    className="mb-1.5 block text-xs font-medium text-[#d99a5b]"
                  >
                    Barista Notes (optional)
                  </label>
                  <input
                    id="order-notes"
                    type="text"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Oat milk, extra warm, light ice..."
                    className="w-full rounded-xl border border-[#f5c76a]/25 bg-[#25150e] px-3.5 py-2.5 text-sm text-[#f6e7d0] placeholder:text-[#f6e7d0]/35 focus:border-[#f5c76a] focus:outline-none"
                  />
                </div>
              </form>
            </div>
          )}
        </div>

        {/* Drawer Footer */}
        {items.length > 0 && !confirmedOrder && (
          <div className="border-t border-[#f5c76a]/18 bg-[#20120c] px-6 py-5">
            <div className="mb-4 flex items-center justify-between text-sm">
              <span className="text-[#f6e7d0]/75">Subtotal</span>
              <span className="tabular-nums font-serif-display text-xl font-semibold text-[#f5c76a]">
                ${subtotal.toFixed(2)}
              </span>
            </div>
            <button
              type="submit"
              form="order-checkout-form"
              className="w-full rounded-full bg-gradient-to-r from-[#f5c76a] via-[#f6d992] to-[#d99a5b] py-3.5 text-sm font-semibold text-[#1b0f0a] shadow-[0_8px_24px_rgba(245,199,106,0.28)] transition-transform hover:-translate-y-0.5"
            >
              Confirm Salon Order · ${subtotal.toFixed(2)}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
