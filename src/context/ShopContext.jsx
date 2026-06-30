import React, { createContext, useState, useContext, useEffect } from 'react';

const ShopContext = createContext();

export const useShop = () => {
  const context = useContext(ShopContext);
  if (!context) {
    throw new Error('useShop must be used within a ShopProvider');
  }
  return context;
};

export const ShopProvider = ({ children }) => {
  const [cart, setCart] = useState(() => {
    const localData = localStorage.getItem('ak_resin_cart');
    return localData ? JSON.parse(localData) : [];
  });

  const [wishlist, setWishlist] = useState(() => {
    const localData = localStorage.getItem('ak_resin_wishlist');
    return localData ? JSON.parse(localData) : [];
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [checkoutItem, setCheckoutItem] = useState(null); // Used for single direct order or full cart order

  useEffect(() => {
    localStorage.setItem('ak_resin_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('ak_resin_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  const addToCart = (product, quantity, sizeVariant, color, customName, customMessage, photoName, deliveryDate) => {
    const sizePriceOffset = sizeVariant ? (product.variants.find(v => v.size === sizeVariant)?.priceOffset || 0) : 0;
    const finalUnitPrice = product.price + sizePriceOffset;

    const newCartItem = {
      cartId: Date.now().toString(),
      productId: product.id,
      name: product.name,
      image: product.image,
      quantity: parseInt(quantity) || 1,
      variant: sizeVariant || (product.variants[0]?.size || 'Standard'),
      color: color || (product.colors[0] || 'Default'),
      customName: customName || '',
      customMessage: customMessage || '',
      photoName: photoName || '',
      deliveryDate: deliveryDate || '',
      unitPrice: finalUnitPrice,
      totalPrice: finalUnitPrice * (parseInt(quantity) || 1)
    };

    setCart(prevCart => {
      // If exactly the same item exists (same customization, size, color, etc.), merge quantities
      const existingIndex = prevCart.findIndex(item => 
        item.productId === newCartItem.productId &&
        item.variant === newCartItem.variant &&
        item.color === newCartItem.color &&
        item.customName === newCartItem.customName &&
        item.customMessage === newCartItem.customMessage
      );

      if (existingIndex > -1) {
        const updatedCart = [...prevCart];
        updatedCart[existingIndex].quantity += newCartItem.quantity;
        updatedCart[existingIndex].totalPrice = updatedCart[existingIndex].unitPrice * updatedCart[existingIndex].quantity;
        return updatedCart;
      }
      return [...prevCart, newCartItem];
    });

    setIsCartOpen(true);
  };

  const removeFromCart = (cartId) => {
    setCart(prevCart => prevCart.filter(item => item.cartId !== cartId));
  };

  const clearCart = () => {
    setCart([]);
  };

  const toggleWishlist = (productId) => {
    setWishlist(prev => {
      if (prev.includes(productId)) {
        return prev.filter(id => id !== productId);
      }
      return [...prev, productId];
    });
  };

  const isInWishlist = (productId) => {
    return wishlist.includes(productId);
  };

  const openCheckoutForCart = () => {
    setCheckoutItem({ type: 'cart', items: cart });
    setIsCheckoutOpen(true);
  };

  const openCheckoutForProduct = (product, quantity, sizeVariant, color, customName, customMessage, photoName, deliveryDate) => {
    const sizePriceOffset = sizeVariant ? (product.variants.find(v => v.size === sizeVariant)?.priceOffset || 0) : 0;
    const finalUnitPrice = product.price + sizePriceOffset;
    
    const singleItem = {
      productId: product.id,
      name: product.name,
      image: product.image,
      quantity: parseInt(quantity) || 1,
      variant: sizeVariant || (product.variants[0]?.size || 'Standard'),
      color: color || (product.colors[0] || 'Default'),
      customName: customName || '',
      customMessage: customMessage || '',
      photoName: photoName || '',
      deliveryDate: deliveryDate || '',
      unitPrice: finalUnitPrice,
      totalPrice: finalUnitPrice * (parseInt(quantity) || 1)
    };

    setCheckoutItem({ type: 'single', items: [singleItem] });
    setIsCheckoutOpen(true);
  };

  // Checkout redirect logic
  const handleConfirmOrder = (customerDetails, orderSummary, items) => {
    const phone = "+919876543210"; // Constant owner WhatsApp number
    
    // Construct items list formatted text
    let itemsText = "";
    items.forEach((item, idx) => {
      itemsText += `\n*Product ${idx + 1}:* ${item.name}\n`;
      itemsText += `- *Variant:* ${item.variant}\n`;
      itemsText += `- *Color:* ${item.color}\n`;
      if (item.customName) itemsText += `- *Custom Name:* ${item.customName}\n`;
      if (item.customMessage) itemsText += `- *Custom Message:* ${item.customMessage}\n`;
      if (item.photoName) itemsText += `- *Uploaded File:* ${item.photoName}\n`;
      if (item.deliveryDate) itemsText += `- *Requested Delivery:* ${item.deliveryDate}\n`;
      itemsText += `- *Quantity:* ${item.quantity}\n`;
      itemsText += `- *Item Total:* ₹${item.totalPrice}\n`;
    });

    const msg = `Hello AK Resin Art 👋

I would like to place an order.

*Customer Details*

Name: ${customerDetails.name}
Phone: ${customerDetails.phone}
Email: ${customerDetails.email || 'N/A'}

*Delivery Address*

House: ${customerDetails.house}
Street: ${customerDetails.street}
Area: ${customerDetails.area}
City: ${customerDetails.city}
State: ${customerDetails.state}
Pincode: ${customerDetails.pincode}
Country: ${customerDetails.country}

*Product Details*
${itemsText}
*Order Summary*

Subtotal: ₹${orderSummary.subtotal}
Packaging: ₹${orderSummary.packaging}
Shipping: ₹${orderSummary.shipping}
Discount: -₹${orderSummary.discount}
*Total: ₹${orderSummary.total}*

Special Instructions:
${customerDetails.specialInstructions || 'None'}

Please confirm my order.

Thank you ❤️`;

    // URI encode the message and build redirect link
    const encodedText = encodeURIComponent(msg);
    const whatsappUrl = `https://wa.me/${phone}?text=${encodedText}`;
    
    // Open in new tab
    window.open(whatsappUrl, '_blank');
    
    // Clear cart if they ordered from cart
    if (checkoutItem && checkoutItem.type === 'cart') {
      clearCart();
    }
    
    setIsCheckoutOpen(false);
    setCheckoutItem(null);
  };

  return (
    <ShopContext.Provider value={{
      cart,
      wishlist,
      isCartOpen,
      setIsCartOpen,
      isCheckoutOpen,
      setIsCheckoutOpen,
      checkoutItem,
      setCheckoutItem,
      addToCart,
      removeFromCart,
      clearCart,
      toggleWishlist,
      isInWishlist,
      openCheckoutForCart,
      openCheckoutForProduct,
      handleConfirmOrder
    }}>
      {children}
    </ShopContext.Provider>
  );
};
