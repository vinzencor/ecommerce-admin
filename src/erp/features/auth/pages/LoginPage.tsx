import { useState } from 'react'
import { Lock, Mail, Loader2, Eye, EyeOff, Building2 } from 'lucide-react'
import { useERPLogin } from '../hooks/useAuth'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader } from '@/components/ui/card'

export default function LoginPage() {
  const { mutate: login, isPending: isLoading } = useERPLogin()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    login({ email, password })
  }

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-[#fafafa]">
      {/* Decorative Background Elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[45%] h-[45%] rounded-full bg-indigo-200/20 blur-[130px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[45%] h-[45%] rounded-full bg-slate-200/20 blur-[130px] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.03] pointer-events-none" />

      <Card className="w-full max-w-110 relative z-10 border-0 shadow-[0_30px_60px_rgba(79,70,229,0.06)] bg-white/80 backdrop-blur-xl rounded-[40px] overflow-hidden group mt-10 mb-10">
        <div className="absolute top-0 left-0 w-full h-1.5 bg-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        <CardHeader className="pt-12 pb-8 text-center px-10">
          <div className="flex justify-center mb-8">
            <div className="p-4 bg-white rounded-3xl shadow-sm border border-slate-100 flex items-center justify-center transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-700">
              <Building2 className="text-indigo-600" size={32} strokeWidth={2.5} />
            </div>
          </div>

          <div className="space-y-2">
            <h1 className="text-3xl font-black text-slate-900 tracking-tighter uppercase">
              Finance <span className="text-indigo-600">ERP</span>
            </h1>
            <p className="text-slate-400 font-bold text-sm tracking-tight">
              Enterprise Management Infrastructure
            </p>
          </div>
        </CardHeader>

        <CardContent className="px-10 pb-12">
          <form onSubmit={handleLogin} className="space-y-7">
            <div className="space-y-3">
              <Label
                htmlFor="email"
                className="text-[11px] font-black uppercase tracking-[0.2em] text-slate-400 ml-1"
              >
                Authorized Identity (Email)
              </Label>
              <div className="relative group/input">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within/input:text-indigo-600 transition-colors duration-200">
                  <Mail size={18} strokeWidth={2.5} />
                </div>
                <Input
                  id="email"
                  type="email"
                  placeholder="admin.erp@codeedex.com"
                  className="pl-12 h-14 bg-slate-50/50 border-slate-100 rounded-2xl focus:bg-white focus:ring-4 focus:ring-indigo-600/5 transition-all duration-300 font-bold text-slate-700 placeholder:text-slate-300"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between ml-1">
                <Label
                  htmlFor="password"
                  className="text-[11px] font-black uppercase tracking-[0.2em] text-slate-400"
                >
                  Access Key (Password)
                </Label>
                <button
                  type="button"
                  className="text-[10px] font-black text-indigo-500 uppercase tracking-widest hover:text-indigo-700 transition-all active:scale-90"
                >
                  Forgot Key?
                </button>
              </div>
              <div className="relative group/input">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within/input:text-indigo-600 transition-colors duration-200">
                  <Lock size={18} strokeWidth={2.5} />
                </div>
                <Input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••••••"
                  className="pl-12 pr-12 h-14 bg-slate-50/50 border-slate-100 rounded-2xl focus:bg-white focus:ring-4 focus:ring-indigo-600/5 transition-all duration-300 font-bold text-slate-700 placeholder:text-slate-300"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-indigo-600 transition-colors p-1"
                >
                  {showPassword ? (
                    <EyeOff size={18} strokeWidth={2.5} />
                  ) : (
                    <Eye size={18} strokeWidth={2.5} />
                  )}
                </button>
              </div>
            </div>

            <Button
              type="submit"
              className="w-full h-15 bg-slate-900 hover:bg-black text-white font-black uppercase tracking-[0.2em] text-xs rounded-2xl shadow-[0_15px_30px_rgba(15,23,42,0.15)] hover:shadow-[0_20px_40px_rgba(15,23,42,0.25)] transition-all duration-500 active:scale-[0.97] mt-4 relative overflow-hidden group/btn"
              disabled={isLoading}
            >
              <div className="absolute inset-0 bg-linear-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover/btn:translate-x-full transition-transform duration-1000 ease-in-out" />
              {isLoading ? (
                <div className="flex items-center justify-center gap-3">
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>Decrypting Access...</span>
                </div>
              ) : (
                'Authenticate Securely'
              )}
            </Button>
          </form>

          <div className="mt-12 flex flex-col items-center space-y-6">
            <div className="h-px w-full bg-linear-to-r from-transparent via-slate-100 to-transparent" />
            <div className="flex flex-col items-center gap-3">
              <div className="px-3 py-1 bg-slate-50 rounded-full border border-slate-100">
                <p className="text-[9px] font-black tracking-[0.3em] text-slate-400 uppercase">
                  © {new Date().getFullYear()} Codeedex ERP Infrastructure
                </p>
              </div>
              <p className="text-[10px] font-bold text-indigo-400/60 uppercase tracking-widest">
                System Version 4.0.2-Build
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
