import { Header, Footer } from '../../components';
import {Landing} from '../ServiceCollection';
import data from '../service-catalog.json';
export const metadata = {"title": "Billing System Data Migration", "description": "The work includes data extraction from legacy billing systems, data cleansing and validation.", "alternates": {"canonical": "https://outsourcedbillingservices.com/services/billing-system-data-migration"}, "openGraph": {"images": ["https://outsourcedbillingservices.com/service-photos/billing-system-data-migration.webp"]}};
export default function Page(){const s=data.find(x=>x.slug==="billing-system-data-migration")!; return <><Header/><Landing s={s}/><Footer/></>}
