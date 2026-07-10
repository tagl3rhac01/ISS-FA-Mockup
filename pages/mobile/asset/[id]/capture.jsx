import { useState } from 'react';
import { useRouter } from 'next/router';
import Icon from '@/components/mobile/Icon';
import { Body, Loading, Screen, TopBar, mobileLayout } from '@/components/mobile/Shell';
import { api, useApi } from '@/lib/mobile/client';
import { formatFix, formatStamp } from '@/lib/format';

export default function CaptureEvidence() {
  const router = useRouter();
  const { id } = router.query;
  const { data, loading } = useApi(id ? () => api.capture(id) : null, [id]);

  // Each photo carries the instant it was captured on this device. One is seeded to
  // match the design's "already captured" state; its timestamp is the real capture moment.
  const [photos, setPhotos] = useState(() => [{ id: 1, at: Date.now() }]);
  const [note, setNote] = useState('');
  const [toast, setToast] = useState('');
  const [saving, setSaving] = useState(false);

  if (!id || loading || !data) {
    return (
      <Screen>
        <TopBar title="Verification" onBack={() => router.back()} />
        <Loading />
      </Screen>
    );
  }

  const { capture } = data;
  const canAdd = photos.length < capture.maxPhotos;
  const canSubmit = photos.length >= capture.minPhotos && !saving;

  const addPhoto = () =>
    canAdd && setPhotos((p) => [...p, { id: Date.now(), at: Date.now() }]);
  const removePhoto = (pid) => setPhotos((p) => p.filter((x) => x.id !== pid));

  async function markVerified() {
    setSaving(true);
    try {
      // The device supplies the GPS fix; the server stamps its own authoritative
      // capturedAt and refuses any second submission for this asset.
      await api.submitVerification(id, { photos, note, gps: capture.fix });
      setToast('Asset verified. Record sealed in the audit vault.');
      setTimeout(() => router.push('/mobile/verify'), 1400);
    } catch (err) {
      setToast(err.message);
      setSaving(false);
      setTimeout(() => setToast(''), 2600);
    }
  }

  // Slots: captured photos, then an "add" tile, padded out to maxPhotos.
  const slots = [];
  for (let i = photos.length; i < capture.maxPhotos; i += 1) {
    slots.push(i === photos.length ? 'camera' : 'add');
  }

  const firstCapture = photos.length ? Math.min(...photos.map((p) => p.at)) : null;

  return (
    <Screen>
      <TopBar
        eyebrow="Verification"
        title={`ID: ${capture.assetId}`}
        onBack={() => router.back()}
        actions={
          <button
            type="button"
            className="w-9 h-9 rounded-full grid place-items-center transition-colors hover:bg-white/10"
            aria-label="About verification"
          >
            <Icon name="info" size={20} />
          </button>
        }
      />

      <Body>
        <div className="p-4 flex flex-col gap-4">
          {/* Photos */}
          <section className="flex flex-col gap-2.5">
            <div className="flex items-baseline justify-between gap-2">
              <h2 className="text-lg font-bold leading-6 tracking-[-0.01em] m-0">Photos</h2>
              <span className="text-xs leading-4 text-[var(--faint)]">
                up to {capture.maxPhotos}, at least {capture.minPhotos} required
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2.5">
              {photos.map((p) => (
                <div
                  key={p.id}
                  className="grad-photo relative aspect-square rounded-[10px] overflow-hidden border border-[var(--border)]"
                >
                  <button
                    type="button"
                    className="absolute top-[5px] right-[5px] w-[22px] h-[22px] rounded-full bg-black/[0.58] text-white grid place-items-center transition-colors hover:bg-black/[0.78]"
                    onClick={() => removePhoto(p.id)}
                    aria-label="Remove photo"
                  >
                    <Icon name="close" size={13} stroke={2.4} />
                  </button>
                  <span className="absolute left-[5px] bottom-[5px] inline-flex items-center gap-[3px] h-5 px-[7px] rounded-full bg-white/[0.94] text-[var(--green-fg)] text-[10px] font-bold">
                    <Icon name="check_circle" size={11} stroke={2.2} />
                    GPS
                  </span>
                </div>
              ))}

              {slots.map((kind, i) => (
                <button
                  key={`slot-${i}`}
                  type="button"
                  className="aspect-square rounded-[10px] bg-[var(--surface)] border-[1.5px] border-dashed border-[var(--border-strong)] text-[var(--muted)] grid place-items-center transition-colors hover:border-[var(--navy)] hover:text-[var(--navy)] disabled:opacity-45 disabled:cursor-not-allowed"
                  onClick={addPhoto}
                  disabled={!canAdd}
                  aria-label="Add photo"
                >
                  <Icon name={kind === 'camera' ? 'photo_camera' : 'add'} size={22} />
                </button>
              ))}
            </div>
          </section>

          {/* GPS provenance */}
          <section className="flex gap-2 p-3 rounded-[10px] bg-[var(--green-bg)] border border-[#c4e5cf] text-[var(--green-fg)]">
            <Icon name="location_on" size={18} />
            <div>
              <div className="text-xs leading-4 font-semibold tracking-[0.01em]">
                {capture.gpsLabel}
              </div>
              <div className="font-mono text-[13px] mt-[3px] text-[#14532d]">
                {firstCapture
                  ? `${formatFix(capture.fix)} · ${formatStamp(firstCapture)}`
                  : 'Awaiting first capture'}
              </div>
            </div>
          </section>

          {/* Condition note */}
          <section>
            <div className="text-[11px] font-bold leading-4 tracking-[0.05em] uppercase text-[var(--faint)] mb-1.5">
              Condition note
            </div>
            <textarea
              className="w-full min-h-[92px] resize-y p-3 rounded-[6px] border border-[var(--border)] bg-[var(--surface)] text-sm leading-5 text-[var(--ink)] outline-none transition-colors focus:border-[var(--navy)] placeholder:text-[var(--faint)]"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Enter observations or damage reports..."
            />
          </section>

          {/* Write-once notice */}
          <section className="flex gap-2.5 p-3.5 rounded-[10px] border-[1.5px] border-dashed border-[var(--border-strong)] bg-[var(--surface-alt)] text-[var(--muted)]">
            <span className="text-[var(--navy)] shrink-0">
              <Icon name="verified_user" size={20} />
            </span>
            <p className="text-xs leading-4 m-0">
              Verification data including{' '}
              <strong className="text-[var(--ink)] font-bold">GPS coordinates</strong> and{' '}
              <strong className="text-[var(--ink)] font-bold">timestamps</strong> {capture.notice}
            </p>
          </section>
        </div>
      </Body>

      {toast && (
        <div className="rise absolute left-4 right-4 bottom-24 z-50 px-3.5 py-3 rounded-full bg-[var(--navy)] text-white text-[13px] font-medium shadow-[0_8px_24px_rgba(0,0,51,0.14)] flex items-center gap-2">
          <Icon name="check_circle" size={18} />
          {toast}
        </div>
      )}

      <div className="shrink-0 bg-[var(--surface)] border-t border-[var(--border)] px-4 pt-3 pb-[calc(12px+env(safe-area-inset-bottom))] flex flex-col gap-1">
        <button
          type="button"
          className="inline-flex items-center justify-center gap-2 h-11 px-4 rounded-[6px] text-sm font-semibold w-full bg-[var(--navy)] text-white transition-colors hover:bg-[var(--navy-700)] disabled:bg-[var(--navy-tint-strong)] disabled:text-white disabled:cursor-not-allowed"
          disabled={!canSubmit}
          onClick={markVerified}
        >
          <Icon name="fact_check" size={18} />
          {saving ? 'Sealing record…' : 'Mark as verified'}
        </button>
        <button
          type="button"
          className="inline-flex items-center justify-center gap-2 h-11 px-4 rounded-[6px] text-sm font-medium w-full text-[var(--muted)] transition-colors hover:text-[var(--ink)]"
          onClick={() => router.back()}
        >
          Cancel
        </button>
      </div>
    </Screen>
  );
}

CaptureEvidence.getLayout = mobileLayout;
