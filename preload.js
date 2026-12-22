const { contextBridge } = require('electron');
const fs = require('fs');
const path = require('path');

let client = null;
let initError = null;
let cfgCache = null;

try {
  const cfgPath = path.join(__dirname, 'supabase-config.json');
  const cfg = JSON.parse(fs.readFileSync(cfgPath, 'utf8'));
  const key = cfg.publishableKey || cfg.anonKey || '';
  cfgCache = { url: (cfg.url || '').replace(/\/+$/, ''), key };

  if (cfg.url && key && !cfg.url.includes('YOUR_') && !key.includes('YOUR_')) {
    const { createClient } = require('@supabase/supabase-js');
    client = createClient(cfg.url, key, {
      auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: false }
    });
  }
} catch (e) {
  initError = e.message;
}

contextBridge.exposeInMainWorld('riyadhiyatiAuth', {
  status: async () => ({ configured: !!client, error: initError }),
  signUp: async ({ email, password, display_name }) => {
    if (!client) return { error: 'Supabase غير مهيأ' };
    const { data, error } = await client.auth.signUp({
      email,
      password,
      options: { data: { display_name } }
    });
    return { session: !!data?.session, error: error?.message || null };
  },
  signIn: async ({ email, password }) => {
    if (!client) return { error: 'Supabase غير مهيأ' };
    const { data, error } = await client.auth.signInWithPassword({ email, password });
    return { session: !!data?.session, error: error?.message || null };
  },
  getSession: async () => {
    if (!client) return { user: null, session: null };
    const { data } = await client.auth.getSession();
    return { user: data?.session?.user || null, session: data?.session || null };
  },
  getProfile: async () => {
    if (!client) return { error: 'Supabase غير مهيأ' };
    const { data: uErr } = await client.auth.getUser();
    const user = uErr?.user;
    if (!user) return { error: 'لا يوجد مستخدم مسجل' };
    const { data, error } = await client
      .from('profiles')
      .select('id,display_name,grade,role')
      .eq('id', user.id)
      .single();
    return { profile: data, error: error?.message || null };
  },
  listProfiles: async () => {
    if (!client) return { profiles: [], error: 'Supabase غير مهيأ' };
    const { data, error } = await client
      .from('profiles')
      .select('id,display_name,grade,role')
      .order('created_at', { ascending: false });
    return { profiles: data || [], error: error?.message || null };
  },
  signOut: async () => {
    if (client) await client.auth.signOut();
  }
});

contextBridge.exposeInMainWorld('riyadhiyatiLessons', {
  list: async () => {
    if (!client) return { error: 'Supabase غير مهيأ' };
    const { data, error } = await client
      .from('lessons')
      .select('*')
      .order('sort_order', { ascending: true })
      .order('updated_at', { ascending: false });
    return { data: data || [], error: error?.message || null };
  },
  upsert: async (lesson) => {
    if (!client) return { error: 'Supabase غير مهيأ' };
    const payload = {
      id: lesson.id,
      title: lesson.title,
      description: lesson.desc || '',
      level: lesson.level || 'أساسي',
      mins: Number(lesson.mins) || 12,
      youtube_url: lesson.youtubeUrl || '',
      body: lesson.body,
      quiz: Array.isArray(lesson.quiz) ? lesson.quiz : [],
      sort_order: Number(lesson.sortOrder) || 0,
      updated_at: new Date().toISOString()
    };
    const { data, error } = await client
      .from('lessons')
      .upsert(payload, { onConflict: 'id' })
      .select();
    return { data: data || [], error: error?.message || null };
  },
  remove: async (id) => {
    if (!client) return { error: 'Supabase غير مهيأ' };
    const { error } = await client.from('lessons').delete().eq('id', id);
    return { error: error?.message || null };
  }
});