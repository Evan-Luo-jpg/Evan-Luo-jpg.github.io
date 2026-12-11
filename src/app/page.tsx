import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Box from "@/components/Box";
import CopyEmail from "@/components/CopyEmail";
import {
  awards,
  education,
  experience,
  news,
  profile,
  programs,
  projects,
  publications,
  skills,
  teaching,
  type Job,
} from "@/data/site";

/*
 * Page layout. To change any text, links, jobs, papers or projects,
 * edit src/data/site.ts. You shouldn't need to touch this file.
 */

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

function JobLine({ job }: { job: Job }) {
  return (
    <>
      <b>{job.org}</b> - {job.role}, {job.dates} <span className="muted">({job.location})</span>
      {job.details && (
        <ul className="sub">
          {job.details.map((d) => (
            <li key={d}>{d}</li>
          ))}
        </ul>
      )}
    </>
  );
}

export default function Home() {
  return (
    <div className="page">
      <Header />

      <div className="columns">
        {/* ───── left sidebar ───── */}
        <aside className="sidebar">
          <Box title="Latest News">
            <ol className="list-num">
              {news.map((n) => (
                <li key={n}>{n}</li>
              ))}
            </ol>
          </Box>

          <Box title="Links">
            <ul className="list">
              <li>
                <a href={profile.github} {...ext}>
                  GitHub
                </a>
              </li>
              <li>
                <a href={profile.linkedin} {...ext}>
                  LinkedIn
                </a>
              </li>
              <li>
                <a href="#contact">Email</a>
              </li>
            </ul>
          </Box>

          <Box title="Awards">
            <ul className="list">
              {awards.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
          </Box>

          <Box title="Teaching">
            <p className="muted">Teaching Assistant for:</p>
            <ul className="list">
              {teaching.map((t) => (
                <li key={t.course + t.term}>
                  {t.course} <span className="muted">({t.term})</span>
                </li>
              ))}
            </ul>
          </Box>
        </aside>

        {/* ───── main column ───── */}
        <main className="main">
          <Box id="about" title="About">
            <p>{profile.about}</p>
            <ul className="list">
              <li>
                <b>{education.school}</b> - {education.degree}, {education.grad}{" "}
                <span className="muted">(GPA {education.gpa})</span>
              </li>
              <li>
                <b>Coursework:</b> {education.coursework.join(", ")}
              </li>
              <li>
                <b>Activities:</b> {education.activities.join(", ")}
              </li>
            </ul>
          </Box>

          <Box id="research" title="Research">
            <ul className="list">
              {publications.map((p) => (
                <li key={p.title}>
                  <b>{p.short}:</b> {p.title} ({p.venue}){" "}
                  {p.links.map((l) => (
                    <span key={l.href}>
                      [
                      <a href={l.href} {...ext}>
                        {l.label}
                      </a>
                      ]{" "}
                    </span>
                  ))}
                  <div className="muted" style={{ fontSize: 13 }}>
                    {p.authors.map((a, i) => (
                      <span key={a}>
                        {a === profile.name ? <b>{a}</b> : a}
                        {i < p.authors.length - 1 ? ", " : ""}
                      </span>
                    ))}
                    {p.note && <div>{p.note}</div>}
                  </div>
                </li>
              ))}
            </ul>
          </Box>

          <Box id="experience" title="Experience">
            <ul className="list">
              {experience.map((j) => (
                <li key={j.org + j.role}>
                  <JobLine job={j} />
                </li>
              ))}
            </ul>
            <h3 className="label">PROGRAMS</h3>
            <ul className="list">
              {programs.map((j) => (
                <li key={j.org + j.role}>
                  <JobLine job={j} />
                </li>
              ))}
            </ul>
          </Box>

          <Box id="projects" title="Projects">
            <table className="ptable">
              <tbody>
                {projects.map((p) => (
                  <tr key={p.title}>
                    <td className="thumb">
                      {p.image ? (
                        <Image src={p.image} alt="" width={108} height={54} />
                      ) : (
                        <span className="blank" aria-hidden>
                          &gt;_
                        </span>
                      )}
                    </td>
                    <td className="name">
                      {p.repo ? (
                        <a href={p.repo} {...ext}>
                          {p.title}
                        </a>
                      ) : (
                        <b>{p.title}</b>
                      )}
                    </td>
                    <td>
                      {p.description}
                      <span className="tech">{p.tech.join(" · ")}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Box>

          <Box id="skills" title="Skills">
            <ul className="list">
              {skills.map((s) => (
                <li key={s.category}>
                  <b>{s.category}:</b> {s.items.join(", ")}
                </li>
              ))}
            </ul>
          </Box>

          <Box id="contact" title="Contact">
            <ul className="list">
              <li>
                <b>Email:</b> <CopyEmail />
              </li>
              <li>
                <b>GitHub:</b>{" "}
                <a href={profile.github} {...ext}>
                  {profile.github.replace("https://", "")}
                </a>
              </li>
              <li>
                <b>LinkedIn:</b>{" "}
                <a href={profile.linkedin} {...ext}>
                  {profile.linkedin.replace("https://www.", "").replace(/\/$/, "")}
                </a>
              </li>
              <li>
                <b>Location:</b> {profile.location}
              </li>
            </ul>
          </Box>
        </main>
      </div>

      <Footer />
    </div>
  );
}
