import { AudioLines } from "lucide-react";
export function Brand() {
  return (
    <span className="brand">
      <span className="brand-mark">
        <AudioLines size={22} strokeWidth={2.4} />
      </span>
      <span>
        Placement<span className="brand-speak"> SpeakLab</span>
      </span>
    </span>
  );
}
