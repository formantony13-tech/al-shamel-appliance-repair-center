import { Component, type ErrorInfo, type ReactNode } from 'react';
import { Phone, RefreshCw, AlertTriangle } from 'lucide-react';
import { CENTER_NAME, DISPLAY_PHONE_1, PHONE_NUMBER_1 } from '../config';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

export class ErrorBoundary extends Component<Props, State> {
  declare readonly props: Readonly<Props>;
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('Unhandled UI error:', error, info);
  }

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }
    return (
      <div className="min-h-screen bg-[#f5f8fa] flex items-center justify-center p-4 text-right" dir="rtl">
        <div className="max-w-md w-full rounded-3xl bg-white border border-slate-200 p-7 text-center shadow-lg">
          <div className="w-14 h-14 rounded-2xl bg-amber-100 text-[#d97706] flex items-center justify-center mx-auto mb-4">
            <AlertTriangle className="w-7 h-7" aria-hidden="true" />
          </div>
          <h1 className="text-xl font-black text-[#123b4a] mb-2">حصل خطأ مؤقت في الصفحة</h1>
          <p className="text-sm text-slate-600 font-semibold mb-6 leading-relaxed">
            جرّب تعيد تحميل الصفحة. ولو مستعجل على صيانة جهازك في {CENTER_NAME}، كلمنا مباشرة.
          </p>
          <div className="flex flex-col sm:flex-row gap-2.5 justify-center">
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#123b4a] text-white text-sm font-black hover:bg-[#174c5d] transition"
            >
              <RefreshCw className="w-4 h-4" />
              إعادة تحميل الصفحة
            </button>
            <a
              href={`tel:+${PHONE_NUMBER_1}`}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#d97706] text-white text-sm font-black hover:bg-[#b45309] transition"
            >
              <Phone className="w-4 h-4" />
              <span dir="ltr" className="font-mono">{DISPLAY_PHONE_1}</span>
            </a>
          </div>
        </div>
      </div>
    );
  }
}
