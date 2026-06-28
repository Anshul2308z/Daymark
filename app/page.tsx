import { Button } from "@/components/ui/button";
import { prisma } from "@/lib/prisma";
import { createNote } from "./actions/notes";


export default async function DashboardPage() {
  const notes = await prisma.note.findMany({
    orderBy: {
      createdAt: "desc",
    },
  });
  return (
    <main className="mx-auto max-w-4xl px-6 py-10">
    <header className="mb-20 mt-10 text-center">
    <div className="mb-10 ">
    <h1 className="text-4xl">Daymark</h1>
    <p className="text-lg italic">"AI-powered reflection journal"</p>
    </div>
    <form action={createNote}>
    <Button className="w-30 bg-black text-white flex mx-auto">
      New Note
    </Button>
    </form>
    </header>

    <section> 
        <h2 className="mb-4 text-xl font-semibold">Recent Notes</h2>
        <p className="text-muted-foreground">
          <div className="space-y-4">
            {notes.map((note) => (
              <article
                key={note.id}
                className="rounded-lg border p-4"
              >
                <p className="line-clamp-2">
                  {note.content}
                </p>

                <p className="mt-2 text-sm text-muted-foreground">
                  {note.createdAt.toLocaleDateString()}
                </p>
              </article>
            ))}
          </div>
        </p>
    </section>
    </main>  
  );
}
