import Image from "next/image";
import Link from "next/link";
import { AboutSlideshow } from "@/components/AboutSlideshow";
import { PhotoSlideshow, type SlideItem } from "@/components/PhotoSlideshow";
import { ProductShowcase } from "@/components/ProductShowcase";

const PROBLEMS = [
  {
    tag: "Water waste",
    title: "Clean water spills out of the overflow",
    description:
      "Once full, a running pump spills clean water out of the overflow until switched off.",
  },
  {
    tag: "Power & motor",
    title: "You pay for wasted electricity and repairs",
    description:
      "Extra pump runtime adds to your power bill and puts unnecessary wear on the motor.",
  },
  {
    tag: "Daily hassle",
    title: "Someone always has to stay on watch",
    description:
      "Family members have to listen for overflow or keep checking the tank level.",
  },
] as const;

const HOW_IT_WORKS_STEPS = [
  {
    step: "Step 1",
    title: "Water pumps into the tank",
    description:
      "Water pumps into the overhead tank while the float rests near the bottom.",
  },
  {
    step: "Step 2",
    title: "The float rises with the water",
    description:
      "As the tank fills, the float lifts a mechanical arm through the tank wall.",
  },
  {
    step: "Step 3",
    title: "The motor turns off when full",
    description:
      "At the full mark, the arm trips the outside switch to stop the motor before overflow.",
  },
  {
    step: "Step 4",
    title: "The motor restarts when low",
    description:
      "When water drops to the low mark, the float resets the switch and restarts the motor.",
  },
] as const;

const TESTING_PLAN = [
  "Repeated full and low water cycles",
  "Mechanical durability",
  "Different tank designs",
  "Different water pressures",
  "Cut-off reliability and failure conditions",
  "Manual override",
  "Electrical safety of the switch",
  "Installation and maintenance",
] as const;

const USAGE_PLACES = [
  "Individual homes",
  "Apartments",
  "Housing societies",
  "Schools",
  "Hospitals",
  "Commercial buildings",
  "Small industries",
] as const;

const RECOGNITIONS = [
  {
    id: "iitp",
    name: "IIT Patna",
    category: "Incubation centre",
    src: "/images/logos/iit-patna.png",
    width: 447,
    height: 447,
    round: true,
  },
  {
    id: "fist-iitp",
    name: "FIST, IIT Patna",
    category: "Incubation centre",
    src: "/images/logos/fist-iit-patna.jpg",
    width: 498,
    height: 507,
    round: true,
  },
  {
    id: "cipet",
    name: "CIPET Hajipur",
    category: "Incubation centre",
    src: "/images/logos/cipet-hajipur.png",
    width: 66,
    height: 65,
    round: false,
  },
  {
    id: "bihar",
    name: "Bihar Startup",
    category: "Startup recognition",
    src: "/images/logos/bihar-startup.png",
    width: 400,
    height: 400,
    round: false,
  },
  {
    id: "dpiit",
    name: "DPIIT, Startup India",
    category: "Startup recognition",
    src: "/images/logos/dpiit-startup-india.png",
    width: 541,
    height: 369,
    round: false,
  },
  {
    id: "aicte",
    name: "AICTE approved",
    category: "Approval",
    src: "/images/logos/aicte.png",
    width: 316,
    height: 316,
    round: false,
  },
] as const;

const TEAM_MEMBERS = [
  {
    name: "Vivek Kumar",
    role: "Founder",
    src: "/images/team-founder.webp",
    alt: "Vivek Kumar, Founder",
    width: 480,
    height: 480,
  },
  {
    name: "Prince Kumar",
    role: "Co-founder",
    src: "/images/team-cofounder-1.webp",
    alt: "Prince Kumar, Co-founder",
    width: 480,
    height: 480,
  },
  {
    name: "Mohtashim Alam",
    role: "Co-founder",
    src: "/images/team-cofounder-2.webp",
    alt: "Mohtashim Alam, Co-founder",
    width: 480,
    height: 480,
  },
] as const;

const INTERNSHIP_SLIDES: readonly SlideItem[] = [
  {
    src: "/images/internship-youth-day.jpg",
    alt: "Students and mentors at National Youth Day internship session",
    caption: "Student seminar & youth training session",
    width: 1280,
    height: 960,
  },
  {
    src: "/images/internship-bit-patna.jpg",
    alt: "BMNP student cohort at BIT Patna",
    caption: "Training & skill cohort at BIT Patna",
    width: 1280,
    height: 960,
  },
  {
    src: "/images/internship-session-1.jpg",
    alt: "Students collaborating on laptops during BMNP internship",
    caption: "Collaborative workspace training",
    width: 1600,
    height: 1200,
  },
  {
    src: "/images/internship-session-2.jpg",
    alt: "Student interns working together at training desks",
    caption: "Hands-on internship sessions",
    width: 1600,
    height: 900,
  },
  {
    src: "/images/gallery-internship-1.webp",
    alt: "Students during internship certificate presentation at BMNP",
    caption: "Internship certificate presentation",
    width: 720,
    height: 540,
  },
  {
    src: "/images/gallery-internship-2.webp",
    alt: "Student receiving internship completion certificate at BMNP",
    caption: "Internship certificate presentation",
    width: 720,
    height: 960,
  },
  {
    src: "/images/gallery-internship-3.webp",
    alt: "Student interns with team during certificate presentation",
    caption: "Internship certificate presentation",
    width: 720,
    height: 540,
  },
  {
    src: "/images/gallery-internship-4.webp",
    alt: "Internship certificate award moment at BMNP",
    caption: "Internship certificate presentation",
    width: 720,
    height: 960,
  },
  {
    src: "/images/gallery-internship-5.webp",
    alt: "Student intern holding completion certificate at BMNP",
    caption: "Internship certificate presentation",
    width: 720,
    height: 960,
  },
  {
    src: "/images/gallery-internship-6.webp",
    alt: "Group photo during student internship program at BMNP",
    caption: "Internship completion & group photo",
    width: 720,
    height: 540,
  },
];

