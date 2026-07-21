import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { BookOpen, Shield, User, Award, Sparkles, LogIn, Mail, Globe } from 'lucide-react';

interface LoginScreenProps {
  onLogin: (role: 'student' | 'teacher', id: string, name: string, email?: string) => void;
  isDark: boolean;
  onToggleTheme: () => void;
}

export default function LoginScreen({ onLogin, isDark, onToggleTheme }: LoginScreenProps) {
  const [loginId, setLoginId] = useState('');
  const [error, setError] = useState('');
  const [loginMethod, setLoginMethod] = useState<'real' | 'sim'>('real');

  // Load Google Identity Services Script dynamically
  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://accounts.google.com/gsi/client';
    script.async = true;
    script.defer = true;
    document.body.appendChild(script);

    script.onload = () => {
      try {
        let clientId = (import.meta as any).env.VITE_GOOGLE_CLIENT_ID || '1040222445743-b1ltvekfh30hjanijnffp6cvsansjmtt.apps.googleusercontent.com';
        
        // Clean up client ID if it contains a web protocol prefix or trailing slash
        clientId = clientId.trim();
        clientId = clientId.replace(/^https?:\/\//i, '');
        clientId = clientId.split('/')[0];
        
        console.log('Sanitized Google Client ID initialized:', clientId);
        
        if ((window as any).google) {
          (window as any).google.accounts.id.initialize({
            client_id: clientId,
            callback: handleGoogleCredential,
            ux_mode: 'popup',
          });

          const buttonDiv = document.getElementById('google-signin-btn');
          if (buttonDiv) {
            (window as any).google.accounts.id.renderButton(buttonDiv, {
              theme: isDark ? 'filled_black' : 'outline',
              size: 'large',
              text: 'signin_with',
              shape: 'pill',
              width: 320,
            });
          }
        }
      } catch (err) {
        console.error('Error initializing Google Sign-In:', err);
      }
    };

    return () => {
      try {
        document.body.removeChild(script);
      } catch (e) {}
    };
  }, [isDark, loginMethod]);

  const decodeJwt = (token: string) => {
    try {
      const base64Url = token.split('.')[1];
      const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
      const jsonPayload = decodeURIComponent(
        window
          .atob(base64)
          .split('')
          .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
          .join('')
      );
      return JSON.parse(jsonPayload);
    } catch (e) {
      console.error('JWT decode failed', e);
      return null;
    }
  };

  const handleGoogleCredential = (response: any) => {
    try {
      const decoded = decodeJwt(response.credential);
      if (decoded && decoded.email) {
        const email = decoded.email.toLowerCase();
        const name = decoded.name || decoded.email.split('@')[0];
        const id = 'GGL-' + decoded.sub.slice(-6);

        // Check teacher vs student email rule
        const isTeacher = email === 'f4fuaad@gmail.com' || email === 'bmdihya14@gmail.com';
        onLogin(isTeacher ? 'teacher' : 'student', id, name, email);
      } else {
        setError('Google login failed: Could not retrieve email.');
      }
    } catch (e) {
      console.error(e);
      setError('An error occurred during Google Sign-In.');
    }
  };

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginId.trim()) {
      setError('Please enter a valid Google email.');
      return;
    }
    const email = loginId.trim().toLowerCase();
    
    // Simple email validation regex
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid email format.');
      return;
    }

    setError('');
    // Extract name from email as a friendly default
    const emailParts = email.split('@')[0];
    const generatedName = emailParts
      .split(/[^a-zA-Z]/)
      .map(part => part.charAt(0).toUpperCase() + part.slice(1))
      .filter(Boolean)
      .join(' ') || 'Google User';

    const cleanName = email === 'f4fuaad@gmail.com' ? 'Ustadh Fuad' : (email === 'bmdihya14@gmail.com' ? 'Ustadh Dihya' : generatedName);
    const generatedId = 'SIM-' + Math.floor(1000 + Math.random() * 9000);

    const isTeacher = email === 'f4fuaad@gmail.com' || email === 'bmdihya14@gmail.com';
    onLogin(isTeacher ? 'teacher' : 'student', generatedId, cleanName, email);
  };

  const handleQuickClick = (email: string) => {
    setLoginId(email);
    setError('');
    const emailParts = email.split('@')[0];
    const generatedName = emailParts
      .split(/[^a-zA-Z]/)
      .map(part => part.charAt(0).toUpperCase() + part.slice(1))
      .filter(Boolean)
      .join(' ') || 'Google User';

    const cleanName = email === 'f4fuaad@gmail.com' ? 'Ustadh Fuad' : (email === 'bmdihya14@gmail.com' ? 'Ustadh Dihya' : generatedName);
    const generatedId = 'SIM-' + Math.floor(1000 + Math.random() * 9000);
    const isTeacher = email === 'f4fuaad@gmail.com' || email === 'bmdihya14@gmail.com';
    onLogin(isTeacher ? 'teacher' : 'student', generatedId, cleanName, email);
  };

  return (
    <div className="min-h-screen bg-theme-bg text-theme-text flex flex-col justify-between antialiased relative overflow-hidden font-sans transition-colors duration-300">
      {/* Background Decorative Blobs */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/5 dark:bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-amber-500/5 dark:bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Top Banner */}
      <div className="bg-gradient-to-r from-emerald-950/5 via-theme-card to-emerald-950/5 border-b border-theme-border/60 py-3 text-center px-4">
        <p className="text-xs sm:text-sm font-serif text-emerald-600 dark:text-emerald-400 tracking-wide font-bold">
          دُرُوسُ اللُّغَةِ العَرَبِيَّةِ لِغَيْرِ النَّاطِقِينَ بِهَا — الكِتَابُ الثاني
        </p>
      </div>

      {/* Main Content Card */}
      <div className="flex-1 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="w-full max-w-md bg-theme-card border border-theme-border rounded-3xl p-6 sm:p-8 shadow-2xl relative"
        >
          {/* Theme switcher floating in login */}
          <div className="absolute top-6 right-6">
            <button
              onClick={onToggleTheme}
              className="p-2.5 bg-theme-deep hover:bg-theme-border text-theme-text-muted hover:text-theme-text rounded-xl border border-theme-border transition text-xs flex items-center gap-1.5 cursor-pointer shadow-sm"
            >
              {isDark ? '☀️ Light' : '🌙 Dark'}
            </button>
          </div>

          <div className="text-center space-y-2 mb-8 mt-2">
            <div className="inline-flex w-12 h-12 bg-emerald-600/10 border border-emerald-500/20 rounded-2xl items-center justify-center shadow shadow-emerald-950/5">
              <BookOpen className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
            </div>
            <h1 className="text-xl sm:text-2xl font-black text-theme-text tracking-tight">
              Madinah Arabic Companion
            </h1>
            <p className="text-xs text-theme-text-muted max-w-xs mx-auto">
              Welcome back! Please sign in with a Google account to enter your portal.
            </p>
          </div>

          {/* Toggle between Real login and Sandbox Simulator */}
          <div className="bg-theme-deep p-1 rounded-2xl border border-theme-border flex mb-6 text-xs font-semibold">
            <button
              onClick={() => {
                setLoginMethod('real');
                setError('');
              }}
              className={`flex-1 py-2.5 rounded-xl flex items-center justify-center gap-1.5 transition cursor-pointer ${
                loginMethod === 'real'
                  ? 'bg-emerald-600 text-white shadow shadow-emerald-950/25'
                  : 'text-theme-text-muted hover:text-theme-text'
              }`}
            >
              <Globe className="w-3.5 h-3.5" />
              Google Sign-In Button
            </button>
            <button
              onClick={() => {
                setLoginMethod('sim');
                setError('');
              }}
              className={`flex-1 py-2.5 rounded-xl flex items-center justify-center gap-1.5 transition cursor-pointer ${
                loginMethod === 'sim'
                  ? 'bg-emerald-600 text-white shadow shadow-emerald-950/25'
                  : 'text-theme-text-muted hover:text-theme-text'
              }`}
            >
              <Mail className="w-3.5 h-3.5" />
              Email Simulator
            </button>
          </div>

          {error && (
            <div className="bg-rose-500/10 border border-rose-500/20 text-rose-600 dark:text-rose-400 p-3 rounded-xl text-xs text-center font-medium mb-4">
              {error}
            </div>
          )}

          {loginMethod === 'real' ? (
            <div className="space-y-6 flex flex-col items-center py-4">
              <div id="google-signin-btn" className="w-full flex justify-center" />
              <p className="text-[11px] text-theme-text-muted text-center max-w-xs leading-relaxed">
                Logs in via Google Account. Emails <strong>f4fuaad@gmail.com</strong> and <strong>bmdihya14@gmail.com</strong> are Teachers. Others are Students.
              </p>
            </div>
          ) : (
            <form onSubmit={handleEmailSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-theme-text-muted uppercase tracking-wider block">
                  Google Email Address
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-theme-text-muted">
                    <Mail className="w-4 h-4" />
                  </div>
                  <input
                    type="email"
                    required
                    placeholder="Enter any @gmail.com or other Google email"
                    value={loginId}
                    onChange={(e) => setLoginId(e.target.value)}
                    className="w-full bg-theme-deep border border-theme-border rounded-xl py-3 pl-11 pr-4 text-sm text-theme-text placeholder-theme-text-muted/50 focus:outline-none focus:border-emerald-500 transition"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3.5 rounded-xl text-sm transition flex items-center justify-center gap-2 shadow cursor-pointer"
              >
                <LogIn className="w-4 h-4" />
                Simulate Sign-In
              </button>
            </form>
          )}

          {/* Quick Demo Accounts for simple testing */}
          <div className="mt-6 pt-5 border-t border-theme-border space-y-3">
            <p className="text-[10px] text-theme-text-muted text-center font-bold uppercase tracking-wider">
              Quick Test Accounts
            </p>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => handleQuickClick('f4fuaad@gmail.com')}
                className="bg-theme-deep hover:bg-theme-border border border-theme-border text-xs text-theme-text py-2.5 rounded-xl font-medium flex items-center justify-center gap-1.5 transition cursor-pointer"
              >
                <Shield className="w-3.5 h-3.5 text-amber-500" />
                Teacher (Fuad)
              </button>
              <button
                type="button"
                onClick={() => handleQuickClick('student.madinah@gmail.com')}
                className="bg-theme-deep hover:bg-theme-border border border-theme-border text-xs text-theme-text py-2.5 rounded-xl font-medium flex items-center justify-center gap-1.5 transition cursor-pointer"
              >
                <User className="w-3.5 h-3.5 text-emerald-500" />
                Student Demo
              </button>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Footer */}
      <footer className="bg-theme-deep py-6 text-center text-[10px] text-theme-text-muted border-t border-theme-border/40">
        <p className="font-serif italic text-theme-text mb-1">
          "Verily, We have sent it down as an Arabic Quran so that you may understand." (Surah Yusuf: 2)
        </p>
        <p>© Madinah Arabic Course Book 2 - Student & Teacher Hub</p>
      </footer>
    </div>
  );
}
