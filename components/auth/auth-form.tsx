'use client';
import {Field,FieldLabel,FieldError,FieldGroup} from '@/components/ui/field';
import {InputGroup,InputGroupInput,InputGroupAddon,InputGroupButton} from '@/components/ui/input-group';
import {Alert,AlertDescription} from '@/components/ui/alert';
import {useLocale} from '@/lib/i18n';
import { useState,type FormEvent,type ReactNode } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Eye,EyeOff,ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { SurfaceCard } from '@/components/dashboard/primitives';
import { PageHeader } from '@/components/dashboard/page-header';

export function AuthField({id,label,children,error}:{id:string;label:string;children:ReactNode;error?:string}){
 const {t,n,language,uiDir}=useLocale();
  return <Field className="auth-field" data-invalid={!!error}><FieldLabel htmlFor={id}>{t(label)}</FieldLabel>{children}{error&&<FieldError id={id+'-error'}>{t(error)}</FieldError>}</Field>
}
export function PasswordInput({id,value,onChange,autoComplete,error}:{id:string;value:string;onChange:(s:string)=>void;autoComplete:'current-password'|'new-password';error?:string}){
 const {t,n,language,uiDir}=useLocale();
  const [visible,setVisible]=useState(false);
  return <InputGroup className="min-h-11"><InputGroupInput id={id} dir="ltr" type={visible?'text':'password'} value={value} onChange={e=>onChange(e.target.value)} autoComplete={autoComplete} aria-invalid={!!error} aria-describedby={error?id+'-error':undefined} required minLength={8} maxLength={128} /><InputGroupAddon align="inline-end"><InputGroupButton type="button" variant="ghost" size="icon-sm" aria-label={t(visible?'پنهان کردن گذرواژه':'نمایش گذرواژه')} aria-pressed={visible} onClick={()=>setVisible(v=>!v)}>{visible?<EyeOff/>:<Eye/>}</InputGroupButton></InputGroupAddon></InputGroup>
}
type Mode='login'|'register';
type Errors=Partial<Record<'name'|'email'|'password'|'confirm',string>>;
export function AuthForm({mode}:{mode:Mode}){
 const {t,n,language,uiDir}=useLocale();
  const register=mode==='register';
  const router=useRouter();
  const [name,setName]=useState('');
  const [email,setEmail]=useState('');
  const [password,setPassword]=useState('');
  const [confirm,setConfirm]=useState('');
  const [errors,setErrors]=useState<Errors>({});
  const change=(key:keyof Errors,set:(s:string)=>void)=>(value:string)=>{set(value);setErrors(prev=>({...prev,[key]:undefined}))};
  const submit=(e:FormEvent<HTMLFormElement>)=>{
    e.preventDefault();
    const next:Errors={};
    if(register&&!name.trim())next.name='نام را وارد کنید.';
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))next.email='نشانی ایمیل معتبر وارد کنید.';
    if(password.length<8)next.password='حداقل ۸ نویسه وارد کنید.';
    if(register&&password!==confirm)next.confirm='تکرار گذرواژه یکسان نیست.';
    setErrors(next);
    if(Object.keys(next).length){requestAnimationFrame(()=>document.getElementById('auth-'+Object.keys(next)[0])?.focus());return}
    // Demo flow only: never store or transmit credentials.
    setPassword('');setConfirm('');router.replace('/');
  };
  return <SurfaceCard className="auth-card" contentClassName="auth-card-inner">
    <div className="auth-heading"><PageHeader title={register?'ایجاد حساب کاربری':'ورود به حساب کاربری'} description={register?'به محیط نمایشی نقره بپیوندید.':'برای ادامه، اطلاعات ورود نمونه را وارد کنید.'}/></div>
    <form noValidate onSubmit={submit}><FieldGroup className="auth-form">
      {register&&<AuthField id="auth-name" label={t("نام و نام خانوادگی")} error={errors.name}><Input id="auth-name" autoComplete="name" value={name} onChange={e=>change('name',setName)(e.target.value)} placeholder={t("نام شما")} required maxLength={100} aria-invalid={!!errors.name} aria-describedby={errors.name?'auth-name-error':undefined} className="auth-input"/></AuthField>}
      <AuthField id="auth-email" label={t("ایمیل")} error={errors.email}><Input id="auth-email" type="email" dir="ltr" autoComplete="email" value={email} onChange={e=>change('email',setEmail)(e.target.value)} placeholder="demo@example.com" required maxLength={254} aria-invalid={!!errors.email} aria-describedby={errors.email?'auth-email-error':undefined} className="auth-input"/></AuthField>
      <AuthField id="auth-password" label={t("گذرواژه نمونه")} error={errors.password}><PasswordInput id="auth-password" value={password} onChange={change('password',setPassword)} autoComplete={register?'new-password':'current-password'} error={errors.password}/></AuthField>
      {register&&<AuthField id="auth-confirm" label={t("تکرار گذرواژه")} error={errors.confirm}><PasswordInput id="auth-confirm" value={confirm} onChange={change('confirm',setConfirm)} autoComplete="new-password" error={errors.confirm}/></AuthField>}
      {!register&&<Link href="/forgot-password" className="text-sm underline underline-offset-4">{t("بازیابی گذرواژه")}</Link>}
      <Alert><AlertDescription>{t("این فرم صرفاً نمایشی است. از گذرواژه واقعی استفاده نکنید؛ اطلاعات ورود ذخیره یا ارسال نمی‌شوند.")}</AlertDescription></Alert>
      <Button type="submit" className="auth-submit rounded-full min-h-12 w-full">{t(register?'ثبت‌نام نمایشی':'ورود نمایشی')}<ArrowLeft size={17}/></Button>
      <p className="text-center text-sm text-muted-foreground">{t(register?'حساب دارید؟':'حساب ندارید؟')} <Link className="font-semibold text-foreground underline underline-offset-4" href={register?'/login':'/register'}>{t(register?'وارد شوید':'ثبت‌نام کنید')}</Link></p>
    </FieldGroup></form>
  </SurfaceCard>
}
