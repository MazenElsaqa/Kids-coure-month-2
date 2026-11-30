import { permanentRedirect } from "next/navigation";

export default function LegacySession() {
  permanentRedirect("/curriculum");
}
