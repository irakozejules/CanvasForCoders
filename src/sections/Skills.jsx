import SectionTitle from '../components/SectionTitle'
import Reveal from '../components/Reveal'
import { skills } from '../data/skills'

export default function Skills() {
  return (
    <section id="skills" data-nav="experience" className="section skills" aria-labelledby="skills-title">
      <SectionTitle index="05" label="Skills" title="Tools &" italic="languages" id="skills-title" />
      <div className="skills__grid">
        {skills.map((g, i) => (
          <Reveal key={g.group} className="skills__group" delay={i * 0.07}>
            <h3>
              <span className="mute">{String(i + 1).padStart(2, '0')}</span> {g.group}
            </h3>
            <ul>
              {g.items.map((s) => {
                // "Name — detail" renders the detail as a small label under the name.
                const [name, detail] = s.split(' — ')
                return (
                  <li key={s}>
                    {name}
                    {detail && <span className="skills__detail">{detail}</span>}
                  </li>
                )
              })}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
