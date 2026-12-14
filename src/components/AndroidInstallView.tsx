import React, { useState } from 'react';
import {
  Check,
  CheckCircle2,
  Copy,
  Download,
  MonitorSmartphone,
  Moon,
  Smartphone,
  Sun,
} from 'lucide-react';
import { useOnlineStatus } from '../hooks/useOnlineStatus';
import { usePWAInstall } from '../hooks/usePWAInstall';

export type ThemeMode = 'system' | 'light' | 'dark';

interface AndroidInstallViewProps {
  themeMode: ThemeMode;
  onChangeTheme: (mode: ThemeMode) => void;
  totalAnswered: number;
  totalQuestions: number;
}

export const AndroidInstallView: React.FC<AndroidInstallViewProps> = ({
  themeMode,
  onChangeTheme,
  totalAnswered,
  totalQuestions,
}) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const isOnline = useOnlineStatus();
  const [downloading, setDownloading] = useState<'app' | 'project' | null>(null);
  const [downloadStatus, setDownloadStatus] = useState<string | null>(null);
  const [copiedKey, setCopiedKey] = useState<'app' | 'project' | null>(null);

  const handleDownloadZip = async (kind: 'app' | 'project') => {
    if (downloading) return;
    const filename =
      kind === 'project' ? 'english-2nd-paper-project.zip' : 'english-2nd-paper-app.zip';
    setDownloading(kind);
    setDownloadStatus(null);
    try {
      const res = await fetch(`/${filename}?t=${Date.now()}`, {
        cache: 'no-store',
      });
      if (!res.ok) {
        throw new Error('Could not fetch zip file');
      }
      const buffer = await res.arrayBuffer();
      const bytes = new Uint8Array(buffer);
      if (bytes.length < 4 || bytes[0] !== 0x50 || bytes[1] !== 0x4b) {
        throw new Error('Invalid zip archive response');
      }
      const blob = new Blob([buffer], { type: 'application/zip' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 4000);
      setDownloadStatus(`Download started (${filename}).`);
    } catch {
      setDownloadStatus(
        `If preview blocks downloads, tap Copy Link and open /${filename} directly in Chrome.`
      );
    } finally {
      setDownloading(null);
    }
  };

  const handleCopyZipLink = async (kind: 'app' | 'project') => {
    const filename =
      kind === 'project' ? 'english-2nd-paper-project.zip' : 'english-2nd-paper-app.zip';
    const zipUrl = `${window.location.origin}/${filename}`;
    try {
      await navigator.clipboard.writeText(zipUrl);
      setCopiedKey(kind);
      window.setTimeout(() => setCopiedKey(null), 2500);
    } catch {
      setDownloadStatus(zipUrl);
    }
  };

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 lg:py-10">
      <div className="max-w-2xl">
        <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
          Mobile App &amp; Settings
        </p>
        <h1 className="mt-1.5 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-slate-100 [text-wrap:balance]">
          Install on Android &amp; Offline Settings
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          Build a 100% standalone offline Android .apk on your phone via GitHub Actions, or install
          directly from Chrome.
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Card 1: 100% Offline Standalone APK via GitHub Actions (No Website Needed) */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-[#3f5efb] dark:bg-slate-800 dark:text-[#7f94ff]">
              <Smartphone className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                100% Offline APK (Phone Only, Free)
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Bundles everything inside the APK with zero website dependency
              </p>
            </div>
          </div>

          <ol className="mt-5 space-y-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            <li>1. Tap Download Project (.zip) below and extract it on your phone.</li>
            <li>
              2. Create a free repo on{' '}
              <span className="font-semibold text-slate-900 dark:text-slate-100">github.com</span>{' '}
              and upload all extracted files (including{' '}
              <span className="font-semibold">.github/workflows/build-apk.yml</span>).
            </li>
            <li>
              3. Open your repo&apos;s{' '}
              <span className="font-semibold text-slate-900 dark:text-slate-100">Actions</span> tab
              — GitHub builds the offline APK automatically in ~2 minutes.
            </li>
            <li>
              4. Download <span className="font-semibold">English-2nd-Paper-APK</span> from the
              completed run and install the .apk on your phone.
            </li>
          </ol>

          <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
            <button
              type="button"
              onClick={() => handleDownloadZip('project')}
              disabled={downloading !== null}
              className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#3f5efb] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#324de0] active:scale-[0.98] disabled:opacity-50"
            >
              <Download className="h-4 w-4 shrink-0" />
              <span>
                {downloading === 'project' ? 'Preparing Project...' : 'Download Project (.zip)'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => handleCopyZipLink('project')}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50 active:scale-[0.98] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
            >
              {copiedKey === 'project' ? (
                <>
                  <Check className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                  <span>Copied Link</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4 shrink-0" />
                  <span>Copy Link</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Card 2: Direct Chrome Install / Static Bundle */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200">
              <MonitorSmartphone className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                Quick Browser Install &amp; Web Bundle
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Or export the pre-built HTML bundle for PC APK builders
              </p>
            </div>
          </div>

          <div className="mt-5 space-y-3 text-sm text-slate-600 dark:text-slate-300">
            {isInstalled ? (
              <div className="flex items-center gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 p-3.5 text-emerald-900 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-200">
                <CheckCircle2 className="h-5 w-5 shrink-0" />
                <span>Running in standalone app mode.</span>
              </div>
            ) : isInstallable ? (
              <button
                type="button"
                onClick={install}
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-slate-800 active:scale-[0.98] dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-slate-200"
              >
                <Download className="h-4 w-4 shrink-0" />
                <span>Install Directly via Browser</span>
              </button>
            ) : isIOS ? (
              <p>In Safari, tap Share then Add to Home Screen for standalone offline use.</p>
            ) : (
              <p>
                Open your app link in Android Chrome, tap the menu (three dots), and choose Add to
                Home screen → Install.
              </p>
            )}
          </div>

          <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
            <button
              type="button"
              onClick={() => handleDownloadZip('app')}
              disabled={downloading !== null}
              className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-900 transition-colors hover:bg-slate-50 active:scale-[0.98] disabled:opacity-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
            >
              <Download className="h-4 w-4 shrink-0" />
              <span>
                {downloading === 'app' ? 'Preparing Bundle...' : 'Download Web Bundle (.zip)'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => handleCopyZipLink('app')}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50 active:scale-[0.98] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
            >
              {copiedKey === 'app' ? (
                <>
                  <Check className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                  <span>Copied Link</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4 shrink-0" />
                  <span>Copy Link</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {downloadStatus && (
        <div className="mt-4 rounded-xl border border-slate-200 bg-white px-4 py-3 text-xs text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 break-all">
          {downloadStatus}
        </div>
      )}

      <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
              Appearance &amp; Local Storage
            </h2>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
              {totalAnswered} of {totalQuestions} answers saved on this device ·{' '}
              {isOnline ? 'Online' : 'Offline mode active'}
            </p>
          </div>

          <div
            className="inline-flex items-center gap-1 rounded-xl bg-slate-100 p-1 dark:bg-slate-800 self-start sm:self-auto"
            role="group"
            aria-label="Theme preference"
          >
            {(
              [
                { id: 'system', label: 'System', icon: MonitorSmartphone },
                { id: 'light', label: 'Light', icon: Sun },
                { id: 'dark', label: 'Dark', icon: Moon },
              ] as const
            ).map((opt) => {
              const Icon = opt.icon;
              const active = themeMode === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onChangeTheme(opt.id)}
                  className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-950 dark:text-white'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5 shrink-0" />
                  <span>{opt.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