export function ProblemSection() {
  return (
    <section id="problem" className="section problem-section">
      <div className="w two">
        <div>
          <h2>Why forgetting the motor is a daily problem</h2>
          <p className="section-lead">
            With a manual switch, one missed alert means wasted water, higher
            bills, and constant checking.
          </p>
        </div>
        <dl className="detail-list problem-list">
          {PROBLEMS.map((item) => (
            <div key={item.title}>
              <dt>
                <span className="problem-tag">{item.tag}</span>
                {item.title}
              </dt>
              <dd>{item.description}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function HowItWorksSection() {
  return (
    <section id="how" className="section band">
      <div className="w two">
        <div>
          <h2>How it works</h2>
          <p className="band-lead">
            A mechanical float inside the tank turns your motor off when full
            and back on when low—with no electronics in the water.
          </p>
        </div>
        <ol className="steps-list">
          {HOW_IT_WORKS_STEPS.map((item) => (
            <li key={item.title}>
              <span className="step-label">{item.step}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function ProductSection() {
  return (
    <section id="product" className="section product-section">
      <div className="w">
        <ProductShowcase />

        <div className="product-specs">
          <div className="spec-block">
            <h3>Before launch, we are testing</h3>
            <ol className="spec-list">
              {TESTING_PLAN.map((item, idx) => (
                <li key={item}>
                  <span className="spec-num">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ol>
          </div>
          <div className="spec-block">
            <h3>Where it can be used</h3>
            <p className="spec-copy">
              Built for homes first, and adaptable to larger buildings:
            </p>
            <ul className="usage-list">
              {USAGE_PLACES.map((place) => (
                <li key={place}>{place}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export function AboutSection() {
  return (
    <section id="about" className="section about-band">
      <div className="w about-layout">
        <AboutSlideshow />
        <div>
          <div className="about-head">
            <span className="section-eyebrow">About BMNP</span>
            <h2>Smart water. Sustainable future.</h2>
          </div>
          <div className="about-cards">
            <div className="about-card">
              <h3>Our mission</h3>
              <p>
                Build simple mechanical solutions that stop household water
                waste effortlessly.
              </p>
            </div>
            <div className="about-card">
              <h3>Our vision</h3>
              <p>
                Become a trusted Indian name in accessible water-saving
                hardware for homes and institutions.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function RecognitionSection() {
  return (
    <section id="recognition" className="section recognition-section">
      <div className="w">
        <div className="recognition-head">
          <h2>Incubation and recognition</h2>
        </div>
        <div className="recognition-marquee">
          <div className="recognition-track">
            {[false, true].map((isDuplicate) => (
              <div
                key={isDuplicate ? "dup" : "primary"}
                className="recognition-group"
                aria-hidden={isDuplicate || undefined}
              >
                {RECOGNITIONS.map((entry) => (
                  <div key={entry.id} className="recognition-card">
                    <div className="recognition-mark">
                      <Image
                        src={entry.src}
                        alt={isDuplicate ? "" : entry.name}
                        width={entry.width}
                        height={entry.height}
                        className={entry.round ? "is-round" : undefined}
                      />
                    </div>
                    <h3>{entry.name}</h3>
                    <span className="recognition-cat">{entry.category}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function TeamSection() {
  return (
    <section id="team" className="section team-section">
      <div className="w">
        <div className="team-head">
          <span className="section-eyebrow">Leadership</span>
          <h2>Founders &amp; team</h2>
          <p className="section-lead">
            Non-electric water conservation hardware built at Bihar Multinational
            Product.
          </p>
        </div>
        <div className="team-grid">
          {TEAM_MEMBERS.map((member) => (
            <figure key={member.src} className="team-card">
              <div className="team-photo">
                <Image
                  src={member.src}
                  alt={member.alt}
                  width={member.width}
                  height={member.height}
                />
              </div>
              <figcaption className="team-info">
                <h3 className="team-name">{member.name}</h3>
                <span className="team-role">{member.role}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export function InternshipSection() {
  return (
    <section id="internship" className="section internship-section">
      <div className="w internship-layout">
        <div className="internship-copy">
          <div className="internship-head">
            <span className="section-eyebrow">Internships &amp; careers</span>
            <h2>Student training &amp; careers</h2>
            <p className="section-lead">
              Hands-on student internships in mechanical prototyping, testing,
              and hardware workflows—with completion certificates.
            </p>
          </div>

          <div className="career-cta">
            <div>
              <h3>Careers &amp; future internships</h3>
              <p className="meta-copy">
                Want to join BMNP or apply for an internship? Get in touch.
              </p>
            </div>
            <Link href="/contact" className="btn">
              Contact us
            </Link>
          </div>
        </div>

        <PhotoSlideshow
          slides={INTERNSHIP_SLIDES}
          ariaLabel="BMNP student internship photos"
        />
      </div>
    </section>
  );
}
