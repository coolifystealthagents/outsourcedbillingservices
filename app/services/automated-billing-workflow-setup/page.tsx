import { Header, Footer } from '../../components';
import {Landing} from '../ServiceCollection';
import data from '../service-catalog.json';
export const metadata = {"title": "Automated Billing Workflow Setup", "description": "The work includes design and configuration of automated billing workflows, integration with existing billing systems.", "alternates": {"canonical": "https://outsourcedbillingservices.com/services/automated-billing-workflow-setup"}, "openGraph": {"images": ["https://outsourcedbillingservices.com/service-photos/automated-billing-workflow-setup.webp"]}};
export default function Page(){const s=data.find(x=>x.slug==="automated-billing-workflow-setup")!; return <><Header/><Landing s={s}/><Footer/></>}
