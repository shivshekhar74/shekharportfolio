import { Mail, MapPin, Phone, Send } from "lucide-react";
import { profile as p } from "../../data/profile";
import { Socials } from "../common/UI";
import type { FormEvent } from "react";
function compose(e: FormEvent<HTMLFormElement>) {
  e.preventDefault();
  const data = new FormData(e.currentTarget);
  const read = (key: string) => String(data.get(key)).trim();
  location.href =
    "mailto:" +
    p.email +
    "?subject=" +
    encodeURIComponent(read("Subject")) +
    "&body=" +
    encodeURIComponent(
      [read("Message"), "", read("Full Name"), read("Email Address")].join(
        "\n",
      ),
    );
}
export function Contact() {
  return (
    <section
      id="contact"
      className="wrap blockSection grid md:grid-cols-2 gap-9"
    >
      <div>
        <div className="eyebrow">Contact</div>
        <h2>Let's Build Something Amazing Together.</h2>
        <p>{p.contact}</p>
        <a className="item" href={"mailto:" + p.email}>
          <Mail />
          {p.email}
        </a>
        {p.showPhone && (
          <a className="item" href={"tel:" + p.phone.replaceAll(" ", "")}>
            <Phone />
            {p.phone}
          </a>
        )}
        <div className="item mb-5">
          <MapPin />
          {p.location}
        </div>
        <Socials />
      </div>
      <form className="glass panel" onSubmit={compose}>
        {["Full Name", "Email Address", "Subject", "Message"].map(
          (field, i) => (
            <label key={field}>
              {field}
              {i === 3 ? (
                <textarea
                  required
                  rows={4}
                  name={field}
                  onChange={(e) =>
                    e.target.setCustomValidity(
                      e.target.value.trim() ? "" : "Enter a message",
                    )
                  }
                />
              ) : (
                <input
                  required
                  name={field}
                  type={i === 1 ? "email" : "text"}
                  pattern={i === 1 ? undefined : ".*\\S.*"}
                />
              )}
            </label>
          ),
        )}
        <button className="btn primary">
          Send Message
          <Send />
        </button>
        <p className="text-sm">Opens a draft in your email app.</p>
      </form>
    </section>
  );
}
