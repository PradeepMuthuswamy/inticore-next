import { PageHeader } from "@/components/shared/page-header";
import {
  Empty,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
  EmptyDescription,
} from "@/components/ui/empty";
import { Sparkles } from "lucide-react";

export default function SurfaceTreatmentPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Surface Treatment Rates"
        description="Manage surface treatment processes and rates"
        actions={[
          {
            label: "Add New Treatment",
            disabled: true
          }
        ]}
      />

      <Empty className="border">
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <Sparkles className="size-6" />
          </EmptyMedia>
          <EmptyTitle>No Surface Treatments Yet</EmptyTitle>
          <EmptyDescription>
            Master data management coming in Phase 2
          </EmptyDescription>
        </EmptyHeader>
      </Empty>
    </div>
  );
}
