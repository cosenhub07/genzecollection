import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { siteConfig } from "@/lib/siteConfig";

interface PolicySection {
  h: string;
  p?: string;
  bullets?: string[];
}

interface PolicyPageData {
  title: string;
  subtitle: string;
  updatedAt: string;
  sections: PolicySection[];
  showContactCards?: boolean;
}

const BRAND = "GenZ-è Collection";
const ADDRESS = siteConfig.contact.address;
const EMAIL = siteConfig.contact.email;
const WA_NUMBER = siteConfig.contact.whatsapp;
const WA_DISPLAY = "+91 99786 56723";
const ALT_PHONE = "+91 70414 89150";
const LAST_UPDATED = "December 9, 2026";

const PRIVACY_POLICY: PolicyPageData = {
  title: "Privacy Policy",
  subtitle:
    "How GenZ-è Collection collects, uses, protects, and respects your personal data in compliance with India's Digital Personal Data Protection Act (DPDPA), 2023 and IT Rules.",
  updatedAt: LAST_UPDATED,
  sections: [
    {
      h: "1. Who We Are",
      p: `This website (genzecollection.vercel.app) is owned and operated by ${BRAND}, located at ${ADDRESS}. We are committed to safeguarding your privacy when you browse our storefront, place an order, or contact us via WhatsApp or email.`,
    },
    {
      h: "2. Information We Collect",
      p: "We collect only the information strictly necessary to process your orders, deliver your garments, prevent fraud, and improve your shopping experience:",
      bullets: [
        "Identity & Contact Details: Full name, phone number, email address, and WhatsApp number.",
        "Shipping & Billing Details: Delivery address, city, state, 6-digit pincode, and delivery instructions.",
        "Order & Transaction Records: Items purchased, sizes selected, coupon codes applied, order status, and payment confirmation references (we NEVER store your debit/credit card numbers, CVV, or UPI PINs).",
        "Storefront Usage & Session Analytics: Anonymous session IDs, pages viewed, products viewed, cart activity, device type, and UTM/referrer source to improve site speed, size availability, and cart recovery.",
      ],
    },
    {
      h: "3. How We Use Your Information",
      bullets: [
        "To verify, pack, dispatch, and deliver your orders across India.",
        "To send transactional order confirmations, payment receipts, AWB tracking links, and delivery alerts via WhatsApp, SMS, or email.",
        "To process size exchanges, returns, refunds, and customer support requests.",
        "To prevent fraudulent orders, duplicate COD abuse, and Return-to-Origin (RTO) losses.",
        "To send abandoned cart reminders or new drop alerts (you may opt out at any time by replying STOP on WhatsApp or emailing us).",
      ],
    },
    {
      h: "4. Payment & Data Security",
      p: "All web traffic is encrypted using HTTPS/TLS. Online payments (when enabled) are processed strictly through PCI-DSS compliant payment gateways (such as Cashfree Payments) or direct verified UPI. Our database uses Row Level Security (RLS) and server-side access controls so your personal records are never publicly exposed.",
    },
    {
      h: "5. Sharing With Trusted Partners",
      p: "We NEVER sell or rent your personal data to third-party brokers. We share only required order details with:",
      bullets: [
        "Logistics & Courier Partners (e.g., Shiprocket, Delhivery, Bluedart) strictly for shipping, pickup, and delivery.",
        "Payment Gateways (e.g., Cashfree Payments) strictly for payment verification and refunds.",
        "Cloud Infrastructure Providers (Vercel, Supabase, Cloudinary) strictly for secure website hosting and media delivery.",
        "Law enforcement or regulatory authorities only when legally required under Indian law.",
      ],
    },
    {
      h: "6. Cookies & Local Storage",
      p: "We use essential browser storage and cookies to keep items in your shopping cart, maintain secure sessions, and measure storefront conversion funnels. You can clear cookies anytime in your browser settings, though clearing storage will reset your cart.",
    },
    {
      h: "7. Your Rights Under Indian Law (DPDPA 2023)",
      bullets: [
        "Right to Access: Request a summary of personal data we hold about you.",
        "Right to Correction: Update inaccurate phone numbers, emails, or addresses.",
        "Right to Erasure: Request deletion of your account/contact data once statutory tax and order record retention periods expire.",
        "Right to Opt Out: Unsubscribe from promotional WhatsApp or email messages anytime.",
      ],
    },
    {
      h: "8. Grievance Officer & Privacy Contact",
      p: `For any privacy questions, data deletion requests, or complaints, contact our Grievance Desk (Support Team) at ${EMAIL} or WhatsApp/Call ${WA_DISPLAY}. We acknowledge all requests within 24 hours and resolve them within 7 business days.`,
    },
  ],
};

