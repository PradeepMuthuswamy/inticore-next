import { PageHeader } from "@/components/shared/page-header";
import {
  Empty,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
  EmptyDescription,
} from "@/components/ui/empty";
import { Database } from "lucide-react";

export default function MaterialsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Material Grades Master"
        description="Manage material grades and specifications"
        actions={[
          {
            label: "Add New Material",
            disabled: true
          }
        ]}
      />

      <Empty className="border">
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <Database className="size-6" />
          </EmptyMedia>
          <EmptyTitle>No Materials Yet</EmptyTitle>
          <EmptyDescription>
            Master data management coming in Phase 2
          </EmptyDescription>
        </EmptyHeader>
      </Empty>
    </div>
  );
}
