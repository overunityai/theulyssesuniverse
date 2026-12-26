import type { Metadata } from "next";
import { GreekKeyDivider } from "@/components/ui/GreekKeyDivider";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "What theulyssesuniverse.com stores, who sees it, and how to change your mind. Nothing from Google loads until you say yes.",
};

export default function PrivacyPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-16 md:pt-40 md:pb-20">
        <div className="mx-auto max-w-[1200px] px-6 text-center">
          <h1 className="font-display text-4xl md:text-5xl text-text-primary tracking-wide mb-6">
            Privacy Policy
          </h1>
          <p className="font-body text-text-secondary">
            Last updated: 26 December 2026
          </p>
        </div>
      </section>

      <GreekKeyDivider />

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-3xl px-6">
          <div className="prose prose-invert prose-gold max-w-none space-y-8">

            <div>
              <h2 className="font-display text-xl text-text-primary tracking-wide mb-3">
                Who we are
              </h2>
              <p className="font-body text-text-secondary leading-relaxed">
                This website is operated by Sotiris Spyrou (&quot;we,&quot; &quot;us,&quot; &quot;our&quot;) for
                the purpose of promoting the Ulysses Universe book series. Our
                website address is https://theulyssesuniverse.com.
              </p>
            </div>

            <div>
              <h2 className="font-display text-xl text-text-primary tracking-wide mb-3">
                What data we collect
              </h2>
              <div className="space-y-3 font-body text-text-secondary leading-relaxed">
                <p>
                  <strong className="text-text-primary">Your email address,</strong>{" "}
                  if you join the newsletter or ask for the free chapter. It
                  goes to MailerLite, the company that sends our emails.
                </p>
                <p>
                  <strong className="text-text-primary">What you write to us,</strong>{" "}
                  if you get in touch. The contact form passes your message on
                  as an email, with the name and address that you put in it.
                </p>
                <p>
                  <strong className="text-text-primary">Which pages get read,</strong>{" "}
                  but only if you say yes to the cookie question. See the next
                  section.
                </p>
                <p>
                  <strong className="text-text-primary">Ordinary server records.</strong>{" "}
                  Like any website, ours is sent your IP address and the name of
                  your browser when you open a page. Our host, Vercel, handles
                  those to deliver the site and keep it safe.
                </p>
              </div>
            </div>

            <div id="cookies" className="scroll-mt-24">
              <h2 className="font-display text-xl text-text-primary tracking-wide mb-3">
                Cookies
              </h2>
              <div className="space-y-3 font-body text-text-secondary leading-relaxed">
                <p>
                  We ask before we count visits. Nothing from Google loads until
                  you say yes, and everything works the same if you say no. If
                  your browser sends the Global Privacy Control signal, we take
                  that as a no and don&apos;t ask.
                </p>
                <ul className="list-disc pl-5 space-y-2">
                  <li>
                    <strong className="text-text-primary">uu_consent</strong>{" "}
                    remembers your answer, yes or no, for 180 days. It covers
                    this site and game.theulyssesuniverse.com, so you&apos;re
                    only asked once.
                  </li>
                  <li>
                    <strong className="text-text-primary">_ga</strong> and{" "}
                    <strong className="text-text-primary">_ga_2STRESEBQN</strong>{" "}
                    are set by Google Analytics, and only after a yes. They give
                    your browser a random number, so that two visits can be
                    counted as one person. They last for up to 180 days. We
                    don&apos;t use them for adverts.
                  </li>
                </ul>
                <p>
                  <button
                    type="button"
                    data-consent-open
                    className="cursor-pointer text-gold underline underline-offset-4 hover:text-gold-light transition-colors"
                  >
                    Change your answer
                  </button>{" "}
                  whenever you like, here or at the foot of any page. If you
                  switch to no, counting stops and Google&apos;s cookies are
                  deleted.
                </p>
              </div>
            </div>

            <div>
              <h2 className="font-display text-xl text-text-primary tracking-wide mb-3">
                Why we collect it
              </h2>
              <ul className="list-disc pl-5 space-y-1 font-body text-text-secondary">
                <li>To send you the newsletter you signed up for</li>
                <li>To deliver free content (e.g., Chapter 1 PDF)</li>
                <li>To notify you about book releases and updates</li>
                <li>To answer you when you write to us</li>
                <li>To see which pages people read, if you&apos;ve said yes</li>
              </ul>
            </div>

            <div>
              <h2 className="font-display text-xl text-text-primary tracking-wide mb-3">
                Legal basis
              </h2>
              <p className="font-body text-text-secondary leading-relaxed">
                Emails and visit counting rest on your consent (UK GDPR and
                GDPR, Article 6(1)(a)), and you can take it back at any time:
                unsubscribe, or change your cookie answer. Server records and
                replies to your messages rest on our legitimate interest in
                running the site and answering our post (Article 6(1)(f)).
              </p>
            </div>

            <div>
              <h2 className="font-display text-xl text-text-primary tracking-wide mb-3">
                Who has access to your data
              </h2>
              <div className="space-y-3 font-body text-text-secondary leading-relaxed">
                <p>
                  <strong className="text-text-primary">MailerLite</strong>{" "}
                  (Lithuania, EU) holds the mailing list.
                </p>
                <p>
                  <strong className="text-text-primary">Vercel</strong> (US)
                  hosts the website.
                </p>
                <p>
                  <strong className="text-text-primary">Google</strong> runs the
                  visit counting, if you&apos;ve said yes, and may handle that
                  data in the US.
                </p>
                <p>We don&apos;t sell or rent your data to anybody.</p>
                <p>
                  Links to Amazon, YouTube, Substack and other sites take you
                  somewhere with its own privacy policy.
                </p>
              </div>
            </div>

            <div>
              <h2 className="font-display text-xl text-text-primary tracking-wide mb-3">
                How long we keep it
              </h2>
              <p className="font-body text-text-secondary leading-relaxed">
                We keep your email address for as long as you&apos;re
                subscribed. When you unsubscribe, the emails stop. Ask us to
                delete your address altogether and we will.
              </p>
            </div>

            <div>
              <h2 className="font-display text-xl text-text-primary tracking-wide mb-3">
                Your rights
              </h2>
              <p className="font-body text-text-secondary leading-relaxed mb-3">
                Under GDPR and the UK Data Protection Act 2018, you have the right
                to:
              </p>
              <ul className="list-disc pl-5 space-y-1 font-body text-text-secondary">
                <li>Access the personal data we hold about you</li>
                <li>Correct inaccurate data</li>
                <li>Request deletion of your data</li>
                <li>Object to processing of your data</li>
                <li>Data portability</li>
                <li>Withdraw consent at any time</li>
              </ul>
              <p className="font-body text-text-secondary leading-relaxed mt-3">
                To exercise any of these rights, email us at{" "}
                <a
                  href="mailto:privacy@theulyssesuniverse.com"
                  className="text-gold hover:text-gold-light transition-colors"
                >
                  privacy@theulyssesuniverse.com
                </a>
                .
              </p>
            </div>

            <div>
              <h2 className="font-display text-xl text-text-primary tracking-wide mb-3">
                Children&apos;s privacy
              </h2>
              <p className="font-body text-text-secondary leading-relaxed">
                This website is not directed at children under 13. We don&apos;t
                knowingly collect data from children.
              </p>
            </div>

            <div>
              <h2 className="font-display text-xl text-text-primary tracking-wide mb-3">
                Changes to this policy
              </h2>
              <p className="font-body text-text-secondary leading-relaxed">
                When what the site does changes, we change this page and the
                date at the top.
              </p>
            </div>

            <div>
              <h2 className="font-display text-xl text-text-primary tracking-wide mb-3">
                Contact
              </h2>
              <p className="font-body text-text-secondary leading-relaxed">
                For any privacy-related questions, contact{" "}
                <a
                  href="mailto:privacy@theulyssesuniverse.com"
                  className="text-gold hover:text-gold-light transition-colors"
                >
                  privacy@theulyssesuniverse.com
                </a>
                .
              </p>
              <p className="font-body text-text-secondary leading-relaxed mt-3">
                If you&apos;re not satisfied with our response, you have the right to
                lodge a complaint with the Information Commissioner&apos;s Office (ICO)
                at{" "}
                <a
                  href="https://ico.org.uk"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gold hover:text-gold-light transition-colors"
                >
                  ico.org.uk
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