const TERMS_AND_CONDITIONS: PolicyPageData = {
  title: "Terms & Conditions",
  subtitle:
    "Please read these terms carefully before browsing or placing an order with GenZ-è Collection. By using our platform, you agree to be bound by these terms.",
  updatedAt: LAST_UPDATED,
  sections: [
    {
      h: "1. General & Eligibility",
      p: `This e-commerce platform is operated by ${BRAND} (${ADDRESS}). By placing an order, you confirm that you are at least 18 years old (or using the platform under the supervision of a parent/legal guardian) and that all contact and shipping details you provide are accurate and complete.`,
    },
    {
      h: "2. Products, Sizing & Color Accuracy",
      bullets: [
        "Our streetwear, boxy-fit, and oversized silhouettes are designed with relaxed proportions. Please check our Size Guide on every product page before ordering.",
        "Garment measurements may vary by ±0.5 to 1 inch due to artisanal cutting, stitching, and fabric wash processes.",
        "Actual product colors may vary slightly from photographs due to studio lighting and individual phone/monitor display calibration.",
      ],
    },
    {
      h: "3. Pricing, Taxes & Discount Codes",
      bullets: [
        "All prices listed on the website are in Indian Rupees (INR / ₹) and are inclusive of applicable taxes unless stated otherwise at checkout.",
        "Prices, offers, and stock availability are subject to change without prior notice. If an order is placed at an obvious typographical or technical pricing error, we reserve the right to cancel the order and issue a full refund.",
        "Only one discount/coupon code may be applied per order unless explicitly stated. Coupons cannot be exchanged for cash.",
      ],
    },
    {
      h: "4. Order Acceptance, Payments & Verification",
      bullets: [
        "WhatsApp Checkout: Orders placed via WhatsApp are confirmed once our team verifies stock and receives UPI/payment confirmation on our official number (+91 99786 56723).",
        "Online Prepaid Orders (Cashfree / UPI / Cards): Confirmed automatically upon verified payment gateway capture.",
        "Cash on Delivery (COD): Subject to pincode serviceability, maximum order value limits, and optional phone/WhatsApp confirmation to prevent fake orders.",
        "We reserve the right to refuse or cancel orders suspected of fraud, bulk reselling without permission, or repeated COD refusals (RTO).",
      ],
    },
    {
      h: "5. Shipping, Risk of Loss & Delivery",
      p: "Delivery timelines shown at checkout are estimates based on courier partner performance. While we dispatch promptly from Kim, Surat, delays caused by weather, strikes, remote pincodes, or courier disruptions are outside our direct control. Risk of loss passes to you upon verified delivery at your provided address.",
    },
    {
      h: "6. Intellectual Property",
      p: `All content on this website — including the ${BRAND} name, logo, product photography, reels, videos, graphics, and copy — is the exclusive property of ${BRAND}. Unauthorized reproduction, scraping, or commercial reuse is strictly prohibited.`,
    },
    {
      h: "7. Limitation of Liability",
      p: `To the maximum extent permitted by Indian law, ${BRAND} shall not be liable for any indirect, incidental, or consequential damages arising from the use of our storefront or products. Our maximum aggregate liability for any order shall not exceed the total amount paid by you for that order.`,
    },
    {
      h: "8. Governing Law & Jurisdiction",
      p: "These Terms & Conditions are governed by the laws of India. Any disputes arising out of or relating to your use of this website or any purchase shall be subject to the exclusive jurisdiction of the competent courts in Surat, Gujarat, India.",
    },
  ],
};

