import { useState } from 'react'
import { Lock, Mail, Loader2, Eye, EyeOff } from 'lucide-react'
import { useLogin } from '../hooks/useAuth'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'

import logo from '@/assets/logo.png'

export default function LoginPage() {
  const { mutate: login, isPending: isLoading } = useLogin()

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
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-gray-300/20 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-gray-200/20 blur-[120px] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.02] pointer-events-none" />

      <Card className="w-full max-w-105 relative z-10 border-0 shadow-[0_20px_50px_rgba(0,0,0,0.08)] bg-white/80 backdrop-blur-xl rounded-2xl overflow-hidden group mt-10 mb-10">
        <div className="absolute top-0 left-0 w-full h-1 bg-gray-900 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        <CardHeader className="pt-10 pb-6 text-center">
          <div className="flex justify-center mb-6">
            <div className="p-3 bg-white rounded-2xl shadow-sm border border-gray-100 flex items-center justify-center transform group-hover:scale-110 transition-transform duration-500">
              <img src={logo} alt="Codeedex" className="w-10 h-10 object-contain" />
            </div>
          </div>

          <div className="space-y-2">
            <CardTitle className="text-3xl font-bold tracking-tight text-gray-900">
              Admin Portal
            </CardTitle>
            <CardDescription className="text-gray-500 font-medium">
              Enter your credentials to manage your store
            </CardDescription>
          </div>
        </CardHeader>

        <CardContent className="px-8 pb-10">
          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-2.5">
              <Label htmlFor="email" className="text-sm font-semibold text-gray-700 ml-1">
                Email Address
              </Label>
              <div className="relative group/input">
                <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within/input:text-gray-700 transition-colors duration-200">
                  <Mail className="w-4.5 h-4.5" />
                </div>
                <Input
                  id="email"
                  type="email"
                  placeholder="admin@ecommerce.com"
                  className="pl-11 h-12 bg-gray-50/50 border-gray-200 rounded-xl focus:bg-white focus:ring-4 focus:ring-gray-900/10 transition-all duration-200"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="space-y-2.5">
              <div className="flex items-center justify-between ml-1">
                <Label htmlFor="password" className="text-sm font-semibold text-gray-700">
                  Password
                </Label>
                <button
                  type="button"
                  className="text-xs font-semibold text-gray-500 hover:text-gray-900 transition-colors"
                >
                  Forgot password?
                </button>
              </div>
              <div className="relative group/input">
                <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within/input:text-gray-700 transition-colors duration-200">
                  <Lock className="w-4.5 h-4.5" />
                </div>
                <Input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••••••"
                  className="pl-11 pr-11 h-12 bg-gray-50/50 border-gray-200 rounded-xl focus:bg-white focus:ring-4 focus:ring-gray-900/10 transition-all duration-200"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700 transition-colors p-1"
                >
                  {showPassword ? (
                    <EyeOff className="w-4.5 h-4.5" />
                  ) : (
                    <Eye className="w-4.5 h-4.5" />
                  )}
                </button>
              </div>
            </div>

            <Button
              type="submit"
              className="w-full h-12 bg-gray-900 hover:bg-black text-white font-bold rounded-xl shadow-[0_8px_20px_rgba(0,0,0,0.2)] hover:shadow-[0_12px_25px_rgba(0,0,0,0.3)] transition-all duration-300 active:scale-[0.98] mt-2 relative overflow-hidden group/btn"
              disabled={isLoading}
            >
              <div className="absolute inset-0 bg-linear-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover/btn:translate-x-full transition-transform duration-1000" />
              {isLoading ? (
                <div className="flex items-center justify-center">
                  <Loader2 className="w-5 h-5 mr-3 animate-spin" />
                  Authenticating...
                </div>
              ) : (
                'Sign In to Dashboard'
              )}
            </Button>
          </form>

          <div className="mt-8 flex flex-col items-center space-y-4">
            <div className="h-px w-full bg-linear-to-r from-transparent via-gray-200 to-transparent" />
            <p className="text-[11px] font-bold tracking-widest text-gray-400 uppercase">
              © {new Date().getFullYear()} Codeedex Infrastructure
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
