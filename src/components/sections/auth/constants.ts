import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/** Full-width primary submit button shared by the auth forms. */
export const authSubmitButtonClass = cn(
  buttonVariants({ size: "lg" }),
  "h-12 w-full text-base"
);
