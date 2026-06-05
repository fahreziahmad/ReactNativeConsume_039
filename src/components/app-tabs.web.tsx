// Versi web dari AppTabs
type Tab = {
  name: string;
  route: string;
};

type AppTabsProps = {
  tabs: Tab[];
  activeRoute?: string;
};

export function AppTabs({ tabs, activeRoute }: AppTabsProps) {
  return (
    <nav style={{ display: 'flex', borderTop: '1px solid #E5E7EB', padding: '8px 0' }}>
      {tabs.map((tab) => (
        <a
          key={tab.route}
          href={tab.route}
          style={{
            flex: 1,
            textAlign: 'center',
            padding: '8px',
            color: activeRoute === tab.route ? '#4F46E5' : '#6B7280',
            textDecoration: 'none',
            fontWeight: activeRoute === tab.route ? '600' : '400',
            borderTop: activeRoute === tab.route ? '2px solid #4F46E5' : '2px solid transparent',
          }}
        >
          {tab.name}
        </a>
      ))}
    </nav>
  );
}
