import { NavButton, Placeholder } from '@/components/kit';

export default function Category() {
  return (
    <Placeholder
      eyebrow="Category"
      title="The picks."
      blurb="A category's ~12 picks. Tap one for the detail, or open the setup guide."
    >
      <NavButton href="/toolkits/pick" label="A pick" />
      <NavButton href="/toolkits/guide" label="Setting Up Your First Session" />
    </Placeholder>
  );
}
