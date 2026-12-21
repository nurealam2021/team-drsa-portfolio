export default function DRSACentralGISOverview() {
  return (
    <article className="mt-6 space-y-7 leading-8 text-zinc-300">

      <h3 className="text-2xl font-bold text-white sm:text-3xl">
        Keep control of Bangladesh’s critical geographic
        data in Bangladesh’s hands!
      </h3>

      <p className="font-semibold text-white">
        Why rely solely on foreign technology to manage
        the geographic data of our country’s vital
        telecom and network infrastructure?
      </p>

      <p>
        The geographic data of NTTN operators, ISPs,
        telecom companies, fiber optic networks, and other
        essential infrastructure are not just lines or
        points on a map—they are vital assets of the
        nation’s digital communication system.
      </p>

      <p>
        Uncontrolled outflow of this data, unauthorized
        access, or over-reliance on third parties can
        pose future risks to data security and national
        interests.
      </p>

      <p className="font-semibold text-white">
        That is why it is time to prioritize local
        GIS technology.
      </p>

      <div className="rounded-2xl border border-red-900/50
                      bg-red-950/20 p-6">
        <h3 className="text-3xl font-bold text-white">
          🚀 DRSA Central GIS
        </h3>

        <p className="mt-2 font-semibold text-red-400">
          Enterprise Network &amp; Infrastructure Management
        </p>

        <p className="mt-4">
          A homegrown GIS and infrastructure management
          platform developed by Team DRSA, designed
          specifically for the real-world needs of
          Bangladeshi organizations.
        </p>
      </div>

      <h3 className="text-2xl font-semibold text-white">
        Our Goals &amp; Capabilities
      </h3>

      <ul className="list-disc space-y-3 pl-6">
        <li>
          Centralized management of Fiber Optic Cables,
          POPs, Splice Closures, Handholes, and other
          infrastructure.
        </li>
        <li>Map-based network inventory and asset management.</li>
        <li>
          Management of Fiber Cores, Tubes, ODFs, Ports,
          and Network Connectivity.
        </li>
        <li>
          Network tracing, connectivity analysis,
          and improved infrastructure visibility.
        </li>
        <li>KML/KMZ-based geographic data management.</li>
        <li>
          Ability to host and manage data on an
          organization’s own servers and controlled
          infrastructure.
        </li>
      </ul>

      <h3 className="text-2xl font-semibold text-white">
        Who is it for?
      </h3>

      <div className="flex flex-wrap gap-3">
        {[
          "NTTN Operators",
          "Telecom Operators",
          "ISPs",
          "Fiber Network Providers",
          "Utilities",
          "Infrastructure Companies",
          "GIS-Based Organizations"
        ].map(item => (
          <span key={item}
            className="rounded-xl border border-white/10
                       bg-white/5 px-4 py-2 text-sm">
            {item}
          </span>
        ))}
      </div>

      <h3 className="text-2xl font-semibold text-white">
        Our Belief
      </h3>

      <p>
        Local technology is not just about software;
        it is about building local capacity, establishing
        control over critical data, and moving toward
        technological self-reliance.
      </p>

      <p>
        We are not against foreign technology. We simply
        want a safe, reliable, and local alternative for
        managing the data of Bangladesh’s critical
        infrastructure.
      </p>

      <blockquote className="border-l-4 border-red-600 pl-5
                             text-xl font-semibold text-white">
        The nation’s infrastructure, the nation’s data—
        let the control stay in our hands too.
      </blockquote>

      <div className="border-t border-white/10 pt-6">
        <p className="text-xl font-bold text-white">
          DRSA Central GIS
        </p>
        <p className="text-sm text-zinc-400">
          Developed by Team DRSA
        </p>
      </div>

    </article>
  );
}
