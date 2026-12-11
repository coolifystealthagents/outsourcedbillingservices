import { Header, Footer } from '../../components';
import {Landing} from '../ServiceCollection';
import data from '../service-catalog.json';
export const metadata = {"title": "Claims Administration Outsourcing", "description": "The work includes efficient processing of insurance and service claims, accurate documentation and record keeping.", "alternates": {"canonical": "https://outsourcedbillingservices.com/services/claims-administration-outsourcing"}, "openGraph": {"images": ["https://outsourcedbillingservices.com/service-photos/claims-administration-outsourcing.webp"]}};
export default function Page(){const s=data.find(x=>x.slug==="claims-administration-outsourcing")!; return <><Header/><Landing s={s}/><Footer/></>}
