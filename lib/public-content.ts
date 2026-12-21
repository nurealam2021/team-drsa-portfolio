import { defaultSiteContent } from "@/lib/content";
import { portfolioContact } from "@/lib/portfolio-config";
export async function getSiteContent() {
  const c = defaultSiteContent;
  return {...c, company:{...c.company, email:"", phone:portfolioContact.phone, linkedin:portfolioContact.linkedin},
    projects:c.projects.filter(x=>x.status==="published"),
    caseStudies:c.caseStudies.filter(x=>x.status==="published"),
    insights:c.insights.filter(x=>x.status==="published"),
    careers:c.careers.filter(x=>x.status==="open")};
}