const REFUND_AND_CANCELLATION: PolicyPageData = {
  title: "Refund, Return, Exchange & Cancellation Policy",
  subtitle:
    "Clear, fair, and transparent rules for cancellations, 7-day size exchanges, damaged-item replacements, and verified refund timelines.",
  updatedAt: LAST_UPDATED,
  sections: [
    {
      h: "1. Order Cancellation Policy",
      bullets: [
        "Before Dispatch (Free Cancellation): You can cancel your order free of charge within 12 hours of placing it or anytime before it is packed and handed over to our courier partner.",
        "How to Cancel: Message us on WhatsApp at +91 99786 56723 with your Order Number (GENZ-E-...) or email genze.surat@gmail.com.",
        "After Dispatch: Once a shipment is dispatched (AWB generated), it cannot be cancelled mid-transit. For prepaid orders refused at the doorstep, forward & return shipping charges may be deducted from the refund.",
      ],
    },
    {
      h: "2. 7-Day Easy Size Exchange & Return Window",
      p: "We stand behind the quality and fit of every GenZ-è piece. You may request a size exchange or eligible return within 7 calendar days of delivery, provided all conditions below are met:",
      bullets: [
        "The garment is unworn, unwashed, unaltered, and free of perfume, deodorant, makeup, or stains.",
        "All original brand tags, barcode labels, and original packaging are completely intact.",
        "Customers near Surat can also walk into our Kim, Surat store for an instant same-day size exchange!",
      ],
    },
    {
      h: "3. Damaged, Defective, or Wrong Item Received (Mandatory Unboxing Video)",
      p: "To protect both genuine customers and our warehouse from transit errors, a continuous, unedited 360-degree unboxing video (clearly showing the sealed courier shipping label before opening and the issue inside) is mandatory for reporting damaged, defective, or wrong/missing items.",
      bullets: [
        "Report the issue within 48 hours of delivery via WhatsApp (+91 99786 56723) or our /track page.",
        "Once verified, we arrange a 100% FREE reverse pickup and send an express replacement or full refund at zero extra cost to you.",
      ],
    },
    {
      h: "4. Non-Returnable / Non-Refundable Items",
      bullets: [
        "Items purchased during Flash Sales, Clearance Drops, or heavily discounted Combo Packs (eligible for size exchange only, subject to stock).",
        "Products returned without original tags, damaged by customer misuse, or washed/worn.",
        "COD handling fees and express shipping charges (if any) are non-refundable unless the item received was defective or incorrect.",
      ],
    },
    {
      h: "5. Reverse Pickup & Quality Check (QC)",
      p: "Once your return/exchange request is approved, reverse pickup is scheduled within 2–3 business days (subject to courier reverse-pickup serviceability at your pincode; if unserviceable, you may self-ship via India Post/DTDC and share the receipt). After the parcel reaches our Kim, Surat warehouse, our team completes Quality Check (QC) within 2–3 business days.",
    },
    {
      h: "6. Refund Mode & Exact Timelines",
      bullets: [
        "Prepaid Orders (Cashfree / UPI / Cards / Netbanking): Approved refunds are credited back to your original payment source within 5–7 business days after QC approval.",
        "WhatsApp UPI / COD Orders: Approved refunds are transferred directly to your verified UPI ID or Bank Account (IMPS/NEFT) within 5–7 business days after QC approval — or issued instantly as 100% GenZ-è Store Credit.",
        "Size Exchanges: Replacement size is dispatched within 24–48 hours of QC approval (subject to stock availability; if out of stock, you may choose another item or a full refund).",
      ],
    },
    {
      h: "7. How to Start a Return or Exchange",
      p: `Visit our Order Tracking page (/track), enter your Order Number (GENZ-E-...) and phone/email, and submit a Return/Exchange request — or WhatsApp us directly at ${WA_DISPLAY} with your Order Number.`,
    },
  ],
};

const SHIPPING_POLICY: PolicyPageData = {
  title: "Shipping & Delivery Policy",
  subtitle:
    "Fast, tracked pan-India dispatch from our Kim, Surat warehouse to your doorstep.",
  updatedAt: LAST_UPDATED,
  sections: [
    {
      h: "1. Dispatch & Processing Time",
      p: "All confirmed orders are quality-checked, packed, and dispatched within 24–48 business hours (Monday to Saturday, excluding national and regional public holidays) from our Kim, Surat warehouse.",
    },
    {
      h: "2. Estimated Pan-India Delivery Timelines",
      bullets: [
        "Surat & Gujarat: 1–3 business days after dispatch.",
        "Major Metro Cities (Mumbai, Delhi NCR, Bengaluru, Pune, Ahmedabad, Hyderabad, Chennai, Kolkata): 2–4 business days.",
        "Tier-2 & Tier-3 Cities: 4–7 business days.",
        "Remote Regions (North-East India, J&K, Ladakh, Andaman & Nicobar): 7–10 business days.",
      ],
    },
    {
      h: "3. Shipping Charges",
      bullets: [
        "Prepaid & WhatsApp Confirmed Orders: FREE Pan-India Shipping.",
        "Cash on Delivery (COD, when active): Standard COD handling fee (displayed clearly at checkout before you place the order).",
      ],
    },
    {
      h: "4. Order Tracking",
      p: "Once dispatched, you will receive your Courier Partner Name and AWB Tracking Number. You can check live delivery progress anytime on our Track Your Order page (/track).",
    },
    {
      h: "5. Delivery Attempts & Undelivered Parcels (RTO)",
      p: "Our courier partners make up to 3 delivery attempts. Please ensure your phone number and complete address (with landmark and accurate 6-digit pincode) are correct. If a parcel returns to our warehouse (RTO) due to an incorrect address, unreachable phone, or repeated refusal, re-dispatch will require payment of forward shipping charges.",
    },
  ],
};

