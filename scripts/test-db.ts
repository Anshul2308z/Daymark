import { prisma } from "@/lib/prisma";

async function main() {
  const user = await prisma.user.create({
    data: {
      email: "demo@example.com",
      name: "Demo User",
    },
  });

  const note = await prisma.note.create({
    data: {
      content: "My very first journal entry!",
      date: new Date(),
      userId: user.id,
    },
  });

  console.log(user);
  console.log(note);
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });