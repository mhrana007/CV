import SiteHeader, { SiteFooter } from '@/components/SiteHeader';
import { About, Contact, Education, Experience, Hero, Highlights, Projects, Skills } from '@/components/PortfolioSections';

export default function Index() {
  return <><a className="skip-link" href="#main-content">Skip to content</a><SiteHeader /><main id="main-content"><Hero /><Highlights /><About /><Skills /><Experience /><Projects /><Education /><Contact /></main><div className="wrap"><SiteFooter /></div></>;
}
