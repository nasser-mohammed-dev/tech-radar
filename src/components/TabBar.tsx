
import type { Tab } from '../hook/types';

const TABS: { id: Tab; label: string } [] = [
    { id: 'top', label: 'Most Read' },
    { id: 'ai', label: 'AI' },
    { id: 'show', label: 'Show HN' },
]

interface Props {
    active: Tab;
    onChange: (tab: Tab) => void;
}

export function TabBar({ active, onChange }: Props) {
    return (
        <nav className="tabs">
            {TABS.map((tab) => (
                <button
                    key={tab.id}
                    type="button"
                    className={tab.id === active ? 'tab tab--active' : 'tab'}
                    onClick={() => onChange(tab.id)}
                >
                    {tab.label}
                </button>
            ))}
        </nav>
    );
}
