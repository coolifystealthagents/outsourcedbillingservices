import { AcrClient } from './acr-client';
import Script from 'next/script';
import './globals.css';
import "./field-design.css";
import type { Metadata } from 'next';
import "./site-chrome-fixes.css";
import "./typography.css";

export const metadata: Metadata = { metadataBase: new URL('https://outsourcedbillingservices.com'), title: { default: 'Outsourced Billing Services | Filipino billing support', template: '%s' }, description: 'Plan a Filipino billing desk for invoice prep, claims admin, payment follow-up, account notes, exception handling, and weekly review.', openGraph: { title: 'Outsourced Billing Services', description: 'Filipino billing support with clear ownership, approval rules, and weekly checks.', url: 'https://outsourcedbillingservices.com', siteName: 'Outsourced Billing Services', type:'website' } };
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang='en'><body><a className="skip-link" href="#main-content">Skip to main content</a>{children}<AcrClient/><Script id="acr-tracker-config" strategy="beforeInteractive">{`window.ACR_TRACKER_CONFIG={siteId:'outsourced-billing-services',endpoint:'/ingest/track',debug:false,funnelSteps:[{path:'/contact-us',step:1,label:'Form Page',event:'funnel_form_page'},{path:'/contact',step:1,label:'Form Page',event:'funnel_form_page'},{path:'/thank-you',step:2,label:'Form Submitted',event:'funnel_form_submitted'},{path:'/thanks-whats-next',step:3,label:'Booking Confirmed',event:'funnel_booking_confirmed'}]};`}</Script><Script src="https://acrtracking.stealthagents.us/v1/tracker.js" strategy="afterInteractive"/>
        <Script
          id="databull-analytics"
          src="https://databull.stealthagents.us/js/script.js"
          data-website-id="dc_w1j0fl8v4tkc74"
          data-domain="outsourcedbillingservices.com"
          strategy="afterInteractive"
        /><PostCoverAssets /><Reader17 /></body></html>}

import PostCoverAssets from "./PostCoverAssets";

import Reader17 from "./Reader17";
