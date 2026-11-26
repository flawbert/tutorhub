import TuitionDetailsClient from "@/components/Tuition/Details";
import { Button } from "@/components/ui/button";
import { getTuitionById } from "@/services/payment-service";
import Link from "next/link";

type Props = {
  params: Promise<{ id: string }>;
};

export default async function TuitionDetailsPage({ params }: Props) {
  const { id } = await params;
  const tuition = await getTuitionById(Number(id));

  if (!tuition) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-semibold mb-4">
          Mensalidade não encontrada
        </h2>
        <Link href="/mensalidades">
          <Button>Voltar para Mensalidades</Button>
        </Link>
      </div>
    );
  }

  return <TuitionDetailsClient initialTuition={tuition} />;
}
