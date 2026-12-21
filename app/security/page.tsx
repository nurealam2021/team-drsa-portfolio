import LegalPage from "@/components/LegalPage";
export const metadata={title:"Security"};
export default function Page(){return <LegalPage eyebrow="Trust" title="Website Security" intro="This public portfolio uses static pages, without a public administration or inquiry API." sections={[{title:"Responsible reporting",body:"Report security issues privately via a published Team DRSA contact channel."},{title:"External services",body:"Contact links lead to external services. Do not send passwords or confidential project data through public contact channels."}]} />}
