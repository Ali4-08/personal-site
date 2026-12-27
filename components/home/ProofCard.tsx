export function ProofCard() {
  return (
    <div className="rounded-lg border border-border bg-surface p-5 shadow-sm">
      <p className="text-xs text-muted">نتایج جستجوی واقعی · ثبت‌شده در ۱۴۰۴/۱۰/۰۵</p>
      
      <div className="mt-4 space-y-4">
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
          <p className="text-sm font-medium text-accent">taakservice.com</p>
        </div>
      </div>
    </div>
  );
}