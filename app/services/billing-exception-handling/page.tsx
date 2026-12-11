import { Header, Footer } from '../../components';
import {Landing} from '../ServiceCollection';
import data from '../service-catalog.json';
export const metadata = {"title": "Billing Exception Handling", "description": "The work includes identification of billing discrepancies, resolution of exceptions through investigation and correction.", "alternates": {"canonical": "https://outsourcedbillingservices.com/services/billing-exception-handling"}, "openGraph": {"images": ["https://outsourcedbillingservices.com/service-photos/billing-exception-handling.webp"]}};
export default function Page(){const s=data.find(x=>x.slug==="billing-exception-handling")!; return <><Header/><Landing s={s}/><Footer/></>}
