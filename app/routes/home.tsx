import { HomeLayout } from "fumadocs-ui/layouts/home";
import { Link } from "react-router";
import { baseOptions } from "@/lib/layout.shared";
import type { Route } from "./+types/home";

export function meta(_args: Route.MetaArgs) {
  return [
    { title: "aghub - One hub for every AI coding agent" },
    {
      name: "description",
      content: "Unified configuration management for 22+ AI coding assistants.",
    },
  ];
}

export default function Home() {
  return (
    <HomeLayout {...baseOptions()}>
      <div className="p-4 flex flex-col items-center justify-center text-center flex-1">
        <h1 className="text-xl font-bold mb-2">aghub</h1>
        <p className="text-fd-muted-foreground mb-4">
          One hub for every AI coding agent.
        </p>
        <Link
          className="text-sm bg-fd-primary text-fd-primary-foreground rounded-full font-medium px-4 py-2.5"
          to="/docs"
        >
          Get Started
        </Link>
      </div>
    </HomeLayout>
  );
}
