import { Column, Heading, Meta, Schema } from "@once-ui-system/core";
import { baseURL, about, person, experience } from "@/resources";
import { Projects } from "@/components/experience/Projects";

export async function generateMetadata() {
  const metadata = Meta.generate({
    title: experience.title,
    description: experience.description,
    baseURL: baseURL,
    image: `/api/og/generate?title=${encodeURIComponent(experience.title)}`,
    path: experience.path,
  });
  // Meta.generate writes a canonical only alongside language alternates.
  return { ...metadata, alternates: { canonical: metadata.openGraph.url } };
}

export default function Experience() {
  return (
    <Column maxWidth="m" paddingTop="24">
      <Schema
        as="webPage"
        baseURL={baseURL}
        path={experience.path}
        title={experience.title}
        description={experience.description}
        image={`/api/og/generate?title=${encodeURIComponent(experience.title)}`}
        author={{
          name: person.name,
          url: `${baseURL}${about.path}`,
          image: `${baseURL}${person.avatar}`,
        }}
      />
      <Heading marginBottom="l" variant="heading-strong-xl" align="center">
        {experience.title}
      </Heading>
      <Projects />
    </Column>
  );
}
