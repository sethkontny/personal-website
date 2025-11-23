"use client";

import { ReactNode } from "react";
import CustomCursor from "@/components/ui/CustomCursor";
import Preloader from "@/components/ui/Preloader";

interface ClientWrapperProps {
  children: ReactNode;
}

export default function ClientWrapper({ children }: ClientWrapperProps) {
  return (
    <>
      <Preloader />
      <CustomCursor />
      {children}
    </>
  );
}
