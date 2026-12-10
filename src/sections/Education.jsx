import SectionTitle from '../components/SectionTitle'
import Reveal from '../components/Reveal'
import JourneyBlock from '../components/JourneyBlock'
import { education } from '../data/education'

export default function Education({ reduced, mobile }) {
  return (
    <section id="education" data-nav="experience" className="section education" aria-labelledby="education-title">
      <SectionTitle index="04" label="Education" title="Engineering," italic="then technology & business" id="education-title" />
      <JourneyBlock reduced={reduced} mobile={mobile} />
      <div className="education__list">
        {education.map((e, i) => (
          <Reveal as="article" key={e.school} id={`school-${e.id}`} className="school" delay={i * 0.08}>
            <div className="school__head">
              <p className="school__date">
                {e.date}
                {e.location && <span className="mute"> · {e.location}</span>}
              </p>
              <h3 className="school__name">{e.school}</h3>
              <p className="school__degree">
                {e.degree}
                <br />
                <em>{e.program}</em>
              </p>
              {e.schools && <p className="mute school__schools">{e.schools}</p>}
            </div>

            {(e.coursework.length > 0 || e.honors.length > 0) && (
              <div className="school__detail">
                {e.coursework.map((c) => (
                  <div key={c.group} className="school__block">
                    <h4>{c.group} coursework</h4>
                    <ul>
                      {c.items.map((x) => (
                        <li key={x}>{x}</li>
                      ))}
                    </ul>
                  </div>
                ))}
                {e.honors.length > 0 && (
                  <div className="school__block school__block--honors">
                    <h4>Honors</h4>
                    <ul>
                      {e.honors.map((x) => (
                        <li key={x}>
                          <span className="accent-mark" aria-hidden="true">
                            ✳
                          </span>{' '}
                          {x}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}
          </Reveal>
        ))}
      </div>
    </section>
  )
}