const CONTACT_US: PolicyPageData = {
  title: "Contact Us & Visit GenZ-è",
  subtitle:
    "Have a sizing question, order inquiry, bulk request, or feedback? Reach our Kim, Surat team directly on WhatsApp, phone, email, or visit our flagship store.",
  updatedAt: LAST_UPDATED,
  showContactCards: true,
  sections: [
    {
      h: "1. Retail Store & Warehouse Address",
      p: `${BRAND} — Clothes for the Next Generation (${siteConfig.tagline} · ${siteConfig.motto}). Address: ${ADDRESS} (Open Monday to Sunday, 10:30 AM – 9:00 PM IST).`,
    },
    {
      h: "2. Customer Support & Order Desk",
      bullets: [
        `Support Team (WhatsApp & Orders): ${WA_DISPLAY} (Fastest response — usually within 15–30 minutes during store hours).`,
        `Customer Helpline: ${ALT_PHONE} (For sizing, store directions, and general assistance).`,
        `Official Email: ${EMAIL} (For order issues, invoices, brand collaborations, and bulk/wholesale inquiries).`,
      ],
    },
    {
      h: "3. Grievance Redressal Officer (Indian E-Commerce Compliance)",
      p: `In accordance with the Information Technology Act, 2000 and Consumer Protection (E-Commerce) Rules, 2020, our designated Grievance Desk is managed by the Support Team (${BRAND}, ${ADDRESS} | Email: ${EMAIL} | Support Team: ${WA_DISPLAY}). All escalations are acknowledged within 24 hours and resolved within 7 business days.`,
    },
  ],
};

const PAGES: Record<string, PolicyPageData> = {
  "privacy-policy": PRIVACY_POLICY,
  "terms-of-service": TERMS_AND_CONDITIONS,
  "terms-and-conditions": TERMS_AND_CONDITIONS,
  "return-and-exchange-policy": REFUND_AND_CANCELLATION,
  "refund-policy": REFUND_AND_CANCELLATION,
  "cancellation-policy": REFUND_AND_CANCELLATION,
  "shipping-policy": SHIPPING_POLICY,
  "contact-us": CONTACT_US,
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = PAGES[slug];
  return {
    title: page ? `${page.title} | ${BRAND}` : `${BRAND}`,
    description: page?.subtitle ?? siteConfig.fullName,
  };
}

