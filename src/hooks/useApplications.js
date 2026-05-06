import { useState, useCallback } from 'react';
import { uid } from '../utils/utils';

const STORAGE_KEY = 'jobtrack_apps';

const SAMPLE_DATA = [
  {
    id: uid(),
    title: 'Senior Frontend Engineer',
    company: 'Tech Startup',
    location: 'San Francisco, CA',
    date: '2026-04-28',
    status: 'interview',
    salary: '$120k - $150k',
    url: 'https://example.com',
    notes: 'Scheduled for 2nd round interview',
  },
  {
    id: uid(),
    title: 'Full Stack Developer',
    company: 'Acme Corp',
    location: 'Remote',
    date: '2026-04-25',
    status: 'applied',
    salary: '$100k - $130k',
    url: 'https://example.com',
    notes: 'Applied through LinkedIn',
  },
  {
    id: uid(),
    title: 'React Developer',
    company: 'Design Co',
    location: 'New York, NY',
    date: '2026-04-20',
    status: 'offer',
    salary: '$110k - $140k',
    url: 'https://example.com',
    notes: 'Offer received, negotiating salary',
  },
];

function load() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
    // Initialize with sample data on first load
    const initialData = SAMPLE_DATA.map(app => ({ ...app, id: uid() }));
    localStorage.setItem(STORAGE_KEY, JSON.stringify(initialData));
    return initialData;
  } catch {
    return [];
  }
}

function save(apps) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(apps));
  } catch {}
}

/**
 * Manages the applications array with persistence.
 * Returns { apps, addApp, updateApp, deleteApp }
 */
export function useApplications() {
  const [apps, setApps] = useState(load);

  const setAndPersist = useCallback((next) => {
    setApps(next);
    save(next);
  }, []);

  const addApp = useCallback((data) => {
    setAndPersist((prev) => [
      ...prev,
      { id: uid(), createdAt: new Date().toISOString(), ...data },
    ]);
  }, [setAndPersist]);

  const updateApp = useCallback((id, data) => {
    setAndPersist((prev) =>
      prev.map((a) => (a.id === id ? { ...a, ...data } : a))
    );
  }, [setAndPersist]);

  const deleteApp = useCallback((id) => {
    setAndPersist((prev) => prev.filter((a) => a.id !== id));
  }, [setAndPersist]);

  return { apps, addApp, updateApp, deleteApp };
}
