export const metadata = {
  title: 'Sanity Studio',
  description: 'Content management for Glorry Portfolio',
};

export default function StudioLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div style={{ margin: 0, height: '100%' }}>{children}</div>;
}
