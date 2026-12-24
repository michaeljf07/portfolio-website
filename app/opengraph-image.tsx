import { ImageResponse } from "next/og";
import {
    NAME_MARK_PATH,
    NAME_MARK_VIEWBOX,
} from "@/app/components/NameMark";

export const alt = "Michael Ferreira, Software Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Social share card, inherited by every route. Colours match the light theme.
export default function OpengraphImage() {
    return new ImageResponse(
        (
            <div
                style={{
                    width: "100%",
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    padding: "0 80px",
                    background: "#f3eee4",
                    color: "#1f1c18",
                }}>
                <svg viewBox={NAME_MARK_VIEWBOX} width={1040} height={126}>
                    <path fill="#1f1c18" d={NAME_MARK_PATH} />
                </svg>
                <div
                    style={{
                        marginTop: 48,
                        fontSize: 44,
                        color: "#1f1c18",
                    }}>
                    Software Engineer
                </div>
                <div
                    style={{
                        marginTop: 12,
                        fontSize: 32,
                        color: "#6a645a",
                    }}>
                    Waterloo CS · Laurier Business · michaelferreira.me
                </div>
            </div>
        ),
        size,
    );
}
