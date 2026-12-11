import { Header, Footer } from '../../components';
import {Landing} from '../ServiceCollection';
import data from '../service-catalog.json';
export const metadata = {"title": "Billing Audit Preparation", "description": "The work includes organized billing records ready for audit, audit compliance checklists and documentation.", "alternates": {"canonical": "https://outsourcedbillingservices.com/services/billing-audit-preparation"}, "openGraph": {"images": ["https://outsourcedbillingservices.com/service-photos/billing-audit-preparation.webp"]}};
export default function Page(){const s=data.find(x=>x.slug==="billing-audit-preparation")!; return <><Header/><Landing s={s}/><Footer/></>}
