import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { PageWrapper } from "../components/layout/PageWrapper";
import { GlitchText } from "../components/ui/GlitchText";
import { NeonButton } from "../components/ui/NeonButton";
import { TypewriterText } from "../components/ui/TypewriterText";
import { getSecret } from "../lib/api";
import type { SecretPage } from "../lib/clue-types";

export const Route = createFileRoute("/secret/$code")({
  component: Secret,
});

function Secret() {
  const { code } = Route.useParams();
  const [data, setData] = useState<SecretPage | null>(null);

  useEffect(() => {
    getSecret(code).then(setData);
  }, [code]);

  if (!data) {
    return (
      <PageWrapper>
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-[var(--text-muted)]">
          // accessing hidden file…
        </p>
      </PageWrapper>
    );
  }

  if (!data.valid) {
    return (
      <PageWrapper>
        <div className="mt-10 terminal danger">
          <div>&gt; access denied. this file does not exist.</div>
        </div>
      </PageWrapper>
    );
  }

  return (
    <PageWrapper>
      <div className="flex flex-1 flex-col justify-center">
        <p className="font-accent text-xs uppercase tracking-[0.5em] text-[var(--accent-warm)]">
          // classified · {code}
        </p>
        <GlitchText
          text="YOU WEREN'T SUPPOSED TO FIND THIS."
          intensity="medium"
          className="mt-3 text-2xl leading-tight sm:text-3xl"
        />

        <div className="mt-8 border-2 border-[var(--accent)] bg-[var(--surface)] p-5 shadow-[0_0_30px_rgba(232,255,71,0.25)]">
          <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-[var(--accent)]">
            // achievement
          </p>
          <p className="mt-2 font-display text-xl font-bold uppercase text-[var(--text)]">
            {data.achievement_name}
          </p>
        </div>

        {data.secret_fragment && (
          <div className="mt-6 border-l-2 border-[var(--accent-warm)] bg-[var(--surface-2)] px-4 py-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-[var(--accent-warm)]">
              // fragment
            </p>
            <div className="mt-2 font-mono text-sm italic text-[var(--text)]">
              <TypewriterText text={data.secret_fragment} speed={28} />
            </div>
          </div>
        )}
      </div>

      <NeonButton onClick={() => (window.location.href = "/")} variant="ghost" className="mt-8">
        keep moving
      </NeonButton>
    </PageWrapper>
  );
}
