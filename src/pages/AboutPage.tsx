import { PageHeading } from '../SiteShell';
import { IMG } from '../site-data';

export function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
      <PageHeading kicker="About" title="Transform Services LLC" />
      <section className="space-y-5 text-slate-700 leading-relaxed">
        <h2 className="text-xl font-semibold text-teal-700">Mission</h2>
        <p>
          Transform Services LLC provides consulting and technical services in these business areas:
        </p>
        <ul style="list-style-type:circle; margin-top=0" >
          <li>Technical and migration asssessments for C-Store POS, Fuel and Store systems.</li>
          <li>C-Store Loyalty and Mobile strategies and integration projects.</li>
          <li>Applying Agentic AI to business and technical problems.</li>
        </ul>
      </section>
      <section className="mt-10 grid sm:grid-cols-4 gap-8">
        <img
          src={IMG.portrait}
          alt="Portrait of Robert Usner"
          className="w-full h-72 object-cover object-[center_18%] rounded-2xl shadow sm:col-span-1"
        />
        <div className="sm:col-span-3 space-y-4 text-slate-700 leading-relaxed">
          <h2 className="text-xl font-semibold text-teal-700">
            Robert Usner <span className="block text-sm font-normal text-slate-500">Transform Services LLC</span>
          </h2>
          <p>
            Robert Usner has made a unique career of merging technical and business innovation to
            help customers meet their toughest challenges. He recently restarted Transform Services
            after more than six years at NCR and NCR Voyix during which he was Senior Product Manager
            for StorePoint and Retalix Fuel and related payments, loyalty and mobile integrations.  
            Business relationships included SMB and Enterprise retailers as well as major oils and 
            related suppliers.
          </p>
          <p>
            In its original for, Transform Services LLC was founded in January 2014 to be a management 
            consulting and professional services firm specializing in Agile Business, Agile Coaching, 
            Cloud IT and Retail Banking transformation. Usner worked directly with clients on their 
            desired defined outcomes through assessments, analysis, advice and fulfillment.
          </p>
          <p>
            Previous to founding Transform Services LLC, Usner was Senior Director, Product Owner,
            Financial Cloud Strategy at Diebold, Inc., developing agile market vision, strategy and
            partnerships for cloud delivered financial services — and acting as Agile Coach and
            Product Owner for the first ATM as a Service offering. Previously he held market
            strategy and technology development Director roles within Diebold, and was Director of
            Product Management and Marketing with Nexus Software in Raleigh, NC — an Agile company
            using eXtreme Programming (XP) at its core.
          </p>
          <p>
            A native of Cuyahoga Falls, Ohio, Usner holds an MBA in entrepreneurship and marketing
            from the Weatherhead School of Business at Case Western Reserve University, and a
            bachelor’s degree in computer science from Kent State University. Usner resides in
            Atlanta, Georgia.
          </p>
          <a
            href="https://www.linkedin.com/in/robert-usner-561622/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-4 py-2 rounded-lg bg-[#0a66c2] text-white text-sm font-medium hover:opacity-90 transition-opacity"
          >
            Connect on LinkedIn
          </a>
        </div>
      </section>
    </div>
  );
}
