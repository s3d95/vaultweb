import Link from "next/link";
import { Picture } from "@/components/picture";

export default function NotFound() {
  return (
    <main className="lost">
      <Picture name="saad" sizes="120px" eager />
      <h1>Nothing here</h1>
      <p>This page moved or never existed. The work is all on the first page.</p>
      <Link className="btn solid" href="/">
        See the work
      </Link>
    </main>
  );
}
