import { Header, Footer } from '../../components';
import {Landing} from '../ServiceCollection';
import data from '../service-catalog.json';
export const metadata = {"title": "Billing Compliance Review", "description": "The work includes comprehensive audit of current billing procedures, identification of compliance gaps and risks.", "alternates": {"canonical": "https://outsourcedbillingservices.com/services/billing-compliance-review"}, "openGraph": {"images": ["https://outsourcedbillingservices.com/service-photos/billing-compliance-review.webp"]}};
export default function Page(){const s=data.find(x=>x.slug==="billing-compliance-review")!; return <><Header/><Landing s={s}/><Footer/></>}
