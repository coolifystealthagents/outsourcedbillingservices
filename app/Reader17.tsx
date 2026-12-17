"use client";
import {usePathname} from "next/navigation";
import Script from "next/script";
export default function Reader17(){
 const path=(usePathname()||"").replace(/\/$/,"");
 return ["/services/invoice-preparation", "/services/billing-data-quality-review", "/services/subscription-billing-support", "/services/customer-billing-support", "/services/revenue-schedule-preparation", "/services/credit-memo-administration", "/services/month-end-billing-support", "/services/dispute-documentation", "/services/billing-reconciliation", "/services/collections-follow-up", "/services/payment-posting", "/services/usage-billing-administration"].includes(path)?<><link rel="stylesheet" href="/service-media/guide17-3cd9afb7b.css"/><Script src="/service-media/reader17.js" strategy="afterInteractive" /></>:null;
}
