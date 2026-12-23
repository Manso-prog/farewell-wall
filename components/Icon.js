"use client";

// One place for every icon in the app (Lucide icons, the same set BringAm uses).
// Pages still write <Icon name="QrCode" /> — only this file knows which library is used.
import {
  House,
  PenLine,
  LayoutGrid,
  Info,
  ChevronDown,
  QrCode,
  MailOpen,
  ArrowRight,
  Calendar,
  BadgeCheck,
  Users,
  MessagesSquare,
  Check,
  Lock,
  CircleAlert,
  Send,
  Quote,
  ShieldCheck,
  Clock,
  CircleHelp,
  Sparkles,
  LayoutDashboard,
  ListChecks,
  ExternalLink,
  LogOut,
  KeyRound,
  Eye,
  EyeOff,
  Search,
  Download,
  ArrowLeft,
  Printer,
  User,
  IdCard,
  MessageCircleHeart,
  X,
  Plus,
  Minus,
  Ticket,
  Maximize,
  Trash2,
} from "lucide-react";

// Old names (left) still work, so no page has to change
const ICONS = {
  HouseLine: House,
  Signature: PenLine,
  Cards: LayoutGrid,
  Info,
  CaretDown: ChevronDown,
  QrCode,
  EnvelopeSimpleOpen: MailOpen,
  ArrowRight,
  CalendarBlank: Calendar,
  SealCheck: BadgeCheck,
  UsersThree: Users,
  ChatsCircle: MessagesSquare,
  Check,
  Lock,
  WarningCircle: CircleAlert,
  PaperPlaneTilt: Send,
  Quotes: Quote,
  ShieldCheck,
  Clock,
  Question: CircleHelp,
  Sparkle: Sparkles,
  SquaresFour: LayoutDashboard,
  ListChecks,
  ArrowSquareOut: ExternalLink,
  SignOut: LogOut,
  LockKey: KeyRound,
  Eye,
  EyeSlash: EyeOff,
  MagnifyingGlass: Search,
  DownloadSimple: Download,
  ArrowLeft,
  Printer,
  User,
  IdCard,
  MessageHeart: MessageCircleHeart,
  X,
  Plus,
  Minus,
  Ticket,
  Maximize,
  Trash: Trash2,
};

// weight: "regular" | "bold" | "duotone" (slightly thicker) | "fill" (solid)
export default function Icon({ name, size = 20, weight = "regular", ...rest }) {
  const Component = ICONS[name];
  if (!Component) return null;

  let strokeWidth = 1.9;
  if (weight === "duotone") strokeWidth = 2.2;
  if (weight === "bold") strokeWidth = 2.5;

  return (
    <Component
      size={size}
      strokeWidth={strokeWidth}
      fill={weight === "fill" ? "currentColor" : "none"}
      aria-hidden="true"
      {...rest}
    />
  );
}
