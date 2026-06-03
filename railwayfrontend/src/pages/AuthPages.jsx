// src/pages/AuthPages.jsx
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Train, Eye, EyeOff, ArrowRight, Lock, User, Mail, Phone, CheckCircle2 } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useLanguage } from '../context/LanguageContext'
import toast from 'react-hot-toast'

/* ── LOGIN ── */
export function LoginPage() {
  const [form, setForm] = useState({ username: '', password: '' })
  const [show, setShow] = useState(false)
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()
  const { t } = useLanguage()
  const nav = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      await login(form)
      toast.success(t('welcomeBackMessage') || 'Welcome back, Aspirant! 🚂')
      nav('/dashboard')
    } catch (err) {
      toast.error(err.response?.data || t('invalidCredentials') || 'Invalid credentials. Please try again.')
    } finally { setLoading(false) }
  }

  return (
    <div className="min-h-screen flex items-center justify-center pt-16 bg-hero relative overflow-hidden">
      <div className="absolute inset-0 dot-pattern opacity-30" />

      <div className="relative w-full max-w-md mx-auto px-4 py-12">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2.5 mb-5">
            <div className="w-10 h-10 rounded-xl bg-rail-500 flex items-center justify-center shadow-md">
              <Train size={20} className="text-white" />
            </div>
            <div className="text-left">
              <p className="font-display font-bold text-navy-900 text-lg leading-none">TrainYourMind</p>
              <p className="text-[10px] font-mono text-rail-500 tracking-wider">RAILWAY PREP</p>
            </div>
          </Link>
          <h1 className="font-display font-bold text-3xl text-navy-900 mb-2">{t('welcomeBack') || 'Welcome Back'}</h1>
          <p className="text-gray-500 font-body">{t('signInToContinue') || 'Sign in to continue your exam preparation'}</p>
        </div>

        <div className="card p-7 shadow-lg border-2 border-gray-100">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2 font-body">{t('username') || 'Username'}</label>
              <div className="relative">
                <User size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                <input name="username" type="text" required placeholder={t('enterUsername') || 'Your username'}
                  value={form.username} onChange={e => setForm(p => ({ ...p, username: e.target.value }))}
                  className="input pl-10" />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-sm font-semibold text-gray-700 font-body">{t('password') || 'Password'}</label>
                <a href="#" className="text-xs text-rail-500 hover:text-rail-600 font-body">{t('forgotPassword') || 'Forgot password?'}</a>
              </div>
              <div className="relative">
                <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                <input name="password" type={show ? 'text' : 'password'} required placeholder={t('enterPassword') || 'Your password'}
                  value={form.password} onChange={e => setForm(p => ({ ...p, password: e.target.value }))}
                  className="input pl-10 pr-11" />
                <button type="button" onClick={() => setShow(!show)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors">
                  {show ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <button type="submit" disabled={loading} className="btn-rail w-full justify-center py-3 disabled:opacity-60 disabled:cursor-not-allowed">
              {loading
                ? <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />{t('signingIn') || 'Signing in...'}</>
                : <>{t('signIn') || 'Sign In'} <ArrowRight size={15} /></>
              }
            </button>
          </form>

          <div className="mt-6 pt-5 border-t border-gray-100 text-center">
            <p className="text-gray-500 text-sm font-body">
              {t('newAspirant') || 'New aspirant?'}{' '}
              <Link to="/register" className="text-rail-500 font-bold hover:text-rail-600 transition-colors">{t('createFreeAccount') || 'Create free account'}</Link>
            </p>
          </div>
        </div>

        {/* Notice */}
        <div className="mt-4 card px-4 py-3 flex items-center gap-2 border-amber-200 bg-amber-50">
          <span className="text-lg">💡</span>
          <p className="text-amber-700 text-xs font-body">
            {t('backendNotice') || 'Ensure your Spring Boot backend is running at'} <span className="font-mono font-bold">localhost:8080</span>
          </p>
        </div>
      </div>
    </div>
  )
}

/* ── REGISTER ── */
const perks = [
  { key: 'freeAccess', text: 'Free access to 500+ study materials' },
  { key: 'mockTestsCbt', text: 'Take mock tests in CBT-style interface' },
  { key: 'trackProgressVisual', text: 'Track progress with visual analytics' },
  { key: 'worksOnDevices', text: 'Works on mobile, tablet & desktop' },
]

export function RegisterPage() {
  const [form, setForm] = useState({ username:'', email:'', password:'', confirmPassword:'', firstName:'', lastName:'', phoneNumber:'' })
  const [show, setShow] = useState(false)
  const [loading, setLoading] = useState(false)
  const { register } = useAuth()
  const { t } = useLanguage()
  const nav = useNavigate()
  const change = e => setForm(p => ({ ...p, [e.target.name]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (form.password !== form.confirmPassword) { toast.error(t('passwordsDoNotMatch') || 'Passwords do not match'); return }
    if (form.password.length < 6) { toast.error(t('passwordMinLength') || 'Password must be at least 6 characters'); return }
    setLoading(true)
    try {
      const { confirmPassword, ...payload } = form
      await register(payload)
      toast.success(t('accountCreated') || 'Account created! Please sign in. 🎉')
      nav('/login')
    } catch (err) {
      toast.error(err.response?.data || t('registrationFailed') || 'Registration failed. Please try again.')
    } finally { setLoading(false) }
  }

  return (
    <div className="min-h-screen flex items-center justify-center pt-16 bg-hero relative overflow-hidden">
      <div className="absolute inset-0 dot-pattern opacity-30" />

      <div className="relative w-full max-w-5xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">

          {/* Left */}
          <div className="hidden lg:block">
            <Link to="/" className="inline-flex items-center gap-2.5 mb-7">
              <div className="w-10 h-10 rounded-xl bg-rail-500 flex items-center justify-center shadow-md">
                <Train size={20} className="text-white" />
              </div>
              <div>
                <p className="font-display font-bold text-navy-900 text-lg leading-none">TrainYourMind</p>
                <p className="text-[10px] font-mono text-rail-500 tracking-wider">RAILWAY PREP</p>
              </div>
            </Link>
            <h1 className="font-display font-bold text-4xl text-navy-900 mb-3 leading-tight">
              {t('startYourFree') || 'Start Your Free'}<br /><span className="text-rail-grad">{t('railwayPrepToday') || 'Railway Prep Today'}</span>
            </h1>
            <p className="text-gray-500 font-body mb-8 leading-relaxed">
              {t('joinMessage') || 'Join 50,000+ aspirants preparing for RRB NTPC, Group D, ALP and other railway exams with structured content and adaptive tests.'}
            </p>
            <ul className="space-y-3.5">
              {perks.map((p, i) => (
                <li key={i} className="flex items-center gap-3">
                  <div className="w-7 h-7 rounded-lg bg-orange-100 border border-orange-200 flex items-center justify-center flex-shrink-0">
                    <CheckCircle2 size={14} className="text-rail-500" />
                  </div>
                  <span className="text-gray-600 font-body text-sm">{t(p.key) || p.text}</span>
                </li>
              ))}
            </ul>
            {/* Exam logos strip */}
            <div className="mt-8 flex flex-wrap gap-2">
              {['RRB NTPC', 'Group D', 'ALP', 'RRB JE', 'RPF'].map(ex => (
                <span key={ex} className="px-2.5 py-1 bg-navy-900/5 border border-navy-900/10 rounded-lg text-xs font-mono text-navy-900/60">{ex}</span>
              ))}
            </div>
          </div>

          {/* Right - Form */}
          <div className="card p-7 shadow-lg border-2 border-gray-100">
            <div className="text-center mb-6 lg:hidden">
              <Link to="/" className="inline-flex items-center gap-2.5 mb-4">
                <div className="w-9 h-9 rounded-xl bg-rail-500 flex items-center justify-center">
                  <Train size={18} className="text-white" />
                </div>
                <span className="font-display font-bold text-navy-900 text-lg">TrainYourMind</span>
              </Link>
            </div>
            <h2 className="font-display font-bold text-2xl text-navy-900 mb-5">{t('createFreeAccount') || 'Create Free Account'}</h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1.5 font-body">{t('firstName') || 'First Name'} *</label>
                  <input name="firstName" required placeholder={t('enterFirstName') || 'Ramesh'} value={form.firstName} onChange={change} className="input py-2.5 text-sm" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1.5 font-body">{t('lastName') || 'Last Name'}</label>
                  <input name="lastName" placeholder={t('enterLastName') || 'Kumar'} value={form.lastName} onChange={change} className="input py-2.5 text-sm" />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1.5 font-body">{t('username') || 'Username'} *</label>
                <div className="relative">
                  <User size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input name="username" required placeholder={t('enterUsername') || 'ramesh_kumar'} value={form.username} onChange={change} className="input pl-9 py-2.5 text-sm" />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1.5 font-body">{t('emailAddress') || 'Email Address'} *</label>
                <div className="relative">
                  <Mail size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input name="email" type="email" required placeholder={t('enterEmail') || 'you@gmail.com'} value={form.email} onChange={change} className="input pl-9 py-2.5 text-sm" />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1.5 font-body">{t('mobileNumber') || 'Mobile Number'}</label>
                <div className="relative">
                  <Phone size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input name="phoneNumber" placeholder={t('enterPhoneNumber') || '+91 9876543210'} value={form.phoneNumber} onChange={change} className="input pl-9 py-2.5 text-sm" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1.5 font-body">{t('password') || 'Password'} *</label>
                  <div className="relative">
                    <Lock size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input name="password" type={show ? 'text' : 'password'} required placeholder={t('min6Chars') || 'Min 6 chars'} value={form.password} onChange={change} className="input pl-9 pr-9 py-2.5 text-sm" />
                    <button type="button" onClick={() => setShow(!show)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                      {show ? <EyeOff size={13} /> : <Eye size={13} />}
                    </button>
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1.5 font-body">{t('confirmPassword') || 'Confirm'} *</label>
                  <input name="confirmPassword" type="password" required placeholder={t('repeatPassword') || 'Repeat'} value={form.confirmPassword} onChange={change} className="input py-2.5 text-sm" />
                </div>
              </div>

              <p className="text-gray-400 text-xs font-body">
                {t('termsAgreement') || 'By registering, you agree to our'} <a href="#" className="text-rail-500 hover:underline">{t('terms') || 'Terms'}</a> & <a href="#" className="text-rail-500 hover:underline">{t('privacyPolicy') || 'Privacy Policy'}</a>.
              </p>

              <button type="submit" disabled={loading} className="btn-rail w-full justify-center py-3 disabled:opacity-60">
                {loading
                  ? <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />{t('creatingAccount') || 'Creating account...'}</>
                  : <>{t('createFreeAccount') || 'Create Free Account'} <ArrowRight size={15} /></>
                }
              </button>
            </form>

            <div className="mt-5 pt-4 border-t border-gray-100 text-center">
              <p className="text-gray-500 text-sm font-body">
                {t('alreadyRegistered') || 'Already registered?'}{' '}
                <Link to="/login" className="text-rail-500 font-bold hover:text-rail-600 transition-colors">{t('signIn') || 'Sign In'}</Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}