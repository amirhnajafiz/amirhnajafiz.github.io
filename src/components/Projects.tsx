import { projects } from "../content";
import { StackIcon } from "../lib/icons";
import { LinkList } from "./LinkList";
import { Section, SectionHeading } from "./Section";

export function Projects() {
  return (
    <Section id="projects">
      <SectionHeading icon={<StackIcon />} path="~/projects">Projects ({projects.length})</SectionHeading>
      <LinkList items={projects} />
    </Section>
  );
}
