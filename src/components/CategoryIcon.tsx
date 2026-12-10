"use client";

import {
  Award,
  Baby,
  Backpack,
  Briefcase,
  Car,
  FileHeart,
  FileText,
  Fingerprint,
  GraduationCap,
  Heart,
  HeartHandshake,
  Home,
  IndianRupee,
  Landmark,
  Layers,
  Sparkles,
} from "lucide-react";

export type PortalIconName =
  | "Fingerprint"
  | "Baby"
  | "Award"
  | "IndianRupee"
  | "GraduationCap"
  | "Landmark"
  | "Briefcase"
  | "Car"
  | "HeartHandshake"
  | "Layers"
  | "Backpack"
  | "Sparkles"
  | "Heart"
  | "Home"
  | "FileHeart"
  | "FileText";

export function PortalIcon({
  name,
  className = "h-5 w-5",
}: {
  name: PortalIconName | (string & {});
  className?: string;
}) {
  switch (name) {
    case "Fingerprint":
      return <Fingerprint className={className} aria-hidden="true" />;
    case "Baby":
      return <Baby className={className} aria-hidden="true" />;
    case "Award":
      return <Award className={className} aria-hidden="true" />;
    case "IndianRupee":
      return <IndianRupee className={className} aria-hidden="true" />;
    case "GraduationCap":
      return <GraduationCap className={className} aria-hidden="true" />;
    case "Landmark":
      return <Landmark className={className} aria-hidden="true" />;
    case "Briefcase":
      return <Briefcase className={className} aria-hidden="true" />;
    case "Car":
      return <Car className={className} aria-hidden="true" />;
    case "HeartHandshake":
      return <HeartHandshake className={className} aria-hidden="true" />;
    case "Layers":
      return <Layers className={className} aria-hidden="true" />;
    case "Backpack":
      return <Backpack className={className} aria-hidden="true" />;
    case "Sparkles":
      return <Sparkles className={className} aria-hidden="true" />;
    case "Heart":
      return <Heart className={className} aria-hidden="true" />;
    case "Home":
      return <Home className={className} aria-hidden="true" />;
    case "FileHeart":
      return <FileHeart className={className} aria-hidden="true" />;
    default:
      return <FileText className={className} aria-hidden="true" />;
  }
}
