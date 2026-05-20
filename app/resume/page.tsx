import type { Metadata } from "next";
import PrintButton from "@/components/PrintButton";

export const metadata: Metadata = {
  title: "Resume — Hyunjun Park",
};

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-4">
      <h2 className="text-[11px] font-black uppercase tracking-widest text-black border-b border-black pb-0.5 mb-2">
        {title}
      </h2>
      {children}
    </div>
  );
}

function Entry({
  title,
  subtitle,
  location,
  period,
  bullets,
}: {
  title: string;
  subtitle?: string;
  location?: string;
  period?: string;
  bullets?: string[];
}) {
  return (
    <div className="mb-2.5">
      <div className="flex justify-between items-baseline">
        <span className="font-bold text-[12px]">{title}</span>
        {location && <span className="text-[11px] text-gray-600">{location}</span>}
      </div>
      {subtitle && (
        <div className="flex justify-between items-baseline">
          <span className="text-[11px] italic">{subtitle}</span>
          {period && <span className="text-[11px] text-gray-600">{period}</span>}
        </div>
      )}
      {bullets && (
        <ul className="mt-1 space-y-0.5">
          {bullets.map((b, i) => (
            <li key={i} className="text-[11px] leading-snug flex gap-2">
              <span className="shrink-0 mt-0.5">-</span>
              <span>{b}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function ResumePage() {
  return (
    <div className="min-h-screen bg-[#0c0c14] py-12 px-4 print:bg-white print:p-0 print:m-0">
      <PrintButton />

      <div className="max-w-[780px] mx-auto bg-white text-black shadow-2xl print:shadow-none print:max-w-full">
        <div className="px-12 py-10 print:px-8 print:py-6">

          {/* Header */}
          <div className="text-center mb-4">
            <h1 className="text-[22px] font-black tracking-[0.15em] uppercase">
              Hyunjun Park
            </h1>
            <p className="text-[11px] text-gray-600 mt-1">
              (646) 619-7507 &nbsp;|&nbsp; parkhyunjun1128@gmail.com &nbsp;|&nbsp;
              linkedin.com/in/hyunjun-park-94b9b4266 &nbsp;|&nbsp; github.com/bidoolgipark
            </p>
          </div>

          {/* Education */}
          <Section title="Education">
            <Entry
              title="New York University, College of Arts and Sciences"
              location="Expected May 2027"
              subtitle=""
            />
            <div className="-mt-2 text-[11px] space-y-0.5">
              <p>
                <span className="font-bold">Major:</span> Data Science &nbsp;
                <span className="font-bold">Minor:</span> Mathematics, Web Programming and Applications
              </p>
              <p>
                <span className="font-bold">Coursework:</span> Data Structure, Linear Algebra,
                Principles of Data Science (I, II), Microeconomics, Macroeconomics
              </p>
              <p>
                <span className="font-bold">Honors:</span> CAS Presidential Honors Scholars
              </p>
            </div>
          </Section>

          {/* Skills */}
          <Section title="Skills">
            <div className="text-[11px] space-y-0.5">
              <p>
                <span className="font-bold">Languages:</span> Python, Java
              </p>
              <p>
                <span className="font-bold">Frameworks + Libraries:</span> HTML, Pandas, PyTorch
              </p>
              <p>
                <span className="font-bold">Certifications:</span> MK Test of Economic &amp; Strategic
                Business Thinking, Test of English Proficiency - Seoul National University
              </p>
            </div>
          </Section>

          {/* Experience */}
          <Section title="Experience">
            <Entry
              title="Korea Metaverse Journal"
              subtitle="Data Science Analyst"
              location="Seoul, South Korea"
              period="May 2025 - Jul 2025"
              bullets={[
                "Assisted editorial journalists with content support and field reporting of 100+ companies at COEX Exhibition Hall for news reports on AI and technology",
                "Researched multiple methods to spread awareness of Global Metaverse AI Film Festival as a marketing and promotion staff member",
                "Collected and organized information from 100+ COEX exhibitors to build a structured internal database in Microsoft Excel",
              ]}
            />
            <Entry
              title="Republic of Korea Air Force, 11th Fighter Wing, Munitions Activities Gained by Negotiations between USAF/ROKAF MOU"
              subtitle="Ammunition Specialist Worksite Translator, Staff Sergeant"
              location="Daegu, South Korea"
              period="Oct 2023 - May 2025"
              bullets={[
                "Supervised the data management of missiles and munitions in coordination with US counterpart, operating in a controlled environment with strict security, inspection, and documentation procedures",
                "Worked as a translator between the USAF and ROKAF in daily works on inspecting and organizing missiles and munitions, following security",
                "Participated in joint exercises with the United States Air Force (Ulchi Freedom Shield)",
              ]}
            />
          </Section>

          {/* Projects */}
          <Section title="Projects">
            <Entry
              title="Pulse AI Foundry Hackathon 2nd Place"
              period="April 2026"
              bullets={[
                "Developed a full-stack NYU student benefits discovery app using React and FastAPI, featuring an interactive Mapbox campus map that displays discounted museums, restaurants, cafes, and cultural venues available exclusively to NYU students",
                "Integrated the MTA GTFS real-time API and NYU's PassioGo shuttle API to provide live subway and shuttle arrival times, and built a multi-modal route comparison engine that calculates and ranks walking, subway, and shuttle combinations",
                "Built an address autocomplete and geocoding system using the Mapbox API, allowing students to input any origin and destination and instantly receive the fastest transit recommendation",
              ]}
            />
            <Entry
              title="Study Group Matching Platform"
              period="Dec 2025 - Present"
              bullets={[
                "Designed scalable relational database schemas in Supabase (PostgreSQL), building structured tables, constraints, and foreign key relationships to efficiently support user profiles and study-group matching workflows",
                "Developed rule-based matching logic using weighted factors such as GPA, work willingness, time availability, and location, creating a strong data-driven foundation for future machine learning–based optimization",
                "Implemented Row Level Security (RLS) policies and access controls to protect sensitive user data, strengthening platform security while aligning with cybersecurity best practices",
              ]}
            />
            <Entry
              title="Netflix Movie Ratings Analysis Project"
              period="Nov 2025 - Dec 2025"
              bullets={[
                "Built a regularized regression model to predict 5000+ movie ratings using user and movie bias features, strengthening analytical skills through RMSE evaluation and structured train/test splitting within a machine learning workflow",
                "Explored rating behavior through statistical analysis, examining variance, bias distributions, residual patterns, and correlation between predicted and actual values to better understand model performance",
                "Created data visualization outputs using matplotlib, including distribution plots and actual vs predicted graphs, to interpret trends and support clearer insights throughout the machine learning process",
              ]}
            />
            <Entry
              title="2025 Global AI Film Festival"
              period="May 2025 - Jul 2025"
              bullets={[
                "Managed database of 300+ films and the list of participants for the Global AI Film Festival",
                "Worked in managing internal Microsoft Excel database of Korea Metaverse Journal",
                "Analyzed AI used in short films to aid in judging winners for the Global AI Film Festival",
              ]}
            />
          </Section>

          {/* Extracurriculars */}
          <Section title="Extracurriculars">
            <Entry
              title="Likelion NYU"
              subtitle="Data Study Team Executive Member"
              location="Manhattan, New York"
              period="January 2026 - Present"
              bullets={[
                "Engaged in a student-led initiative promoting coding and AI literacy within NYU's Korean student community",
                "Collaborated in a team environment to analyze datasets and develop data visualization skills using Power BI",
                "Prepared for Power BI certification by applying data modeling, transformation, and reporting techniques",
              ]}
            />
            <Entry
              title="Korean International Student Organization"
              subtitle="K-Culture Affairs Department Executive Member"
              location="Manhattan, New York"
              period="January 2023 - Present"
              bullets={[
                "Coordinated with NYU Department of East Asian Studies in teaching Korean language",
                "Researched various methods of spreading Korean culture through interactive events",
                "Wrote Monthly Newsletter introducing Korea culture for NYU students interested in Korea",
              ]}
            />
          </Section>

          {/* Additional */}
          <Section title="Additional Information">
            <div className="text-[11px] space-y-0.5">
              <p>
                <span className="font-bold">Language:</span> English (Native), Korean (Native),
                Spanish (Proficient)
              </p>
              <p>
                <span className="font-bold">Computer:</span> Microsoft Office (Excel, PowerPoint,
                Word), Python, Java
              </p>
            </div>
          </Section>

        </div>
      </div>
    </div>
  );
}
