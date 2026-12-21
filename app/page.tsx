import EnterpriseWebsite from "@/components/EnterpriseWebsite";
import { getSiteContent } from "@/lib/public-content";
export default async function Home() {
  return <EnterpriseWebsite content={await getSiteContent()} />;
}
