"use client";
import Image from "next/image";
import { X, Minus, Plus, Trash2, ShoppingBag, MessageCircle } from "lucide-react";
import { useCartStore } from "@/store/cartStore";
import { formatPrice } from "@/lib/products";

export default function CartDrawer() {
  const {
    items,
    isOpen,
    closeCart,
    removeItem,
    updateQuantity,
    totalPrice,
    checkoutWhatsApp,
    totalItems,
  } = useCartStore();

  // Don't render anything when closed — avoids CSS animation issues
  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 z-50"
        onClick={closeCart}
      />

      {/* Drawer Panel */}
      <div className="fixed top-0 right-0 h-full w-full max-w-sm bg-white z-50 flex flex-col shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
          <div className="flex items-center gap-2">
            <ShoppingBag size={18} strokeWidth={1.8} />
            <span className="font-black text-[15px] uppercase tracking-tight">
              Carrito ({totalItems()})
            </span>
          </div>
          <button
            onClick={closeCart}
            className="p-1.5 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <X size={20} strokeWidth={1.8} />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-5">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full gap-4 text-center">
              <ShoppingBag size={56} strokeWidth={1} className="text-gray-200" />
              <p className="text-sm text-gray-400 font-semibold">Tu carrito esta vacio</p>
              <button
                onClick={closeCart}
                className="bg-[#0A0A0A] text-white text-sm font-bold px-6 py-3 rounded-xl uppercase tracking-wide"
              >
                Ver catalogo
              </button>
            </div>
          ) : (
            items.map((item) => (
              <div key={`${item.product.id}-${item.size}`} className="flex gap-3">
                <div className="relative w-20 h-20 bg-[#F2F2F2] rounded-xl overflow-hidden shrink-0">
                  <Image
                    src={item.product.image}
                    alt={item.product.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">
                    {item.product.brand}
                  </p>
                  <p className="text-sm font-bold leading-tight line-clamp-2 mb-1">
                    {item.product.name}
                  </p>
                  <p className="text-xs text-gray-500 mb-2">
                    Talla: <strong>{item.size}</strong>
                  </p>
                  <div className="flex items-center justify-between">
                    {/* Qty Controls */}
                    <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden">
                      <button
                        onClick={() =>
                          updateQuantity(item.product.id, item.size, item.quantity - 1)
                        }
                        className="px-2.5 py-1.5 hover:bg-gray-100 transition-colors"
                      >
                        <Minus size={12} />
                      </button>
                      <span className="px-3 text-sm font-bold border-x border-gray-200">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() =>
                          updateQuantity(item.product.id, item.size, item.quantity + 1)
                        }
                        className="px-2.5 py-1.5 hover:bg-gray-100 transition-colors"
                      >
                        <Plus size={12} />
                      </button>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-black text-sm">
                        {formatPrice(item.product.price * item.quantity)}
                      </span>
                      <button
                        onClick={() => removeItem(item.product.id, item.size)}
                        className="text-gray-300 hover:text-red-500 transition-colors"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-gray-100 px-5 py-5 space-y-4">
            <div className="bg-gray-50 rounded-xl p-3">
              <p className="text-[11px] text-gray-500 font-semibold leading-relaxed">
                Importamos directo desde Miami. Cerramos tu pedido por WhatsApp de forma segura y transparente.
              </p>
            </div>
            <div className="flex justify-between items-center">
              <span className="font-semibold text-sm text-gray-600">Total:</span>
              <span className="font-black text-xl">{formatPrice(totalPrice())}</span>
            </div>
            <button
              onClick={checkoutWhatsApp}
              className="w-full bg-[#25D366] hover:bg-[#1ebe5d] text-white font-black py-4 rounded-xl uppercase tracking-wide flex items-center justify-center gap-2 text-sm transition-colors"
            >
              <MessageCircle size={18} />
              Finalizar pedido por WhatsApp
            </button>
            <p className="text-center text-[11px] text-gray-400">
              Coordinamos pago y envio directamente contigo.
            </p>
          </div>
        )}
      </div>
    </>
  );
}
