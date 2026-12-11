import { Header, Footer } from '../../components';
import {Landing} from '../ServiceCollection';
import data from '../service-catalog.json';
export const metadata = {"title": "Billing Process Optimization", "description": "The work includes assessment of current billing workflows, recommendations for process improvements.", "alternates": {"canonical": "https://outsourcedbillingservices.com/services/billing-process-optimization"}, "openGraph": {"images": ["https://outsourcedbillingservices.com/service-photos/billing-process-optimization.webp"]}};
export default function Page(){const s=data.find(x=>x.slug==="billing-process-optimization")!; return <><Header/><Landing s={s}/><Footer/></>}
