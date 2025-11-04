import React from "react";
import { cn } from "@/lib/utils";

type SectionProps = React.PropsWithChildren<{
  className?: string;
}>;

export default function Section({ children, className }: SectionProps) {
  return <section className={cn(className)}>{children}</section>;
}



