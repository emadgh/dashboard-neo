'use client';
export function SkipLink(){return <a className="neo-skip-link" href="#main-content" onClick={e=>{const target=document.getElementById('main-content');if(target){e.preventDefault();target.focus();target.scrollIntoView({block:'start'})}}}>رفتن به محتوای اصلی</a>}
