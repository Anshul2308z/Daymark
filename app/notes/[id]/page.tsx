import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";

type NotePageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function NotePage({ params }: NotePageProps) {
  const { id } = await params;

  const note = await prisma.note.findUnique({
    where: {
      id: Number(id),
    },
  });

  if (!note) {
    notFound();
  }

  return (
    <main className="mx-auto max-w-3xl p-8">
      <h1 className="mb-6 text-3xl font-bold">Edit Note</h1>

      <textarea
        defaultValue={note.content}
        className="min-h-[400px] w-full rounded-md border p-4"
      />
    </main>
  );
}