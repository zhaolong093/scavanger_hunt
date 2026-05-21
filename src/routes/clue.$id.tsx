import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { z } from "zod";
import { PageWrapper } from "../components/layout/PageWrapper";
import { ClueCard } from "../components/ui/ClueCard";
import { HintReveal } from "../components/ui/HintReveal";
import { NeonButton } from "../components/ui/NeonButton";
import { ProgressDots } from "../components/ui/ProgressDots";
import { ScanConfirm } from "../components/ui/ScanConfirm";
import { useClue } from "../hooks/useClue";
import { recordClueCompleted, unlockClue } from "../lib/api";
import { TOTAL_CLUES } from "../lib/mock-clues";

const searchSchema = z.object({
  scan: z.string().optional(),
});

export const Route = createFileRoute("/clue/$id")({
  component: CluePage,
  validateSearch: searchSchema,
});

function CluePage() {
  const { id } = Route.useParams();
  const search = Route.useSearch();
  const navigate = useNavigate();
  const clueId = useMemo(() => Number(id), [id]);

  const { data: clue, isLoading } = useClue(clueId);

  const [showScan, setShowScan] = useState(Boolean(search.scan));
  const [unlocked, setUnlocked] = useState(!search.scan);
  const [unlocking, setUnlocking] = useState(false);
  const [shake, setShake] = useState(false);

  useEffect(() => {
    // Once scan ripple completes, content is "unlocked" for the user
    if (!search.scan) setUnlocked(true);
  }, [search.scan]);

  if (Number.isNaN(clueId) || clueId < 1) {
    return (
      <PageWrapper>
        <CorruptedSignal onShake={() => setShake(true)} shake={shake} />
      </PageWrapper>
    );
  }

  async function handleFound() {
    if (!clue) return;
    setUnlocking(true);
    recordClueCompleted(clue.id);
    const res = await unlockClue(clue.id);
    setTimeout(() => {
      if (res.next_clue_id === "final") {
        navigate({ to: "/final" });
      } else {
        navigate({ to: "/clue/$id", params: { id: String(res.next_clue_id) } });
      }
    }, 600);
  }

  return (
    <PageWrapper>
      {showScan && <ScanConfirm onDone={() => setShowScan(false)} />}

      {/* Top bar */}
      <div className="flex items-center justify-between">
        <div className="font-mono text-[11px] uppercase tracking-[0.3em] text-[var(--text-muted)]">
          ◈ clue {String(clueId).padStart(2, "0")} / {String(TOTAL_CLUES).padStart(2, "0")}
        </div>
        <ProgressDots total={TOTAL_CLUES} current={clueId} />
      </div>

      <div className="my-6 h-px w-full bg-[var(--border)]" />

      {/* Body */}
      <div className={`flex-1 ${shake ? "shake" : ""}`}>
        {isLoading || !clue ? (
          <LoadingState />
        ) : (
          <div className="space-y-6">
            <ClueCard clue={clue} />
            <HintReveal hint={clue.location_hint} />
          </div>
        )}
      </div>

      {/* Footer instruction + CTA */}
      <div className="mt-8 space-y-4">
        <div className="border-t border-dashed border-[var(--border)] pt-4 text-center font-mono text-xs uppercase tracking-[0.25em] text-[var(--text-muted)]">
          scan qr at location to unlock next clue
        </div>
        {unlocked && (
          <NeonButton onClick={handleFound} loading={unlocking}>
            {clueId >= TOTAL_CLUES ? "I FOUND IT — FINAL →" : "I FOUND IT →"}
          </NeonButton>
        )}
      </div>
    </PageWrapper>
  );
}

function LoadingState() {
  return (
    <div className="space-y-4">
      <div className="h-10 w-2/3 animate-pulse bg-[var(--surface-2)]" />
      <div className="h-28 w-full animate-pulse bg-[var(--surface)]" />
      <p className="font-mono text-xs uppercase tracking-[0.3em] text-[var(--text-muted)]">
        // decrypting transmission…
      </p>
    </div>
  );
}

function CorruptedSignal({ onShake, shake }: { onShake: () => void; shake: boolean }) {
  useEffect(() => {
    onShake();
    const t = setTimeout(onShake, 1500);
    return () => clearTimeout(t);
  }, [onShake]);
  return (
    <div className={`mt-10 ${shake ? "shake" : ""}`}>
      <div className="terminal danger">
        <div>&gt; ERROR_404: signal corrupted</div>
        <div>&gt; this transmission has been lost.</div>
        <div>&gt; keep moving.</div>
      </div>
    </div>
  );
}
