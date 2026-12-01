import { redirect } from "next/navigation";

// Temporar: până construim pagina publică (pasul 3), prima pagină duce la sistemul de design.
export default function Home() {
  redirect("/design");
}
