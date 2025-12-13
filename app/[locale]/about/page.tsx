export default function About({
  params: { locale },
}: {
  params: { locale: string };
}) {
  return (
    <div>
      <h1>About page ({locale})</h1>
    </div>
  );
}
