import { Header, Footer } from '../../components';
import {Landing} from '../ServiceCollection';
import data from '../service-catalog.json';
export const metadata = {"title": "Billing Software Integration Support", "description": "The work includes seamless integration of billing software with ERP/CRM, data synchronization between billing and business systems.", "alternates": {"canonical": "https://outsourcedbillingservices.com/services/billing-software-integration"}, "openGraph": {"images": ["https://outsourcedbillingservices.com/service-photos/billing-software-integration.webp"]}};
export default function Page(){const s=data.find(x=>x.slug==="billing-software-integration")!; return <><Header/><Landing s={s}/><Footer/></>}
