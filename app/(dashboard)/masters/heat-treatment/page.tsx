import { PageHeader } from "@/components/shared/page-header";
import {
  Empty,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
  EmptyDescription,
} from "@/components/ui/empty";
import { Flame } from "lucide-react";

export default function HeatTreatmentPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Heat Treatment Rates"
        description="Manage heat treatment processes and rates"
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
            <Flame className="size-6" />
          </EmptyMedia>
          <EmptyTitle>No Heat Treatments Yet</EmptyTitle>
          <EmptyDescription>
            Master data management coming in Phase 2
          </EmptyDescription>
        </EmptyHeader>
      </Empty>
    </div>
  );
}
