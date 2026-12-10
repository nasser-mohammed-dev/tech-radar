import { useEffect, useState } from 'react';

import { fetchStories } from './api';
import type { Story, Tab } from './types';

interface State {
    key: string;
    stories: Story[];
    loading: boolean;
    error: string | null;
}

export function useStories(tab: Tab) {
    const [attempt, setAttempt] = useState(0);
    const key = `${tab}:${attempt}`;
    const [state, setState] = useState<State>({ key, stories: [], loading: true, error: null });

    useEffect(() => {
        const controller = new AbortController();

        fetchStories(tab, controller.signal)
        .then((stories) => setState({ key, stories, loading: false, error: null }))
        .catch((err: unknown) => {
            if (controller.signal.aborted) return;
            const message = err instanceof Error ? err.message : 'Something went wrong';
            setState({ key, stories: [], loading: false, error: message });
        });

        return () => controller.abort();
    }, [tab, key]);

    const stale = state.key !== key;

    return {
        stories: stale ? [] : state.stories,
        loading: stale || state.loading,
        error: stale ? null : state.error,
        retry: () => setAttempt((n) => n + 1),
    };
}
