import {
  SITE_URL,
  caseStudies,
  earlierRoles,
  education,
  experience,
  person,
  skills,
} from "@/lib/profile";

/** "https://www.example.com/a/" becomes "example.com/a". */
function short(url: string) {
  return url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
}

/**
 * Keeps hyphenated words such as "cash-out" on one line. A PDF text extractor
 * joins a word that breaks at its hyphen into "cashout", which hides the keyword
 * from an applicant tracking system.
 */
function Text({ children }: { children: string }) {
  return children.split(/(\S+-\S+)/).map((part, i) =>
    i % 2 ? (
      <span key={i} style={{ whiteSpace: "nowrap" }}>
        {part}
      </span>
    ) : (
      part
    ),
  );
}

/**
 * The CV sheet. "cv" is the full two-page record, "resume" the one-page cut.
 * Plain semantic HTML in one column, so applicant tracking systems read it in order.
 *
 * The phone number is not in the source. It appears only when CV_PHONE is set
 * in the environment, which `npm run cv:pdf` does for the exported PDF.
 */
export function CvDocument({ variant }: { variant: "cv" | "resume" }) {
  const full = variant === "cv";
  const phone = process.env.CV_PHONE;
  const jobs = full ? experience : experience.filter((job) => job.resume);

  return (
    <article className={full ? "cv-sheet" : "cv-sheet cv-compact"}>
      <header>
        <h1>{person.name}</h1>
        <p className="cv-title">{person.title}</p>
        <p className="cv-contact">
          <span>{person.location} · Remote</span>
          <a href={`mailto:${person.email}`}>{person.email}</a>
          {phone ? <span>{phone}</span> : null}
          <a href={SITE_URL}>{short(SITE_URL)}</a>
          <a href={person.linkedin}>{short(person.linkedin)}</a>
          <a href={person.github}>{short(person.github)}</a>
        </p>
      </header>

      <section>
        <h2>Summary</h2>
        <p>
          <Text>{person.summary}</Text>
        </p>
      </section>

      <section>
        <h2>Skills</h2>
        <dl className="cv-skills">
          {skills.map((group) => (
            <div key={group.title} style={{ display: "contents" }}>
              <dt>{group.title}</dt>
              <dd>{(full ? group.items : group.items.slice(0, 9)).join(", ")}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section>
        <h2>Experience</h2>
        {jobs.map((job) => {
          const bullets = full ? job.bullets : job.bullets.slice(0, job.resumeBullets ?? 2);
          return (
            <div key={`${job.company}-${job.start}`} className="cv-job">
              <div className="cv-job-head">
                <h3>
                  {job.title} <span>· {job.company}</span>
                </h3>
                <p className="cv-dates">
                  {job.start} to {job.end}
                </p>
              </div>
              {full ? <p className="cv-meta">{[job.type, job.location].filter(Boolean).join(" · ")}</p> : null}
              <ul>
                {bullets.map((bullet) => (
                  <li key={bullet}>
                    <Text>{bullet}</Text>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </section>

      {full ? (
        <section>
          <h2>Case studies</h2>
          <ul>
            {caseStudies.map((item) => (
              <li key={item.slug}>
                <strong>{item.title}:</strong>{" "}
                <a href={`${SITE_URL}/work/${item.slug}`}>{short(`${SITE_URL}/work/${item.slug}`)}</a>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {full ? (
        <section>
          <h2>Earlier roles</h2>
          <p>
            {earlierRoles.map((role) => `${role.title}, ${role.company} (${role.period})`).join(" · ")}
          </p>
        </section>
      ) : null}

      <section>
        <h2>Education</h2>
        <div className="cv-job-head">
          <h3>
            {education.degree} <span>· {education.school}</span>
          </h3>
          <p className="cv-dates">{education.period}</p>
        </div>
        {full ? <p className="cv-meta">{education.note}</p> : null}
      </section>
    </article>
  );
}