export default async function StaticInfoPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page: PolicyPageData = PAGES[slug] ?? {
    title: slug.replace(/-/g, " ").toUpperCase(),
    subtitle: siteConfig.fullName,
    updatedAt: LAST_UPDATED,
    sections: [
      {
        h: BRAND,
        p: `Visit us at ${ADDRESS}, WhatsApp us at ${WA_DISPLAY}, or email ${EMAIL}.`,
      },
    ],
  };

  return (
    <article
      className="static-page"
      style={{ maxWidth: "860px", margin: "0 auto", padding: "48px var(--gutter) 88px" }}
    >
      <header style={{ borderBottom: "1px solid var(--grid-line)", paddingBottom: "20px", marginBottom: "28px" }}>
        <p
          style={{
            fontSize: "11px",
            fontWeight: 700,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: "var(--grey)",
          }}
        >
          {BRAND} &middot; LAST UPDATED {page.updatedAt.toUpperCase()}
        </p>
        <h1
          style={{
            fontFamily: "var(--display)",
            fontSize: "clamp(26px, 4vw, 38px)",
            fontWeight: 700,
            textTransform: "uppercase",
            marginTop: "8px",
            lineHeight: 1.15,
          }}
        >
          {page.title}
        </h1>
        <p style={{ marginTop: "10px", fontSize: "14.5px", color: "#444", lineHeight: 1.6 }}>
          {page.subtitle}
        </p>
      </header>

      {page.showContactCards && (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "14px",
            marginBottom: "30px",
          }}
        >
          <div style={{ border: "1px solid var(--grid-line)", padding: "18px", background: "#f0fdf4" }}>
            <div style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "0.1em", color: "#15803d", textTransform: "uppercase" }}>
              WHATSAPP ORDERS &amp; SUPPORT
            </div>
            <div style={{ fontSize: "16px", fontWeight: 700, marginTop: "6px" }}>{WA_DISPLAY}</div>
            <p style={{ fontSize: "12.5px", color: "#444", marginTop: "4px" }}>
              Instant sizing help, order confirmation &amp; tracking.
            </p>
            <a
              href={`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent("Hi GenZ-è Collection, I need help with an order.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ink"
              style={{
                marginTop: "12px",
                display: "inline-block",
                background: "#15803d",
                borderColor: "#15803d",
                fontSize: "12px",
                padding: "9px 14px",
              }}
            >
              Chat on WhatsApp &rarr;
            </a>
          </div>

          <div style={{ border: "1px solid var(--grid-line)", padding: "18px", background: "var(--sand)" }}>
            <div style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "0.1em", color: "var(--grey)", textTransform: "uppercase" }}>
              EMAIL SUPPORT
            </div>
            <div style={{ fontSize: "15px", fontWeight: 700, marginTop: "6px", wordBreak: "break-all" }}>
              {EMAIL}
            </div>
            <p style={{ fontSize: "12.5px", color: "#444", marginTop: "4px" }}>
              Returns, invoices, wholesale &amp; grievance desk.
            </p>
            <a
              href={`mailto:${EMAIL}`}
              className="btn"
              style={{ marginTop: "12px", display: "inline-block", border: "1px solid #000", fontSize: "12px", padding: "9px 14px" }}
            >
              Send Email
            </a>
          </div>

          <div style={{ border: "1px solid var(--grid-line)", padding: "18px", background: "var(--sand)" }}>
            <div style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "0.1em", color: "var(--grey)", textTransform: "uppercase" }}>
              SELF-SERVE ORDER TRACKING
            </div>
            <div style={{ fontSize: "15px", fontWeight: 700, marginTop: "6px" }}>Track &amp; Returns</div>
            <p style={{ fontSize: "12.5px", color: "#444", marginTop: "4px" }}>
              Check live delivery status or request an exchange.
            </p>
            <Link
              href="/track"
              className="btn btn-ink"
              style={{ marginTop: "12px", display: "inline-block", fontSize: "12px", padding: "9px 14px" }}
            >
              Track Order
            </Link>
          </div>
        </div>
      )}

      <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
        {page.sections.map((s) => (
          <section key={s.h} style={{ paddingBottom: "18px", borderBottom: "1px solid #efefef" }}>
            <h2
              style={{
                fontFamily: "var(--display)",
                fontSize: "16px",
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "0.04em",
                marginBottom: "8px",
              }}
            >
              {s.h}
            </h2>
            {s.p && (
              <p style={{ fontSize: "14px", color: "#333", lineHeight: 1.7, marginBottom: s.bullets ? "10px" : 0 }}>
                {s.p}
              </p>
            )}
            {s.bullets && (
              <ul style={{ margin: 0, paddingLeft: "20px", display: "flex", flexDirection: "column", gap: "7px", fontSize: "14px", color: "#333", lineHeight: 1.65 }}>
                {s.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>

      {/* Policy Cross-Navigation Footer */}
      <nav
        aria-label="Store Policies"
        style={{
          marginTop: "36px",
          padding: "18px",
          background: "var(--sand)",
          border: "1px solid var(--grid-line)",
          display: "flex",
          flexWrap: "wrap",
          gap: "12px 20px",
          fontSize: "12.5px",
          fontWeight: 600,
        }}
      >
        <Link href="/pages/privacy-policy" style={{ textDecoration: "underline" }}>Privacy Policy</Link>
        <Link href="/pages/terms-of-service" style={{ textDecoration: "underline" }}>Terms &amp; Conditions</Link>
        <Link href="/pages/return-and-exchange-policy" style={{ textDecoration: "underline" }}>Refund &amp; Cancellation Policy</Link>
        <Link href="/pages/shipping-policy" style={{ textDecoration: "underline" }}>Shipping Policy</Link>
        <Link href="/pages/contact-us" style={{ textDecoration: "underline" }}>Contact Us</Link>
        <Link href="/track" style={{ textDecoration: "underline" }}>Track Order</Link>
      </nav>
    </article>
  );
}
