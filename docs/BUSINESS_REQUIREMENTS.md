# Business Requirements Document (BRD): Moh Kaya

## 1. Business Context & Strategic Goals
Moh Kaya aims to establish itself as the premier brand for Southeast Asian Kaya spreads in India. The business model emphasizes artisanal craftsmanship, small-batch cooking, and premium quality over mass production.

### Primary Business Objectives
1. **Drive High-Margin D2C Sales**: Focus online traffic directly to the brand-owned storefront, keeping transaction fees and marketplace commissions minimal.
2. **Build a Content Moat**: Establish industry authority in India for Southeast Asian breakfast cultures, driving organic customer acquisition without relying heavily on paid ads.
3. **Establish Founder Storytelling**: Leverage Anokhi Dasgupta’s brand narrative to justify a premium price point (craftsmanship, natural ingredients, no preservatives).
4. **Acquire Repeat Customers**: Implement a high-value newsletter and automated batch alert system to keep customers coming back for fresh batches.

---

## 2. Product Catalog, Inventory & Batch Strategy
The brand starts with a curated product line of five core kaya flavors, each 200g:
- **Caramel Kaya** (Rich, deep caramelized coconut egg jam)
- **Pandan Kaya** (Herbaceous, bright green, authentic pandan leaf flavor)
- **Cardamom Kaya** (Subtle Indian spice infusion)
- **Mango Dessert Kaya** (Seasonal tropical variation)
- **Saffron Kaya** (Ultra-luxury, saffron-infused celebration spread)

### Variant Strategy
Each flavor offers a choice:
- **Classic**: The traditional recipe using fresh organic eggs.
- **Vegan**: 100% plant-based formulation utilizing premium coconut milk, pandan extracts, and agar/organic starches as natural stabilizers.

### Batch & Inventory Management
- Kaya jam is cooked fresh in batches. Batch sizes are limited (e.g., 50–100 jars per flavor per week).
- WooCommerce must track inventory per variation.
- When a batch is sold out, checkout is disabled for that batch, and users are prompted to subscribe to the "Fresh Batch Notification List."

---

## 3. Shipping, Payments & Legal Compliance (India Market)
### Shipping Framework
- **Hyperlocal (Bengaluru)**: Same-day or next-day delivery via local courier services (e.g., Dunzo, Porter, Borzo) to maintain absolute freshness.
- **National (Pan-India)**: Shipped in temperature-insulated packaging via express air courier services (e.g., Blue Dart, Delhivery Air) with an expected transit time of 24–48 hours.
- **Shipping Rates**: Free shipping above ₹1,200; standard flat-rate of ₹150 for orders below.

### Payments
- **Payment Gateway**: Razorpay integration.
- **Supported Payment Methods**: UPI (GPay, PhonePe, Paytm), Credit/Debit Cards (Visa, Mastercard, RuPay), and Netbanking.
- **Cash on Delivery (COD)**: Disabled to prevent delivery failures of highly perishable food items.

### Taxation
- **GST Compliance**: Food spreads attract standard Indian GST (typically 18% HSN Code 2106).
- **Invoicing**: Automatic generation of compliant tax invoices with HSN codes and breakdown of CGST/SGST/IGST sent to the customer upon order confirmation.

---

## 4. Operational Governance

### Ownership
- **Business Operations & Logistics**: Anokhi Dasgupta (Founder)
- **Financial & Tax Accounting**: Finance Consultant
- **E-commerce Platform Administration**: Web Development Team / WooCommerce Admin

### Assumptions
1. High-income urban households in Tier 1 Indian cities (Bengaluru, Mumbai, Delhi-NCR) represent the primary customer base.
2. Perishable shipping logs do not exceed a 3% damage or spoilage rate.

### Risks & Mitigations
- **Risk**: Spoilage during national transit due to courier delays or extreme summer temperatures.
  - *Mitigation*: Pack jam jars in thermal-insulative bubble wrap with small gel ice packs for out-of-Bangalore shipments.
- **Risk**: Checkout drop-offs due to complex steps.
  - *Mitigation*: Implement a single-page checkout optimized for mobile UPI quick-payment.

### Dependencies
- Continuous ingredient supply chain (imports of premium pandan leaves and high-quality coconut products).
- Razorpay account verification and active payment processing status.

### Future Considerations
- Introducing corporate gifting packages for Indian festivals (Diwali, New Year).
- Wholesale supply partnerships with select premium specialty cafes in metro cities.
