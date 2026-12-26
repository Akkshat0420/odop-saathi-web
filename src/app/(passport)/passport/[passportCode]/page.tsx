import { PassportVerifier } from "@/components/passport/passport-verifier";

interface PageProps {
  params: Promise<{ passportCode: string }>;
}

export default async function PassportDetailPage({ params }: PageProps) {
  const { passportCode } = await params;
  return <PassportVerifier passportCode={passportCode} />;
}
