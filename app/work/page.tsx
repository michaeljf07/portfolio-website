import type { Metadata } from "next";
import WorkExplorer from "@/app/components/projects/WorkExplorer";

export const metadata: Metadata = {
    title: "Work",
    description:
        "Projects by Michael Ferreira, including Review My Therapy, Vimy, Logstreamer, and a Japanese-English AI translator for macOS.",
    alternates: { canonical: "/work" },
};

export default function WorkPage() {
    return <WorkExplorer />;
}
