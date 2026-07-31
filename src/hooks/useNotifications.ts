import { useCallback, useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import type { Database } from '@/lib/supabase';
import { useAuth } from '@/context/AuthContext';

type Notification = Database['public']['Tables']['notifications']['Row'];

// Seeded demo notifications shown until real ones exist, so the dashboard
// bell isn't empty on a brand-new account.
const seedNotifications: Notification[] = [
  {
    id: 'seed-1',
    user_id: '',
    title: 'Welcome to CareerPilot AI',
    message: 'Complete your career assessment to unlock your personalized roadmap.',
    type: 'info',
    read: false,
    created_at: new Date().toISOString(),
  },
  {
    id: 'seed-2',
    user_id: '',
    title: 'New course recommended',
    message: 'Based on your goal, we added "Machine Learning Specialization" to your roadmap.',
    type: 'info',
    read: false,
    created_at: new Date(Date.now() - 3600_000).toISOString(),
  },
  {
    id: 'seed-3',
    user_id: '',
    title: 'Coding streak milestone',
    message: 'You hit a 12-day coding streak. Keep the momentum going!',
    type: 'success',
    read: false,
    created_at: new Date(Date.now() - 7200_000).toISOString(),
  },
];

export function useNotifications() {
  const { user } = useAuth();
  const [notifications, setNotifications] = useState<Notification[]>(seedNotifications);
  const [unread, setUnread] = useState(3);

  const load = useCallback(async () => {
    if (!user) return;
    const { data } = await supabase
      .from('notifications')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })
      .limit(20);

    if (data && data.length > 0) {
      setNotifications(data);
      setUnread(data.filter((n) => !n.read).length);
    }
  }, [user]);

  useEffect(() => {
    load();
  }, [load]);

  const markAllRead = useCallback(async () => {
    setUnread(0);
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    if (!user) return;
    await supabase.from('notifications').update({ read: true }).eq('user_id', user.id).eq('read', false);
  }, [user]);

  return { notifications, unread, markAllRead, reload: load };
}
