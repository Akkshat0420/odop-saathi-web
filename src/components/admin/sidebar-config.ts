import {
  Activity,
  Award,
  BarChart3,
  Bell,
  Boxes,
  Building2,
  ClipboardCheck,
  Cpu,
  Database,
  FileBarChart2,
  FileCheck2,
  FileSpreadsheet,
  FolderKanban,
  Globe2,
  Handshake,
  History,
  KeyRound,
  Languages,
  Layers,
  LayoutDashboard,
  MapPin,
  MessageSquareText,
  Package,
  QrCode,
  Scale,
  Settings,
  ShieldAlert,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Truck,
  Users,
  Wallet,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type ModuleStatus = "live" | "preview" | "planned";

export interface NavItem {
  id: string;
  label: string;
  icon: LucideIcon;
  status: ModuleStatus;
}

export interface NavGroup {
  number: string;
  title: string;
  items: NavItem[];
}

export const COMMAND_CENTRE_NAV: NavGroup[] = [
  {
    number: "01",
    title: "Overview",
    items: [
      { id: "overview", label: "Command Dashboard", icon: LayoutDashboard, status: "live" },
      { id: "district-intel", label: "Lucknow District Intel", icon: MapPin, status: "live" },
      { id: "live-activity", label: "Live Activity", icon: Activity, status: "planned" },
      { id: "ai-briefing", label: "AI Intelligence Briefing", icon: Sparkles, status: "preview" },
      { id: "notifications", label: "Notifications", icon: Bell, status: "live" },
    ],
  },
  {
    number: "02",
    title: "Ecosystem Management",
    items: [
      { id: "artisans", label: "Artisan Directory", icon: Users, status: "preview" },
      { id: "buyers", label: "Buyer Directory", icon: Building2, status: "planned" },
      { id: "organisations", label: "Artisan Organisations", icon: Handshake, status: "planned" },
      { id: "clusters", label: "Craft Clusters & SHGs", icon: Layers, status: "planned" },
      { id: "districts", label: "District Management", icon: Globe2, status: "live" },
    ],
  },
  {
    number: "03",
    title: "Craft & Product Intelligence",
    items: [
      { id: "products", label: "Product Catalogue", icon: Package, status: "preview" },
      { id: "categories", label: "Craft Categories", icon: FolderKanban, status: "planned" },
      { id: "approval", label: "Product Approval", icon: FileCheck2, status: "planned" },
      { id: "passports", label: "Product Passport Registry", icon: QrCode, status: "preview" },
    ],
  },
  {
    number: "04",
    title: "Trade & Commerce",
    items: [
      { id: "marketplace-ops", label: "Buyer Marketplace", icon: ShoppingBag, status: "planned" },
      { id: "rfqs", label: "RFQ Management", icon: MessageSquareText, status: "planned" },
      { id: "orders", label: "Orders", icon: Boxes, status: "planned" },
      { id: "payments", label: "Payment Records", icon: Wallet, status: "live" },
      { id: "trade-analytics", label: "Trade Analytics", icon: BarChart3, status: "planned" },
    ],
  },
  {
    number: "05",
    title: "Production & Supply Chain",
    items: [
      { id: "production", label: "Production Orders", icon: Layers, status: "planned" },
      { id: "qc", label: "Quality Inspection", icon: ClipboardCheck, status: "planned" },
      { id: "logistics", label: "Dispatch & Logistics", icon: Truck, status: "planned" },
    ],
  },
  {
    number: "06",
    title: "AI Intelligence",
    items: [
      { id: "ai-assistant", label: "AI Artisan Assistant", icon: Sparkles, status: "preview" },
      { id: "demand", label: "Demand Forecasting", icon: BarChart3, status: "preview" },
      { id: "translation", label: "Translation Management", icon: Languages, status: "planned" },
      { id: "ai-usage", label: "AI Usage & Cost", icon: Cpu, status: "planned" },
    ],
  },
  {
    number: "07",
    title: "Trust & Verification",
    items: [
      { id: "verification", label: "Artisan Verification", icon: ShieldCheck, status: "live" },
      { id: "evidence", label: "Origin Documentation", icon: Award, status: "live" },
      { id: "audit", label: "Audit Trail", icon: History, status: "live" },
      { id: "risk", label: "Fraud & Risk Monitoring", icon: ShieldAlert, status: "planned" },
    ],
  },
  {
    number: "08",
    title: "Reports & Governance",
    items: [
      { id: "reports", label: "District & Craft Reports", icon: FileBarChart2, status: "planned" },
      { id: "exports", label: "Data Export", icon: FileSpreadsheet, status: "planned" },
      { id: "privacy", label: "Privacy & Consent (DPDP)", icon: Scale, status: "planned" },
    ],
  },
  {
    number: "09",
    title: "Platform Settings",
    items: [
      { id: "rbac", label: "Users & Roles", icon: KeyRound, status: "planned" },
      { id: "system-health", label: "System Health", icon: Database, status: "live" },
      { id: "settings", label: "Integrations & API", icon: Settings, status: "planned" },
    ],
  },
];
