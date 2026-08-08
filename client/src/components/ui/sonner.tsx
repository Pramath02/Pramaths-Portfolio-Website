import { useSonner as useSonnerOriginal, Toaster as SonnerToaster } from "sonner";

export { toast } from "sonner";
export function Toaster() {
  return <SonnerToaster position="top-right" richColors />;
}
