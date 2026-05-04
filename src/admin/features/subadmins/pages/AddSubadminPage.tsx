import { useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Save, ArrowLeft, Shield, Lock, Mail, User } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { toast } from 'sonner'
import { useForm } from 'react-hook-form'

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

type FormValues = {
  name: string
  email: string
  role: string
  password: string
  confirmPassword: string
}

export default function AddSubadminPage() {
  const navigate = useNavigate()
  const { id } = useParams()
  const isEdit = !!id

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    defaultValues: {
      name: '',
      email: '',
      role: '',
      password: '',
      confirmPassword: '',
    },
  })

  // Mock data fetching for edit mode
  useEffect(() => {
    if (isEdit) {
      // In a real app, this would be fetched from an API
      reset({
        name: 'John Doe', // Mocked data
        email: 'john.doe@example.com',
        role: 'Manager',
        password: '',
        confirmPassword: '',
      })
    }
  }, [isEdit, reset])

  const role = watch('role')

  const onSubmit = (data: FormValues) => {
    if (data.password !== data.confirmPassword) {
      toast.error('Passwords do not match')
      return
    }

    // In a real app, we would call a mutation here
    console.log('Subadmin Data:', data)
    toast.success(`Subadmin ${isEdit ? 'updated' : 'created'} successfully`)
    navigate('/admin/subadmins')
  }

  return (
    <div className="mx-auto space-y-8 animate-in fade-in duration-500 max-w-5xl">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate('/admin/subadmins')}
            className="rounded-xl hover:bg-gray-100 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-gray-900">
              {isEdit ? 'Edit Subadmin' : 'Add New Subadmin'}
            </h1>
            <p className="text-gray-500 font-medium mt-1">
              {isEdit
                ? 'Update subadmin permissions and account details'
                : 'Create a new administrative account with specific roles'}
            </p>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <Card className="rounded-3xl border-0 shadow-[0_20px_50px_rgba(0,0,0,0.04)] bg-white/80 backdrop-blur-xl overflow-hidden">
              <CardHeader className="border-b border-gray-50">
                <CardTitle className="text-lg font-bold">General Information</CardTitle>
                <CardDescription>Enter the subadmin's personal details</CardDescription>
              </CardHeader>
              <CardContent className="pt-6 space-y-6">
                <div className="space-y-2.5">
                  <Label htmlFor="name" className="text-sm font-semibold text-gray-700 ml-1">
                    Full Name
                  </Label>
                  <div className="relative">
                    <User
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
                      size={18}
                    />
                    <Input
                      id="name"
                      {...register('name', { required: 'Name is required' })}
                      placeholder="e.g. John Doe"
                      className="pl-11 h-12 bg-gray-50/50 border-gray-200 rounded-xl focus:bg-white focus:ring-4 focus:ring-gray-900/5 transition-all"
                    />
                  </div>
                  {errors.name && (
                    <span className="text-red-500 text-xs ml-1">{errors.name.message}</span>
                  )}
                </div>

                <div className="space-y-2.5">
                  <Label htmlFor="email" className="text-sm font-semibold text-gray-700 ml-1">
                    Email Address
                  </Label>
                  <div className="relative">
                    <Mail
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
                      size={18}
                    />
                    <Input
                      id="email"
                      type="email"
                      {...register('email', {
                        required: 'Email is required',
                        pattern: {
                          value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                          message: 'Invalid email address',
                        },
                      })}
                      placeholder="john@example.com"
                      className="pl-11 h-12 bg-gray-50/50 border-gray-200 rounded-xl focus:bg-white focus:ring-4 focus:ring-gray-900/5 transition-all"
                    />
                  </div>
                  {errors.email && (
                    <span className="text-red-500 text-xs ml-1">{errors.email.message}</span>
                  )}
                </div>

                <div className="space-y-2.5">
                  <Label htmlFor="role" className="text-sm font-semibold text-gray-700 ml-1">
                    Assign Role
                  </Label>
                  <Select value={role} onValueChange={(val) => setValue('role', val)}>
                    <SelectTrigger
                      id="role"
                      className="h-12 bg-gray-50/50 border-gray-200 rounded-xl focus:bg-white focus:ring-4 focus:ring-gray-900/5 transition-all"
                    >
                      <div className="flex items-center gap-2">
                        <Shield className="text-gray-400" size={18} />
                        <SelectValue placeholder="Select a role" />
                      </div>
                    </SelectTrigger>
                    <SelectContent className="rounded-xl border-gray-100 shadow-xl">
                      <SelectItem value="Manager">Manager</SelectItem>
                      <SelectItem value="Editor">Editor</SelectItem>
                      <SelectItem value="Support">Support</SelectItem>
                      <SelectItem value="Analyst">Analyst</SelectItem>
                    </SelectContent>
                  </Select>
                  {errors.role && (
                    <span className="text-red-500 text-xs ml-1">Role is required</span>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-8">
            <Card className="rounded-3xl border-0 shadow-[0_20px_50px_rgba(0,0,0,0.04)] bg-white/80 backdrop-blur-xl overflow-hidden">
              <CardHeader className="border-b border-gray-50">
                <CardTitle className="text-lg font-bold">Security</CardTitle>
                <CardDescription>
                  {isEdit
                    ? 'Update password (leave blank to keep current)'
                    : 'Set account credentials'}
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-6 space-y-6">
                <div className="space-y-2.5">
                  <Label htmlFor="password" className="text-sm font-semibold text-gray-700 ml-1">
                    {isEdit ? 'New Password' : 'Password'}
                  </Label>
                  <div className="relative">
                    <Lock
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
                      size={18}
                    />
                    <Input
                      id="password"
                      type="password"
                      {...register('password', {
                        required: !isEdit && 'Password is required',
                        minLength: { value: 6, message: 'Min 6 characters' },
                      })}
                      placeholder="••••••••"
                      className="pl-11 h-12 bg-gray-50/50 border-gray-200 rounded-xl focus:bg-white focus:ring-4 focus:ring-gray-900/5 transition-all"
                    />
                  </div>
                  {errors.password && (
                    <span className="text-red-500 text-xs ml-1">{errors.password.message}</span>
                  )}
                </div>

                <div className="space-y-2.5">
                  <Label
                    htmlFor="confirmPassword"
                    className="text-sm font-semibold text-gray-700 ml-1"
                  >
                    Confirm {isEdit ? 'New' : ''} Password
                  </Label>
                  <div className="relative">
                    <Lock
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
                      size={18}
                    />
                    <Input
                      id="confirmPassword"
                      type="password"
                      {...register('confirmPassword', {
                        required: watch('password') ? 'Please confirm password' : false,
                      })}
                      placeholder="••••••••"
                      className="pl-11 h-12 bg-gray-50/50 border-gray-200 rounded-xl focus:bg-white focus:ring-4 focus:ring-gray-900/5 transition-all"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex items-center justify-between bg-white p-4 rounded-2xl border border-gray-100 shadow-sm">
          <Button
            type="button"
            variant="ghost"
            onClick={() => navigate('/admin/subadmins')}
            className="h-12 px-8 rounded-xl font-bold text-gray-500 hover:bg-gray-100 transition-all"
          >
            Cancel
          </Button>
          <Button
            type="submit"
            className="h-12 px-8 bg-gray-900 hover:bg-black text-white font-bold rounded-xl shadow-lg transition-all active:scale-[0.98] flex items-center gap-2"
          >
            <Save className="w-4 h-4" />
            {isEdit ? 'Update Subadmin' : 'Create Subadmin'}
          </Button>
        </div>
      </form>
    </div>
  )
}
