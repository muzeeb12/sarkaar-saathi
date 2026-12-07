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

export function PortalIcon({
  name,
  className = "h-5 w-5",
}: {
  name: string;
  className?: string;
}) {
  switch (name) {
    case "Fingerprint":
      return <Fingerprint className={className} />;
    case "Baby":
      return <Baby className={className} />;
    case "Award":
      return <Award className={className} />;
    case "IndianRupee":
      return <IndianRupee className={className} />;
    case "GraduationCap":
      return <GraduationCap className={className} />;
    case "Landmark":
      return <Landmark className={className} />;
    case "Briefcase":
      return <Briefcase className={className} />;
    case "Car":
      return <Car className={className} />;
    case "HeartHandshake":
      return <HeartHandshake className={className} />;
    case "Layers":
      return <Layers className={className} />;
    case "Backpack":
      return <Backpack className={className} />;
    case "Sparkles":
      return <Sparkles className={className} />;
    case "Heart":
      return <Heart className={className} />;
    case "Home":
      return <Home className={className} />;
    case "FileHeart":
      return <FileHeart className={className} />;
    default:
      return <FileText className={className} />;
  }
}
