import { Button } from "@/components/ui/button";
import Image from "next/image";

export default function Home() {
  return (
    <>
    <div className="mb-30 mt-10">
    <h1 className="text-center padding-20 text-4xl">Daymark</h1>
    <p className="text-center padding-20 text-lg italic">"AI-powered reflection journal"</p>
    </div>
    <Button className="w-60 mx-auto bg-black text-white">
      Create Today's Note
    </Button>
    </>
  );
}
