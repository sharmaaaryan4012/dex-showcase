import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/legal-page";
import { shareTags } from "@/lib/site";

const description = "Help with Dex for iPhone: waiting notes, wrong matches, missing briefings, moving or erasing your data, and how to get in touch.";

export const metadata: Metadata = {
  title: "Support",
  description,
  ...shareTags("Support | Dex", description, "/support/"),
};

export default function SupportPage() {
  return (
    <LegalPage
      title="Support"
      updated="26 December 2026"
      intro="Answers to the questions most likely to come up while using Dex, and how to reach a person."
      sections={[
        {
          heading: "Get in touch",
          body: (
            <p>
              Email{" "}
              <a href="mailto:sharmaaaryan4012@gmail.com?subject=Dex%20support">sharmaaaryan4012@gmail.com</a>, or use
              Send Feedback in the app&apos;s Settings, which fills in your app version for you. Please leave
              out private details from your notes.
            </p>
          ),
        },
        {
          heading: "A note is still waiting",
          body: (
            <p>
              Dex keeps every note on your iPhone until it has been read. If you were offline or the service was busy,
              the note shows on Home as waiting and Dex tries again. Tap it to see why, try again now, or delete it.
              Dex can&apos;t read notes while Google Gemini is turned off in Settings.
            </p>
          ),
        },
        {
          heading: "A note went to the wrong person",
          body: (
            <p>
              Before you save, tap the name on the review screen to choose someone else. If you already saved, use Undo.
              Two profiles for the same person can be joined with Merge With in the profile&apos;s menu.
            </p>
          ),
        },
        {
          heading: "Meeting briefings don't arrive",
          body: (
            <p>
              Check that Meeting Briefings is on in Dex&apos;s Settings, and that Dex is allowed to use your calendar
              and send notifications in the iPhone&apos;s Settings app. A briefing is only sent when someone invited to
              the event, or named in its title, is in Dex and has something saved about them.
            </p>
          ),
        },
        {
          heading: "Export or erase your data",
          body: (
            <p>
              Both are at the bottom of Dex&apos;s Settings. Export My Data makes one file with every profile. Erase All
              Data removes everything in Dex and leaves the Contacts app as it is. Dex has no account to close.
            </p>
          ),
        },
      ]}
    />
  );
}
