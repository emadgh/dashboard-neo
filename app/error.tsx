'use client';
import {ErrorScreen} from '@/components/dashboard/error-screen';
export default function ErrorPage({reset}:{error:Error;reset:()=>void}){return <ErrorScreen code="500" title="خطای سیستمی" description="مشکلی در نمایش صفحه رخ داده است." retry={reset}/>}
