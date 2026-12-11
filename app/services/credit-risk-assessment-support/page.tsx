import { Header, Footer } from '../../components';
import {Landing} from '../ServiceCollection';
import data from '../service-catalog.json';
export const metadata = {"title": "Credit Risk Assessment Support", "description": "The work includes detailed credit risk reports for billing accounts, risk scoring and analysis based on payment history.", "alternates": {"canonical": "https://outsourcedbillingservices.com/services/credit-risk-assessment-support"}, "openGraph": {"images": ["https://outsourcedbillingservices.com/service-photos/credit-risk-assessment-support.webp"]}};
export default function Page(){const s=data.find(x=>x.slug==="credit-risk-assessment-support")!; return <><Header/><Landing s={s}/><Footer/></>}
