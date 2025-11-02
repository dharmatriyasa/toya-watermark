import type { Route } from "./+types/home";
import { Welcome } from "../welcome/welcome";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Toya - Secure Watermark" },
    { name: "description", content: "Welcome to Toya - Secure Watermark!" },
  ];
}

export default function Home() {
  return <Welcome />;
}
