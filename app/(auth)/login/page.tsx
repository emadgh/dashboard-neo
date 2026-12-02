import type { Metadata } from 'next';
import { AuthForm } from '@/components/auth/auth-form';
export const metadata:Metadata={title:'ورود | نقره'};
export default function Login(){return <AuthForm mode="login"/>}
