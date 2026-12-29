import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/legal-page";
import { shareTags } from "@/lib/site";

const description = "What Howdy stores, what it sends to read a note or write an email, and what it never keeps.";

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
                that information is removed from your iPhone. Erase All Data also disconnects Gmail. Reminders you
                added to Apple&apos;s Reminders app and copies you exported or shared stay where they are. You can
                export a copy from Settings first.
              </p>
              <p>
                Howdy can read your Contacts, Calendar and Reminders, and use your microphone and location,
                only after you allow each one. Your iPhone turns the location into the name of a city, and Howdy keeps
                and sends only that. Contacts and calendar events are matched on the
                device, and your contact list and calendar are never sent anywhere. Follow-ups you choose to keep are added to a Howdy list in your Reminders app.
              </p>
              <p>
                The groups, backgrounds and occasions you choose for somebody are stored on your iPhone, in its
                backups and in the file you export. Howdy never guesses a background or an occasion, and doesn&apos;t
                send them to its server or to Gemini. A greeting you send for an occasion says what it is for, like
                any message.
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
                <li>
                  what Howdy already knows about that person, when you add a note from their page, or when the note
                  gives the first and last name of somebody in Howdy and nothing in it suggests that it is someone else
                </li>
                <li>the date of the note, and your city if you allowed location</li>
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
                So that only the real Howdy app can use the server, your iPhone makes a key, and Apple confirms that the
                key belongs to Howdy. The server checks this and gives your iPhone a pass that is good for a few days.
                It is used to limit how many notes one phone can send. It holds no name, no note and nothing about the
                people in Howdy, and it isn&apos;t passed to Google. Erase All Data removes it from your iPhone.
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
          heading: "Emails Howdy writes",
          body: (
            <>
              <p>
                When you ask for an email in a note, or meet somebody Howdy writes a thank-you for, Howdy can write a
                draft. For that it sends the person&apos;s first name, your first name, what you asked for, and what
                your note says about the meeting and about what was promised. Email addresses are taken out first.
                The server passes this to Google Gemini in the same way as a note. Some short thank-yous are written
                on the server without Gemini.
              </p>
              <p>
                Drafts are stored on your iPhone. No email goes to anybody until you tap Send.
              </p>
            </>
          ),
        },
        {
          heading: "Sending with Gmail",
          body: (
            <>
              <p>
                Connecting Gmail is optional. If you connect it, you sign in on Google&apos;s own page, and Howdy asks
                for two things: your Gmail address, to show which account you use, and permission to send email for
                you. Howdy can&apos;t read, search or delete your email, and it can&apos;t see your Google contacts.
              </p>
              <p>
                Your Gmail address is stored in Howdy&apos;s settings on your iPhone and is part of its backups. The key
                Google gives Howdy is stored in the Keychain of that iPhone and doesn&apos;t move to another one.
                Neither goes to the Howdy server. When you tap Send, the email goes from your iPhone straight to Google,
                and Gmail keeps it in Sent like any other. An email that wasn&apos;t sent stays on your iPhone until
                you send or delete it. After one was sent, the person&apos;s page says that you wrote to them.
              </p>
              <p>
                Howdy uses your Gmail address and this permission only to send the emails you send. They are not used
                for advertising, not sold, not passed on to anybody else, and not used to train AI.
              </p>
              <p>
                Howdy&apos;s use and transfer to any other app of information received from Google APIs will adhere to the{" "}
                <a href="https://developers.google.com/terms/api-services-user-data-policy">
                  Google API Services User Data Policy
                </a>
                , including the Limited Use requirements.
              </p>
              <p>
                You can disconnect Gmail in Settings at any time. Howdy then deletes the key and tells Google to end the
                permission. Disconnect it, or use Erase All Data, before you delete the app: iPhone keeps the key when an
                app is deleted. You can also end the permission in your{" "}
                <a href="https://myaccount.google.com/connections">Google Account</a>, under third-party connections.
              </p>
            </>
          ),
        },
        {
          heading: "Health and other sensitive details",
          body: (
            <p>
              If you say something about a person&apos;s health, such as an allergy or an illness, it is part of your
              note. It is sent to read the note, as described above, and stored on your iPhone with that person. Howdy
              looks for such details so that it doesn&apos;t lose them or put them with the wrong person, and leaves
              what it recognizes as health information out of notifications and widgets. It doesn&apos;t add it to
              emails unless you ask for it.
            </p>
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
                person, what is sent to write an email, and searches. It doesn&apos;t include your Gmail account. Please leave out anything you wouldn&apos;t want them to know.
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
              the people in your notes by itself. An email goes out only when you tap Send, and it comes from you.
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
