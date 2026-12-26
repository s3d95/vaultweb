import { Decks } from "@/components/decks";
import { Picture } from "@/components/picture";
import { links } from "@/data/site";

const outside = { target: "_blank", rel: "noreferrer" };

export default function Home() {
  return (
    <>
      <header>
        <a className="logo" href="#">
          <Picture name="saad" sizes="36px" eager />
          Saad
        </a>
        <nav aria-label="Pages">
          <a href={links.main} {...outside}>
            Main site
          </a>
          <a href={links.github} {...outside}>
            GitHub
          </a>
        </nav>
        <button type="button" className="btn solid" popoverTarget="contact">
          Contact
        </button>
      </header>

      <Decks />

      <div id="contact" popover="auto">
        <h2>Want something like this?</h2>
        <p>Tell me what you have in mind and I’ll tell you how I’d build it.</p>
        <a className="btn dark" href={links.discord} {...outside}>
          Message me on Discord
        </a>
        <a className="btn light" href={links.instagram} {...outside}>
          Instagram
        </a>
        <a className="btn light" href={links.facebook} {...outside}>
          Facebook
        </a>
      </div>
    </>
  );
}
