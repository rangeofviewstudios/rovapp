import { NavButton, Placeholder } from '@/components/kit';

export default function VantageSession() {
  return (
    <Placeholder
      safe
      eyebrow="In session"
      title="World visuals · ambient audio · timer."
      blurb="Store 'ends at 11:47pm' and compute remaining on wake — never a ticking background timer."
    >
      <NavButton href="/vantage/complete" label="End session" />
    </Placeholder>
  );
}
