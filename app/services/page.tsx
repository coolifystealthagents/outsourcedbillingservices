import ServiceOverview from "./ServiceOverview";
import { Header, Footer } from "../components";
import { site } from "../data";

export const metadata = {
  title: 'Billing Support Services',
  description: `Compare Philippines-based ${site.primary} services by task scope, source inputs, approval limits, exception handling, and owner review.`,
  alternates: { canonical: '/services' },
};

export default function ServicesPage() {
  return <><Header/><main className="billing-directory" data-typography-page="services"><ServiceOverview/></main><Footer/></>;
}
