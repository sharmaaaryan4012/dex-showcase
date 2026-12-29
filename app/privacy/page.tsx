import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/legal-page";
import { shareTags } from "@/lib/site";

const description = "What Howdy stores, what it sends to its server to read a note, and what it never keeps.";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description,
  ...shareTags("Privacy Policy | Howdy", description, "/privacy/"),
};

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      updated="29 December 2026"
      intro="Howdy is a personal relationship manager for iPhone, made by Aaryan Sharma. It is in beta. This page explains what the app and this website do with your information."
      sections={[
        {
          heading: "What stays on your iPhone",
          body: (
            <>
              <p>
                The people in Howdy and everything you save about them are stored on your iPhone. Howdy has no
                accounts and no database of user data on its servers. Your profiles are also part of your iPhone&apos;s
                backups if you have those turned on. If you delete the app or use Erase All Data in Settings,
                that information is removed from your iPhone. You can export a copy from Settings first.
              </p>
              <p>
                Howdy can read your Contacts, Calendar and Reminders, and use your microphone and approximate
                location, only after you allow each one. Contacts and calendar events are matched on the
                device, and your contact list and calendar are never sent anywhere. Follow-ups you choose to keep are added to a Howdy list in your Reminders app.
              </p>
            </>
          ),
        },
        {
          heading: "What is sent to read a note",
          body: (
            <>
              <p>
                Howdy uses Google Gemini, an AI service, to read notes. The app asks for your agreement before
                anything is sent, and you can turn it off in Settings at any time. When it is on, each voice or
                typed note sends the following to the Howdy server:
              </p>
              <ul>
                <li>the recording or text of that note</li>
                <li>what Howdy already knows about that person, when you add a note from their page</li>
                <li>the date, and your city if you allowed location</li>
                <li>
                  a random id made when Howdy is installed, used with your network address to limit how many notes
                  one phone can send. It isn&apos;t linked to your name or passed to Google
                </li>
              </ul>
              <p>
                The server passes this to Google&apos;s Gemini API to pick out names, details and follow-ups,
                returns the result to your iPhone, and deletes the recording. Howdy does not store notes on its
                server.
              </p>
              <p>
                When Howdy moves a profile to a newer format, it sends what it already knows about that person once,
                in the same way, and keeps the previous version on your iPhone so you can undo the change.
              </p>
              <p>
                When you search for a topic Howdy doesn&apos;t recognize, only the words you typed are sent, never
                your contacts or notes.
              </p>
            </>
          ),
        },
        {
          heading: "What Google may do with it",
          body: (
            <>
              <p>
                Howdy uses Google&apos;s free Gemini service when it can. Google may use what it receives there, and
                the answers it gives, to improve its products, and people at Google may hear or read some of
                it. That can include your recordings, your typed notes, what Howdy already knows about the
                person, and searches. Please leave out anything you wouldn&apos;t want them to know.
              </p>
              <p>
                Howdy uses Google&apos;s paid service, whose content Google doesn&apos;t use to improve its products, for
                everyone in the European Economic Area, Switzerland and the United Kingdom, and whenever the
                free service is busy. Both are described in the{" "}
                <a href="https://ai.google.dev/gemini-api/terms">Gemini API terms</a>.
              </p>
            </>
          ),
        },
        {
          heading: "Other people's information",
          body: (
            <p>
              Notes in Howdy are about other people. Please record only what you would be comfortable having
              written down, and heard or read by Google as described above, and follow the laws where you live about recording conversations. Howdy never contacts
              the people in your notes.
            </p>
          ),
        },
        {
          heading: "This website",
          body: (
            <p>
              howdy.saaryan.com uses Vercel Analytics to count page views. It does not use advertising cookies.
              If you email to ask for early access, your email is used only to reply to you.
            </p>
          ),
        },
        {
          heading: "Selling and sharing",
          body: <p>Howdy does not sell your information and does not share it for advertising.</p>,
        },
        {
          heading: "Age",
          body: <p>Howdy is for people aged 18 and over.</p>,
        },
        {
          heading: "Changes and contact",
          body: (
            <p>
              If this policy changes, the date at the top will change too. Questions:{" "}
              <a href="mailto:sharmaaaryan4012@gmail.com?subject=Howdy%20privacy">sharmaaaryan4012@gmail.com</a>.
            </p>
          ),
        },
      ]}
    />
  );
}
