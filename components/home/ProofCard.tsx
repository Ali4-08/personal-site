// components/home/ProofCard.tsx

import Link from "next/link";


export function ProofCard() {
  return (
    <div className="rounded-lg border border-border bg-surface p-5 shadow-sm">

      <p className="text-xs text-muted text-center">نتایج جستجوی واقعی · ثبت‌ شده در ۱۴۰۴/۱۰/۰۵</p>
      
      <div className="flex flex-col md:flex-row items-center justify-between gap-6 md:gap-8 mt-4">

        {/* تاک سرویس */}
        <div className="space-y-4">
          <div>
            <p className="text-sm text-muted">عبارت کلیدی</p>
            <p className="text-base font-medium text-text">تعمیر پکیج در فولادشهر</p>
          </div>
        
          <div className="flex items-center gap-3">
            <div className="text-center">
              <p className="text-sm text-muted">رتبه فعلی</p>
              <p className="text-2xl font-bold text-accent">۲</p>
            </div>
            <div className="h-8 w-px bg-border" />
            <div className="text-center">
              <p className="text-sm text-muted">صفحه</p>
              <p className="text-2xl font-bold text-accent">۱</p>
            </div>
          </div>
        
          <div>
            <p className="text-sm text-muted">سایت</p>
            <Link
            href={"/projects/taak-service"} 
              className="text-sm font-medium text-accent">
              taakservice.com
            </Link>
          </div>
        </div>

        {/* فولاد سرویس */}
        <div className="space-y-4">
          <div>
            <p className="text-sm text-muted">عبارت کلیدی</p>
            <p className="text-base font-medium text-text">تعمیر جاروبرقی در فولادشهر</p>
          </div>
        
          <div className="flex items-center gap-3">
            <div className="text-center">
              <p className="text-sm text-muted">رتبه فعلی</p>
              <p className="text-2xl font-bold text-accent">۱</p>
            </div>
            <div className="h-8 w-px bg-border" />
            <div className="text-center">
              <p className="text-sm text-muted">صفحه</p>
              <p className="text-2xl font-bold text-accent">۱</p>
            </div>
          </div>
        
          <div>
            <p className="text-sm text-muted">سایت</p>
            <Link
            href={"/projects/foolad-service"} 
              className="text-sm font-medium text-accent">
                fooladservice.com
              </Link>
          </div>
        </div>

      </div>      
    </div>
  );
}