import { useState } from 'react'
import { Lock, Mail, Loader2, Eye, EyeOff, CheckCircle2, AlertCircle } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { loginSchema, type LoginFormValues } from '../schemas/auth.schema'
import { useVendorLogin } from '../hooks/useAuth'

import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'

import logo from '@/assets/logo.png'
import vendorLoginBg from '@/assets/vendor_login_bg.png'

export default function LoginPage() {
  const { mutate: login, isPending: isLoading } = useVendorLogin()
  const [showPassword, setShowPassword] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  })

  const onFormSubmit = (data: LoginFormValues) => {
    login(data)
  }

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-white overflow-hidden tracking-tight">
      {/* Left Side: Branding & Image (Hidden on small screens) */}
      <div className="hidden md:flex md:w-1/2 lg:w-3/5 bg-gray-900 relative overflow-hidden group">
        {/* Background Image */}
        <div
          className="absolute inset-0 z-0 transition-transform duration-1000 group-hover:scale-105"
          style={{
            backgroundImage: `url(${vendorLoginBg})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            opacity: 0.6,
          }}
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 z-10 bg-gradient-to-tr from-gray-900 via-gray-900/60 to-transparent" />

        {/* Content */}
        <div className="relative z-20 w-full h-full p-12 lg:p-20 flex flex-col justify-between">
          <div>
            <div className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-md px-4 py-2 rounded-2xl border border-white/20 mb-8">
              <img
                src={logo}
                alt="Codeedex"
                className="w-8 h-8 object-contain brightness-0 invert"
              />
              <span className="text-white font-black uppercase tracking-widest text-xs">
                Codeedex
              </span>
            </div>

            <h1 className="text-4xl lg:text-6xl font-black text-white leading-tight mb-6">
              Grow your store <br />
              <span className="text-gray-400">with our platform.</span>
            </h1>

            <p className="text-gray-300 text-lg font-medium max-w-md leading-relaxed">
              Join thousands of digital entrepreneurs selling high-quality products to millions of
              customers worldwide.
            </p>
          </div>

          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: 'Active Vendors', value: '5,000+' },
                { label: 'Monthly Traffic', value: '2.5M+' },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="bg-white/5 backdrop-blur-sm p-4 rounded-2xl border border-white/10"
                >
                  <p className="text-gray-400 text-[10px] font-black uppercase tracking-widest leading-none mb-1">
                    {stat.label}
                  </p>
                  <p className="text-white text-xl font-black">{stat.value}</p>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-4">
              {['Smart Inventory', 'Secure Payments', 'Advanced Analytics'].map((feature) => (
                <div
                  key={feature}
                  className="flex items-center gap-2 text-white/70 text-xs font-bold bg-white/5 px-3 py-1.5 rounded-full border border-white/10"
                >
                  <CheckCircle2 size={14} className="text-emerald-400" />
                  {feature}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Subtle decorative elements */}
        <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-white/5 blur-[100px] pointer-events-none" />
        <div className="absolute bottom-[5%] left-[5%] w-[30%] h-[30%] rounded-full bg-emerald-500/10 blur-[80px] pointer-events-none" />
      </div>

      {/* Right Side: Login Form */}
      <div className="flex-1 flex items-center justify-center p-8 lg:p-12 bg-[#fafafa]">
        <div className="w-full max-w-md space-y-8 animate-in fade-in slide-in-from-right-4 duration-700">
          <div className="text-center md:text-left">
            <div className="md:hidden flex justify-center mb-8">
              <img src={logo} alt="Codeedex" className="w-12 h-12 object-contain" />
            </div>
            <h2 className="text-3xl font-black text-gray-900 tracking-tight mb-2 uppercase">
              Vendor Login
            </h2>
            <p className="text-gray-500 font-medium tracking-tight">
              Access your merchant dashboard and manage your store
            </p>
          </div>

          <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-6">
            <div className="space-y-2">
              <Label
                htmlFor="email"
                className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1"
              >
                Email Address
              </Label>
              <div className="relative group/input">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within/input:text-gray-900 transition-colors duration-200">
                  <Mail className="w-4 h-4" />
                </div>
                <Input
                  id="email"
                  type="email"
                  placeholder="name@company.com"
                  {...register('email')}
                  className={`w-full pl-12 pr-4 h-14 bg-white border ${
                    errors.email ? 'border-red-500 ring-4 ring-red-500/5' : 'border-gray-100'
                  } rounded-2xl focus:ring-4 ${
                    errors.email
                      ? 'focus:ring-red-500/10 focus:border-red-500'
                      : 'focus:ring-gray-900/5 focus:border-gray-900'
                  } transition-all duration-200 text-sm font-bold outline-none shadow-sm`}
                />
              </div>
              {errors.email && (
                <div className="flex items-center gap-1.5 text-red-500 text-[10px] font-bold uppercase tracking-widest ml-1 animate-in fade-in slide-in-from-top-1">
                  <AlertCircle size={12} />
                  {errors.email.message}
                </div>
              )}
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between ml-1">
                <Label
                  htmlFor="password"
                  className="text-[10px] font-black text-gray-400 uppercase tracking-widest"
                >
                  Password
                </Label>
                <button
                  type="button"
                  className="text-[10px] font-black text-gray-400 hover:text-gray-900 uppercase tracking-widest transition-colors"
                >
                  Forgot password?
                </button>
              </div>
              <div className="relative group/input">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within/input:text-gray-900 transition-colors duration-200">
                  <Lock className="w-4 h-4" />
                </div>
                <Input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••••••"
                  {...register('password')}
                  className={`w-full pl-12 pr-12 h-14 bg-white border ${
                    errors.password ? 'border-red-500 ring-4 ring-red-500/5' : 'border-gray-100'
                  } rounded-2xl focus:ring-4 ${
                    errors.password
                      ? 'focus:ring-red-500/10 focus:border-red-500'
                      : 'focus:ring-gray-900/5 focus:border-gray-900'
                  } transition-all duration-200 text-sm font-bold outline-none shadow-sm`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-900 transition-colors p-1"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {errors.password && (
                <div className="flex items-center gap-1.5 text-red-500 text-[10px] font-bold uppercase tracking-widest ml-1 animate-in fade-in slide-in-from-top-1">
                  <AlertCircle size={12} />
                  {errors.password.message}
                </div>
              )}
            </div>

            <div className="flex items-center gap-2 px-1">
              <input
                type="checkbox"
                id="remember"
                className="w-4 h-4 rounded-md border-gray-200 text-gray-900 focus:ring-gray-900/10 cursor-pointer"
              />
              <label
                htmlFor="remember"
                className="text-[11px] font-bold text-gray-500 uppercase tracking-widest cursor-pointer"
              >
                Remember this device
              </label>
            </div>

            <Button
              type="submit"
              className="w-full h-14 bg-gray-900 hover:bg-black text-white font-black rounded-2xl shadow-xl shadow-gray-900/10 hover:shadow-gray-900/20 transition-all duration-300 active:scale-[0.98] mt-2 relative overflow-hidden group/btn uppercase tracking-widest text-xs"
              disabled={isLoading}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover/btn:translate-x-full transition-transform duration-1000" />
              {isLoading ? (
                <div className="flex items-center justify-center">
                  <Loader2 className="w-4 h-4 mr-3 animate-spin" />
                  Authenticating...
                </div>
              ) : (
                'Sign In'
              )}
            </Button>
          </form>

          <footer className="pt-8 text-center md:text-left border-t border-gray-100">
            <p className="text-[10px] font-black tracking-widest text-gray-400 uppercase">
              © {new Date().getFullYear()} Codeedex Ecommerce Infrastructure
            </p>
          </footer>
        </div>
      </div>
    </div>
  )
}
