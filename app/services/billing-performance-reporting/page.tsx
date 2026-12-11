import { Header, Footer } from '../../components';
import {Landing} from '../ServiceCollection';
import data from '../service-catalog.json';
export const metadata = {"title": "Billing Performance Reporting", "description": "The work includes customized billing performance dashboards, regular KPI reports and analysis.", "alternates": {"canonical": "https://outsourcedbillingservices.com/services/billing-performance-reporting"}, "openGraph": {"images": ["https://outsourcedbillingservices.com/service-photos/billing-performance-reporting.webp"]}};
export default function Page(){const s=data.find(x=>x.slug==="billing-performance-reporting")!; return <><Header/><Landing s={s}/><Footer/></>}
