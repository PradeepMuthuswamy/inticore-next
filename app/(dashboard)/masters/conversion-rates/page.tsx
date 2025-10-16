import { PageHeader } from "@/components/shared/page-header";
import {
  Empty,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
  EmptyDescription,
} from "@/components/ui/empty";
import { ArrowRightLeft } from "lucide-react";

export default function ConversionRatesPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Conversion Cost Matrix"
        description="Manage conversion rates by material grade and weight range"
        actions={[
          {
            label: "Add New Rate",
            disabled: true
          }
        ]}
      />

      <Empty className="border">
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <ArrowRightLeft className="size-6" />
          </EmptyMedia>
          <EmptyTitle>No Conversion Rates Yet</EmptyTitle>
          <EmptyDescription>
            Master data management coming in Phase 2
          </EmptyDescription>
        </EmptyHeader>
      </Empty>
    </div>
  );
}
