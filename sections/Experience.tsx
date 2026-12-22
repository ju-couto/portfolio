import { useTranslations } from "next-intl";

type Job = {
  role: string;
  company: string;
  start: string;
  end: string;
  from: string;
  to?: string;
  current?: boolean;
  items: string[];
};

const Experience = () => {
  const t = useTranslations("Experience");
  const jobs = t.raw("jobs") as Job[];

  return (
    <section id="experience" className="ds sec" aria-labelledby="h-exp">
      <div className="wrap">
        <h2 id="h-exp">{t("title")}</h2>
        {jobs.map((job, i) => (
          <article key={job.company} className="job" aria-labelledby={`job-${i}`}>
            <p className="when">
              <strong>{job.company}</strong>
              <time dateTime={job.from}>{job.start}</time> –{" "}
              {/* A current role has no end date to mark up. */}
              {job.current ? job.end : <time dateTime={job.to}>{job.end}</time>}
            </p>
            <div>
              <h3 id={`job-${i}`}>
                {job.role}
                <span className="sr-only">, {job.company}</span>
              </h3>
              <ul className="bul">
                {job.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Experience;
