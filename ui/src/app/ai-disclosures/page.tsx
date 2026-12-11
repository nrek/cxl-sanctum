import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "AI Disclosures",
  description:
    "How AI was used to build SANCTUM, what humans own, and why no AI model runs inside the service.",
};

export default function AiDisclosuresPage() {
  return (
    <LegalPage title="AI Disclosures" effectiveDate="December 10, 2026">
      <p>
        SANCTUM is human-directed software. The humans at{" "}
        <strong>Craft and Logic, Inc.</strong> own the product decisions, the
        SSH access-management rules, the architecture, the security boundaries,
        and every release. AI-assisted development tools helped with routine
        engineering work during development — they are not part of the service
        you use.
      </p>

      <h2>No AI at runtime</h2>
      <p>
        SANCTUM contains no AI model and makes no calls to AI services. Access
        decisions, provisioning scripts, heartbeats, and billing are produced
        by deterministic application code. Your SSH public keys, tokens, member
        records, and server inventory are never sent to an AI service in order
        for SANCTUM to operate.
      </p>

      <h2>What AI assisted during development</h2>
      <p>
        AI-assisted tools supported repetitive engineering work: scaffolding
        routine code from established patterns, mechanical refactors and
        formatting, expanding automated test coverage, drafting documentation,
        and executing routine portions of the separation between the
        open-source core and this hosted service. The access-control model,
        provisioning semantics, environment policy, tenancy, and security
        boundaries were designed and are owned by humans.
      </p>

      <h2>Human review</h2>
      <p>
        Every change is reviewed by a human before release, whether it was
        written by a human or with AI assistance. Automated tests and builds
        provide evidence; a human makes the release decision.
      </p>

      <h2>Full disclosure document</h2>
      <p>
        The complete responsibility breakdown lives in the open-source
        repository:{" "}
        <a
          href="https://github.com/nrek/cxl-sanctum/blob/main/AI_DISCLOSURES.md"
          target="_blank"
          rel="noopener noreferrer"
        >
          AI_DISCLOSURES.md
        </a>
        .
      </p>
    </LegalPage>
  );
}
