import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/legal-page";
import { shareTags } from "@/lib/site";

const description = "The terms for using the Howdy app and this website.";

export const metadata: Metadata = {
  title: "Terms of Service",
  description,
  ...shareTags("Terms of Service | Howdy", description, "/terms/"),
};

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Service"
      updated="29 December 2026"
      intro="These terms cover the Howdy app for iPhone and this website, both made by Aaryan Sharma. By using either, you agree to them."
      sections={[
        {
          heading: "Pre-release software",
          body: (
            <p>
              Howdy is in beta and offered free to people who ask for early access. It is for people aged 18 and over. Features may change or
              stop working, and access may end at any time.
            </p>
          ),
        },
        {
          heading: "Your notes",
          body: (
            <p>
              What you record in Howdy belongs to you. You are responsible for what you record about other people
              and for following the laws where you live, including any rules on recording conversations. Do not
              use Howdy to harass, track or harm anyone.
            </p>
          ),
        },
        {
          heading: "How Howdy reads notes",
          body: (
            <p>
              Howdy uses Google Gemini to read notes, once you agree to it in the app. Its results can be wrong. Howdy shows you every detail
              before it is saved so you can check it. See the <a href="/privacy">Privacy Policy</a> for what is sent.
            </p>
          ),
        },
        {
          heading: "No warranty",
          body: (
            <p>
              Howdy is provided as is, without warranties of any kind. To the extent the law allows, Aaryan Sharma is
              not liable for lost data, missed reminders or other damages from using Howdy. Keep your own copies of
              anything important. You can export everything from Settings in the app.
            </p>
          ),
        },
        {
          heading: "Changes and contact",
          body: (
            <p>
              These terms may change; the date at the top shows the latest version. Questions:{" "}
              <a href="mailto:sharmaaaryan4012@gmail.com?subject=Howdy%20terms">sharmaaaryan4012@gmail.com</a>.
            </p>
          ),
        },
      ]}
    />
  );
}
