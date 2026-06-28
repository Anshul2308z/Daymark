"use server";

import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";

export async function createNote(_formData: FormData) {
  const note = await prisma.note.create({
    data: {
      userId: 1,
      date: new Date(),
      content: "",
    },
  });
    redirect(`/notes/${note.id}`);
}

// export function editNote( formData: FormData){
//   const id = formData.get("id") as string;
//   const content = formData.get("content") as string;
//   prisma.note.update({
//     where: {
//       id: Number(id),
//     },
//     data: {
//       content,
//     },
//   });
//   redirect(`/notes/${id}`);
// }

// export function deleteNote( formData: FormData){
//   const id = formData.get("id") as string;
//   prisma.note.delete({
//     where: {
//       id: Number(id),
//     },
//   });
//   redirect(`/`);
// }