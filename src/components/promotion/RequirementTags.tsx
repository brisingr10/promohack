import { Badge } from "@/components/ui/badge";
import { RequirementType } from "@/types/promotion";
import { getRequirementLabel } from "@/lib/helpers";

interface RequirementTagsProps {
  requirements: RequirementType[];
}

export function RequirementTags({ requirements }: RequirementTagsProps) {
  if (requirements.length === 0 || (requirements.length === 1 && requirements[0] === "none")) {
    return (
      <Badge variant="outline" className="bg-slate-50 text-slate-600 border-slate-200 text-[10px] px-1.5 py-0 hover:bg-slate-50">
        조건 없음
      </Badge>
    );
  }

  return (
    <div className="flex flex-wrap gap-1">
      {requirements.map((req) => (
        <Badge
          key={req}
          variant="outline"
          className="bg-slate-50 text-slate-600 border-slate-200 text-[10px] px-1.5 py-0 hover:bg-slate-50"
        >
          {getRequirementLabel(req)}
        </Badge>
      ))}
    </div>
  );
}
