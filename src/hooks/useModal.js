import { useState, useCallback } from 'react';

/**
 * Controls the Add/Edit modal state.
 * Returns { isOpen, editingApp, openAdd, openEdit, close }
 */
export function useModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [editingApp, setEditingApp] = useState(null); // null = add mode

  const openAdd = useCallback(() => {
    setEditingApp(null);
    setIsOpen(true);
  }, []);

  const openEdit = useCallback((app) => {
    setEditingApp(app);
    setIsOpen(true);
  }, []);

  const close = useCallback(() => {
    setIsOpen(false);
    setEditingApp(null);
  }, []);

  return { isOpen, editingApp, openAdd, openEdit, close };
}
