/* Design direction: Editorial Signal Pulse — Arabic-first fallback page with the same ink/paper/coral hierarchy and a clear escape route. */
import { Home } from "lucide-react";
import { Link } from "wouter";

export default function NotFound() {
  return (
    <main className="not-found-page" dir="rtl">
      <div className="not-found-card">
        <p className="not-found-code" dir="ltr">404</p>
        <h1>هذه الصفحة<br />ليست على المسار.</h1>
        <p>يبدو أن الرابط تغيّر أو أن الصفحة لم تُجهّز بعد. عد إلى المسار الرئيسي للمتابعة.</p>
        <Link href="/" className="studio-button studio-button-primary"><Home size={17} /> العودة إلى الرئيسية</Link>
      </div>
    </main>
  );
}
