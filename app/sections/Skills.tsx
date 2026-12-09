import { useRef, useState, type KeyboardEvent } from "react";
import { useAnimatedList } from "~/components/motion/useAnimatedList";
import { ScrollReveal, ScrollRevealItem } from "~/components/motion/ScrollReveal";
import { education, skillCategories, skillsByCategory } from "~/data/portfolio";
import {
  Icon,
  Reveal,
  SectionHeading,
  TechIcon,
} from "~/components/PortfolioUI";

export function Skills() {
  const [active, setActive] =
    useState<(typeof skillCategories)[number]>("Frontend");
  const grid = useAnimatedList<HTMLDivElement>();
  const tabs = useRef<HTMLDivElement>(null);
  const navigate = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let next = index;
    if (event.key === "ArrowRight") next = (index + 1) % skillCategories.length;
    else if (event.key === "ArrowLeft")
      next = (index + skillCategories.length - 1) % skillCategories.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = skillCategories.length - 1;
    else return;
    event.preventDefault();
    setActive(skillCategories[next]);
    tabs.current?.querySelectorAll("button")[next]?.focus();
  };
  return (
    <div className="education-skills section-space">
      <section id="formacion" className="education">
        <Reveal>
          <SectionHeading icon="graduation" title="Formación académica" />
          <ScrollReveal className="education-list" stagger>
            {education.map((item, index) => (
              <ScrollRevealItem
                className="education-card glass-panel hover-panel"
                key={item.title}
              >
                <span
                  className={`education-mark ${index === 0 ? "university" : ""}`}
                >
                  <Icon name={index === 2 ? "award" : "graduation"} />
                </span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.institution}</p>
                  <p>{item.dates}</p>
                </div>
              </ScrollRevealItem>
            ))}
          </ScrollReveal>
        </Reveal>
      </section>
      <section id="habilidades" className="skills">
        <Reveal delay={0.1}>
          <SectionHeading icon="layers" title="Habilidades" />
          <div
            className="skill-tabs"
            ref={tabs}
            role="tablist"
            aria-label="Categorías de habilidades"
          >
            {skillCategories.map((category, index) => (
              <button
                type="button"
                role="tab"
                key={category}
                id={`tab-${category}`}
                aria-controls="skills-panel"
                aria-selected={active === category}
                tabIndex={active === category ? 0 : -1}
                className={active === category ? "active" : ""}
                onClick={() => setActive(category)}
                onKeyDown={(event) => navigate(event, index)}
              >
                {category}
              </button>
            ))}
          </div>
          <div
            id="skills-panel"
            role="tabpanel"
            aria-labelledby={`tab-${active}`}
            tabIndex={0}
          >
            <div className="skills-grid" ref={grid}>
              {skillsByCategory[active].map((name) => (
                <div className="skill-card glass-panel" key={name}>
                  <TechIcon name={name} />
                  <span>{name}</span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
