import { motion } from 'motion/react';
import { ArrowLeft, User, Trophy, Star, Zap, Award, Target, History, Medal, Map, Globe } from 'lucide-react';
import { languageNames, useLanguage } from '../contexts/LanguageContext';
import { useEffect, useState, useRef } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { supabase } from '../lib/supabaseClient';

interface EnhancedProfilePageProps {
  onBack: () => void;
  onLogout: () => void;
  onViewHistory: () => void;
  onViewLeaderboard: () => void;
  onViewBadges: () => void;
  onViewLevelMap: () => void;
}

type ProfileRow = {
  id: string;
  name?: string | null;
  email?: string | null;
  avatar_url?: string | null;
  level?: number | null;
  xp?: number | null;
  total_score?: number | null;
  accuracy?: number | null;
  quizzes_completed?: number | null;
  best_streak?: number | null;
  rank?: string | null;
  language?: string | null;
  created_at?: string | null;
};

export function EnhancedProfilePage({
  onBack,
  onLogout,
  onViewHistory,
  onViewLeaderboard,
  onViewBadges,
  onViewLevelMap
}: EnhancedProfilePageProps) {
  const { user } = useAuth();
  const { language, setLanguage } = useLanguage();

  const userId = user?.id ?? null;

  const [profile, setProfile] = useState<ProfileRow | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [uploading, setUploading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!userId) {
      setLoading(false);
      return;
    }

    let isMounted = true;

    const fetchProfile = async () => {
      setLoading(true);
      try {
        const { data, error } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', userId)
          .single();

        if (error) {
          // fallback to metadata if no row or other issue
          const fallback: ProfileRow = {
            id: userId,
            name: user?.user_metadata?.name ?? user?.email?.split('@')[0],
            email: user?.email,
            avatar_url: user?.user_metadata?.avatar_url ?? null,
            level: 1,
            xp: 0,
            total_score: 0,
            accuracy: 0,
            quizzes_completed: 0,
            best_streak: 0,
            rank: 'Novice',
            language: user?.user_metadata?.language ?? language,
            created_at: user?.created_at ?? null,
          };
          if (isMounted) {
            setProfile(fallback);
            // if there is a fallback language in metadata, ensure app uses it
            if (fallback.language && fallback.language !== language) {
              setLanguage(fallback.language as any);
            }
          }
        } else {
          if (isMounted) {
            setProfile(data);
            // if profile has language and differs from current app language, apply it
            if (data.language && data.language !== language) {
              setLanguage(data.language as any);
            }
          }
        }
      } catch (err: any) {
        console.error(err);
        if (isMounted) setError('Failed to load profile.');
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchProfile();

    // Realtime subscription for profile updates (optional)
    const profileSub = supabase
      .channel(`public:profiles:id=${userId}`)
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'profiles', filter: `id=eq.${userId}` },
        (payload) => {
          if (payload.eventType === 'UPDATE' || payload.eventType === 'INSERT') {
            const newRow = payload.new as ProfileRow;
            setProfile(newRow);
            if (newRow.language && newRow.language !== language) {
              setLanguage(newRow.language as any);
            }
          }
        }
      )
      .subscribe();

    return () => {
      isMounted = false;
      try {
        supabase.removeChannel(profileSub);
      } catch (e) {
        // ignore
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userId]);

  // avatar upload flow
  const handleAvatarPick = () => {
    fileInputRef.current?.click();
  };

  const uploadAvatar = async (file: File | null) => {
    if (!file || !userId) return;
    setUploading(true);
    setError(null);

    try {
      const ext = file.name.split('.').pop();
      const filePath = `${userId}/avatar.${ext}`;

      // upload to 'avatars' bucket (must exist)
      const { error: uploadError } = await supabase.storage
        .from('avatars')
        .upload(filePath, file, { upsert: true });

      if (uploadError) throw uploadError;

      // get public URL
      const { data: urlData } = supabase.storage.from('avatars').getPublicUrl(filePath);
      const publicUrl = (urlData as any)?.publicUrl ?? (urlData as any)?.public_url ?? null;

      // update profile row
      const { error: updateError } = await supabase
        .from('profiles')
        .update({ avatar_url: publicUrl })
        .eq('id', userId);

      if (updateError) throw updateError;

      // refresh local profile
      setProfile(prev => prev ? { ...prev, avatar_url: publicUrl } : prev);
    } catch (e: any) {
      console.error(e);
      setError(e?.message || 'Failed to upload avatar.');
    } finally {
      setUploading(false);
    }
  };

  // handle file input change
  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] ?? null;
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      setError('File too big (max 5MB).');
      return;
    }
    uploadAvatar(file);
  };

  // update profile field (example: language)
  const updateProfile = async (patch: Partial<ProfileRow>) => {
    if (!userId) return;
    setLoading(true);
    try {
      // Upsert logic: if row doesn't exist, insert; else update
      const { data: existing } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', userId)
        .single();

      if (!existing) {
        // create row
        const { error: insertErr } = await supabase.from('profiles').insert([{ id: userId, ...patch }]);
        if (insertErr) throw insertErr;
      } else {
        const { error: updateError } = await supabase.from('profiles').update(patch).eq('id', userId);
        if (updateError) throw updateError;
      }

      setProfile(prev => ({ ...(prev ?? {}), ...patch } as ProfileRow));
    } catch (e: any) {
      console.error(e);
      setError(e?.message || 'Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  // If not logged in, show a friendly message
  if (!user) {
    return (
      <div className="min-h-screen pt-24 pb-20 px-4 flex items-center justify-center">
        <div className="text-center p-8 bg-gradient-to-br from-purple-900 to-indigo-900 rounded-2xl shadow-xl">
          <p className="text-lg text-purple-200 mb-4">You need to be logged in to view your profile.</p>
          <button onClick={onBack} className="px-6 py-3 rounded-full bg-amber-500 text-purple-900">Back</button>
        </div>
      </div>
    );
  }

  // Calculate profile-based metrics safely
  const totalGames = profile?.quizzes_completed ?? 0;
  const avgAccuracy = profile?.accuracy ?? 0;
  const totalXP = profile?.total_score ?? 0;
  const xpForLevel = (profile?.level ?? 1) * 1000;

  return (
    <div className="min-h-screen pt-24 pb-20 px-4" style={{ cursor: 'default' }}>
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -30 }} animate={{ opacity: 1, y: 0 }} className="mb-12">
          <motion.button onClick={onBack} whileHover={{ scale: 1.05, x: -5 }} whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 px-6 py-3 bg-purple-800/50 border-2 border-amber-400/30 rounded-full text-amber-200 hover:bg-purple-700/50 hover:border-amber-400/60 transition-all mb-8 cursor-pointer">
            <ArrowLeft className="size-5" />
            Back to Home
          </motion.button>

          <div className="text-center">
            <motion.div animate={{ rotate: [0, 360] }} transition={{ duration: 20, repeat: Infinity, ease: "linear" }} className="inline-block mb-4">
              {profile?.avatar_url ? (
                <img src={profile.avatar_url} alt="avatar" className="w-24 h-24 md:w-36 md:h-36 rounded-full object-cover border-4 border-amber-300 shadow-lg" />
              ) : (
                <div className="w-24 h-24 md:w-36 md:h-36 rounded-full bg-purple-800 flex items-center justify-center border-4 border-amber-300">
                  <User className="size-20 text-amber-400" />
                </div>
              )}
            </motion.div>

            <h1 className="text-5xl md:text-7xl text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-amber-200 mb-4">
              My Profile
            </h1>
            <p className="text-xl md:text-2xl text-purple-200 mb-6">{profile?.name ?? user.user_metadata?.name ?? user.email}</p>

            {/* avatar actions */}
            <div className="flex items-center justify-center gap-4 mb-6">
              <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={onFileChange} />
              <button onClick={handleAvatarPick} className="px-4 py-2 bg-amber-500 text-purple-900 rounded-full">Upload Avatar</button>
              {uploading && <span className="text-sm text-purple-300">Uploading...</span>}
            </div>

            <motion.button onClick={onLogout} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
              className="px-8 py-3 bg-red-600 hover:bg-red-700 text-white rounded-full transition-all shadow-lg cursor-pointer">
              Logout
            </motion.button>
          </div>
        </motion.div>

        {/* Language selector & joined at */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-12 max-w-md mx-auto">
          <div className="bg-gradient-to-br from-purple-900/95 to-indigo-900/95 p-6 rounded-2xl border-2 border-amber-400/50 shadow-xl">
            <div className="flex items-center gap-3 mb-4">
              <Globe className="size-6 text-amber-400" />
              <h3 className="text-xl text-amber-200">Language / भाषा</h3>
            </div>

            <select
              value={profile?.language ?? language}
              onChange={async (e) => {
                const newLang = e.target.value as any;
                // 1) update DB row
                await updateProfile({ language: newLang });
                // 2) update global language
                setLanguage(newLang);
                // 3) update local profile state (already done in updateProfile, but ensure)
                setProfile(prev => prev ? { ...prev, language: newLang } : prev);
              }}
              className="w-full px-4 py-3 bg-purple-800 text-purple-200 rounded-xl border-2 border-amber-400/30 focus:border-amber-400 outline-none cursor-pointer text-lg"
            >
              {Object.entries(languageNames).map(([code, name]) => (
                <option key={code} value={code}>{name}</option>
              ))}
            </select>

            <div className="mt-4 text-sm text-purple-300">
              Joined: {profile?.created_at ? new Date(profile.created_at).toLocaleDateString() : (user?.created_at ? new Date(user.created_at).toLocaleDateString() : '—')}
            </div>
          </div>
        </motion.div>

        {/* XP Progress */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-12">
          <div className="bg-gradient-to-br from-purple-900/95 to-indigo-900/95 p-6 rounded-2xl border-2 border-amber-400/50 shadow-xl">
            <div className="flex justify-between items-center mb-3">
              <span className="text-amber-200 text-lg">Level {profile?.level ?? 1}</span>
              <span className="text-purple-300">{profile?.xp ?? 0} / { xpForLevel } XP</span>
            </div>
            <div className="h-4 bg-purple-800 rounded-full overflow-hidden">
              <motion.div className="h-full bg-gradient-to-r from-amber-500 to-amber-600" initial={{ width: 0 }} animate={{ width: `${(((profile?.xp ?? 0) / xpForLevel) * 100) || 0}%` }} transition={{ duration: 1, delay: 0.5 }} />
            </div>
          </div>
        </motion.div>

        {/* Stats grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          <StatCard delay={0.1} icon={<Star className="size-12 text-amber-400" />} title="Level" value={`${profile?.level ?? 1}`} subtitle="" />
          <StatCard delay={0.2} icon={<Award className="size-12 text-cyan-400" />} title="Rank" value={profile?.rank ?? 'Novice'} subtitle="" />
          <StatCard delay={0.3} icon={<Trophy className="size-12 text-yellow-400" />} title="Quizzes" value={`${profile?.quizzes_completed ?? 0}`} subtitle="" />
          <StatCard delay={0.4} icon={<Target className="size-12 text-green-400" />} title="Total Points" value={`${profile?.total_score ?? 0}`} subtitle="" />
          <StatCard delay={0.5} icon={<Zap className="size-12 text-orange-400" />} title="Accuracy" value={`${profile?.accuracy ?? 0}%`} subtitle="" />
          <StatCard delay={0.6} icon={<Zap className="size-12 text-red-400" />} title="Best Streak" value={`${profile?.best_streak ?? 0}`} subtitle="" />
        </div>

        {/* Quick actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <ActionCard onClick={onViewHistory} icon={<History className="size-16 text-white mx-auto mb-4" />} title="Game History" colorFrom="from-blue-600" colorTo="to-cyan-600" />
          <ActionCard onClick={onViewLeaderboard} icon={<Trophy className="size-16 text-white mx-auto mb-4" />} title="Leaderboard" colorFrom="from-yellow-600" colorTo="to-amber-600" />
          <ActionCard onClick={onViewBadges} icon={<Medal className="size-16 text-white mx-auto mb-4" />} title="Badges" colorFrom="from-purple-600" colorTo="to-pink-600" />
          <ActionCard onClick={onViewLevelMap} icon={<Map className="size-16 text-white mx-auto mb-4" />} title="Level Map" colorFrom="from-emerald-600" colorTo="to-teal-600" />
        </div>
      </div>

      {/* Floating particles */}
      {[...Array(20)].map((_, i) => (
        <motion.div key={i} className="fixed w-1 h-1 bg-amber-300 rounded-full pointer-events-none" style={{ top: `${Math.random() * 100}%`, left: `${Math.random() * 100}%` }} animate={{ y: [0, -100, 0], opacity: [0, 0.8, 0], scale: [0, 1, 0] }} transition={{ duration: 5 + Math.random() * 3, repeat: Infinity, delay: i * 0.2, ease: "easeInOut" }} />
      ))}
    </div>
  );
}

/* Small helpers (StatCard, ActionCard) */
function StatCard({ delay = 0, icon, title, value, subtitle = '' }: any) {
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay }} className="relative bg-gradient-to-br from-purple-900/95 to-indigo-900/95 p-6 rounded-2xl border-2 border-amber-400/50 shadow-xl">
      <div className="flex items-center gap-4">
        <div>{icon}</div>
        <div>
          <p className="text-purple-300 text-sm">{title}</p>
          <p className="text-3xl text-amber-400">{value}</p>
          {subtitle && <p className="text-sm text-purple-300">{subtitle}</p>}
        </div>
      </div>
    </motion.div>
  );
}

function ActionCard({ onClick, icon, title, colorFrom = 'from-purple-600', colorTo = 'to-pink-600' }: any) {
  const className = `relative ${colorFrom} ${colorTo} p-8 rounded-2xl border-2 border-white/30 shadow-xl cursor-pointer group bg-gradient-to-br`;
  return (
    <motion.button initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} whileHover={{ scale: 1.05, y: -5 }} whileTap={{ scale: 0.95 }} onClick={onClick} className={className}>
      {icon}
      <h3 className="text-xl text-white text-center">{title}</h3>
      <motion.div className="absolute inset-0 rounded-2xl bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity" />
    </motion.button>
  );
}
