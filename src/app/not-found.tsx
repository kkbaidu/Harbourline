import NotFoundContent from "@/app/(site)/not-found";
import { Shell } from "@/components/site/shell";

export { metadata } from "@/app/(site)/not-found";

export default function NotFound() {
  return (
    <Shell>
      <NotFoundContent />
    </Shell>
  );
}
