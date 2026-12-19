import { MapPin, Phone, ExternalLink } from 'lucide-react';

export function RecommendedCounseling() {
  return (
    <section
      id="counseling-resources"
      className="bg-[#FAF7F2] border-t border-[#E4DDD1] py-14 sm:py-16 lg:py-20"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold tracking-wide text-[#5B7B6D]">
            Trusted Local Resources
          </p>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#24201E]">
            Recommended Counseling &amp; Recovery Guidance.
          </h2>
          <p className="mt-3 text-base sm:text-lg text-[#57514D] leading-relaxed">
            In addition to peer-led fellowship at TLC Recovery House, Crystal recommends these trusted local professionals for counseling, assessments, and recovery guidance.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {/* Angela Shadden Counseling */}
          <article className="bg-[#F2ECE1] border border-[#E4DDD1] rounded-2xl p-6 sm:p-7 flex flex-col justify-between shadow-[0_2px_14px_rgba(36,32,30,0.03)]">
            <div>
              <p className="text-xs font-semibold tracking-wide text-[#B85D43]">
                Counseling · Decatur, AL
              </p>

              <h3 className="mt-1.5 font-serif text-2xl font-semibold text-[#24201E] leading-snug">
                Angela Shadden Counseling
              </h3>

              <div className="mt-4 flex items-start gap-2.5 text-sm text-[#57514D] leading-relaxed">
                <MapPin className="w-4 h-4 text-[#5B7B6D] shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <p className="text-[#24201E] font-medium">1629 4th Avenue Southeast</p>
                  <p>Suite 113</p>
                  <p>Decatur, AL 35601</p>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-[#E4DDD1]">
              <a
                href="https://www.psychologytoday.com/us/therapists/angela-shadden-decatur-al/873235"
                target="_blank"
                rel="noopener noreferrer"
                className="group w-full inline-flex items-center justify-between gap-2 px-4 py-3 rounded-lg bg-[#FAF7F2] border border-[#E4DDD1] hover:border-[#2C4A3E] hover:bg-[#E6EFEA]/60 text-sm font-semibold text-[#24201E] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2C4A3E]"
              >
                <span className="truncate">View on Psychology Today</span>
                <ExternalLink
                  className="w-4 h-4 text-[#2C4A3E] shrink-0 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </article>

          {/* McLemore Consulting */}
          <article className="bg-[#F2ECE1] border border-[#E4DDD1] rounded-2xl p-6 sm:p-7 flex flex-col justify-between shadow-[0_2px_14px_rgba(36,32,30,0.03)]">
            <div>
              <p className="text-xs font-semibold tracking-wide text-[#B85D43]">
                Veteran Owned · Veteran Operated
              </p>

              <h3 className="mt-1.5 font-serif text-2xl font-semibold text-[#24201E] leading-snug">
                McLemore Consulting
              </h3>

              <p className="mt-3 text-sm sm:text-base font-medium text-[#24201E]">
                Guidance for Drug &amp; Alcohol Recovery
              </p>

              <p className="mt-1 text-sm text-[#57514D]">
                Assessments · Referrals · Treatment Services
              </p>

              <div className="mt-4 flex items-start gap-2.5 text-sm">
                <Phone className="w-4 h-4 text-[#5B7B6D] shrink-0 mt-0.5" aria-hidden="true" />
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 tabular-nums">
                  <a
                    href="tel:+12564322781"
                    className="font-semibold text-[#2C4A3E] hover:text-[#B85D43] underline decoration-[#C98A3A] underline-offset-4 transition-colors whitespace-nowrap"
                  >
                    256-432-2781
                  </a>
                  <span className="text-[#57514D]">or</span>
                  <a
                    href="tel:+12564322782"
                    className="font-semibold text-[#2C4A3E] hover:text-[#B85D43] underline decoration-[#C98A3A] underline-offset-4 transition-colors whitespace-nowrap"
                  >
                    256-432-2782
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-[#E4DDD1]">
              <a
                href="https://www.facebook.com/profile.php?id=100063827702028&mibextid=wwXIfr&rdid=KYqXMmbPCuYxhowD&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F1A8x2v1EoK%2F%3Fmibextid%3DwwXIfr#"
                target="_blank"
                rel="noopener noreferrer"
                className="group w-full inline-flex items-center justify-between gap-2 px-4 py-3 rounded-lg bg-[#FAF7F2] border border-[#E4DDD1] hover:border-[#2C4A3E] hover:bg-[#E6EFEA]/60 text-sm font-semibold text-[#24201E] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2C4A3E]"
              >
                <span className="truncate">Visit on Facebook</span>
                <ExternalLink
                  className="w-4 h-4 text-[#2C4A3E] shrink-0 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
