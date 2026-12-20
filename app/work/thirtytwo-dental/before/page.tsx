import type { Metadata, Viewport } from "next";

/**
 * The "before" half of the clinic redesign case study.
 *
 * Built badly on purpose, and every fault here is one taken from real
 * small-business sites rather than invented for effect:
 *
 *   - a fixed 980px layout with the viewport pinned, so phones zoom out
 *   - a 5.9 MB untouched hero photo, loaded eagerly at full resolution
 *   - a render-blocking synchronous script before any content
 *   - body text at 13px in light grey on white
 *   - the phone number as an image, so it cannot be tapped or copied
 *   - form inputs with placeholders instead of labels
 *   - no meta description, one h1 competing with three others
 *
 * It exists to be measured against /work/thirtytwo-dental. Do not "fix"
 * anything on this page — the numbers in the case study come from it.
 */

export const metadata: Metadata = {
  title: { absolute: "Thirty-Two Dental Clinic - Home" },
  robots: { index: false, follow: false },
};

// Pinning the viewport is the single biggest reason an old small-business
// site is unusable on a phone.
export const viewport: Viewport = {
  width: 980,
  initialScale: 1,
  userScalable: true,
};

const nav = ["Home", "About Us", "Our Services", "Gallery", "Testimonials", "Contact Us"];

export default function Before() {
  return (
    <div
      style={{
        fontFamily: '"Times New Roman", Times, serif',
        background: "#ffffff",
        width: 980,
        margin: "0 auto",
      }}
    >
      {/* Blocks the parser before a single pixel of content is painted —
          the classic "we added a plugin" tax. */}
      <script
        dangerouslySetInnerHTML={{
          __html: `var t = Date.now(); while (Date.now() - t < 450) {}`,
        }}
      />

      <p
        style={{
          margin: 0,
          padding: "6px 10px",
          background: "#111113",
          color: "#ffffff",
          font: '12px/1.5 system-ui, sans-serif',
        }}
      >
        Demonstration page. Thirty-Two Dental is an invented clinic, and this
        page was built deliberately badly as the &ldquo;before&rdquo; half of a
        redesign case study.{" "}
        <a href="/work/thirtytwo-dental/case-study" style={{ color: "#8fb8ff" }}>
          Read the case study
        </a>
      </p>

      <table
        width="980"
        cellPadding={0}
        cellSpacing={0}
        style={{ borderCollapse: "collapse" }}
      >
        <tbody>
          <tr>
            <td
              style={{
                background: "linear-gradient(#1b5e9e, #0d3b6b)",
                padding: "14px 18px",
              }}
            >
              <table width="944" cellPadding={0} cellSpacing={0}>
                <tbody>
                  <tr>
                    <td>
                      <span
                        style={{
                          color: "#ffffff",
                          fontSize: 30,
                          fontWeight: "bold",
                          textShadow: "2px 2px 3px #000000",
                        }}
                      >
                        Thirty-Two Dental Clinic
                      </span>
                      <br />
                      <span style={{ color: "#a9c9e6", fontSize: 13, fontStyle: "italic" }}>
                        &ldquo;Your Smile Is Our First Priority&rdquo;
                      </span>
                    </td>
                    <td align="right">
                      {/* Phone number as an image: not selectable, not
                          tappable, invisible to search engines. */}
                      <svg width="210" height="44" role="img">
                        <rect width="210" height="44" fill="#ffffff" rx="3" />
                        <text
                          x="105"
                          y="28"
                          textAnchor="middle"
                          fontFamily="Times New Roman, serif"
                          fontSize="19"
                          fontWeight="bold"
                          fill="#0d3b6b"
                        >
                          Call 022-4000-0000
                        </text>
                      </svg>
                    </td>
                  </tr>
                </tbody>
              </table>
            </td>
          </tr>

          <tr>
            <td style={{ background: "#e6eef6", borderBottom: "2px solid #c3d4e4" }}>
              {nav.map((item, i) => (
                <a
                  key={item}
                  href="#"
                  style={{
                    display: "inline-block",
                    padding: "5px 9px",
                    fontSize: 12,
                    color: "#2a6aa8",
                    textDecoration: "underline",
                    borderLeft: i === 0 ? "none" : "1px solid #c3d4e4",
                  }}
                >
                  {item}
                </a>
              ))}
            </td>
          </tr>

          <tr>
            <td>
              {/* 3200x2133, 5.9 MB, scaled down in the browser. */}
              {/* A missing alt attribute is one of the faults the case study
                  measures, so both rules are off here on purpose. */}
              {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
              <img
                src="/case-studies/clinic/clinic-hero-unoptimized.jpg"
                width="980"
                height="420"
                style={{ display: "block", objectFit: "cover" }}
              />
            </td>
          </tr>

          <tr>
            <td style={{ padding: "18px" }}>
              <h1 style={{ fontSize: 22, color: "#0d3b6b", margin: "0 0 4px" }}>
                Welcome To Our Website
              </h1>
              <h1 style={{ fontSize: 15, color: "#777777", margin: "0 0 14px" }}>
                Dental Clinic in Andheri West, Mumbai
              </h1>

              <p style={{ fontSize: 13, color: "#999999", lineHeight: 1.45, margin: "0 0 10px" }}>
                Thirty-Two Dental Clinic is a multi speciality dental clinic
                established with a vision to provide world class dental
                treatment to all our esteemed patients. We are having state of
                the art infrastructure with latest technology equipments and a
                team of highly qualified and experienced doctors who are
                dedicated towards providing the best possible treatment with
                utmost care and hygiene maintained at all times as per
                international protocols and standards.
              </p>
              <p style={{ fontSize: 13, color: "#999999", lineHeight: 1.45, margin: "0 0 10px" }}>
                We offer a complete range of dental services under one roof
                including general dentistry, cosmetic dentistry, orthodontics,
                implantology, paediatric dentistry, periodontics, endodontics
                and oral surgery. Kindly go through our website to know more
                about our clinic and the services offered by us. For any
                queries please feel free to contact us on the number mentioned
                above during our working hours.
              </p>

              <h1 style={{ fontSize: 15, color: "#0d3b6b", margin: "16px 0 8px" }}>
                Our Services
              </h1>
              <table width="944" cellPadding={6} cellSpacing={0} style={{ fontSize: 12 }}>
                <tbody>
                  <tr>
                    {["Root Canal", "Implants", "Braces", "Whitening"].map((s) => (
                      <td
                        key={s}
                        align="center"
                        style={{
                          border: "1px solid #dddddd",
                          background: "#f7f9fb",
                          color: "#8a8a8a",
                        }}
                      >
                        {s}
                        <br />
                        <a href="#" style={{ fontSize: 11, color: "#6f9fcb" }}>
                          click here
                        </a>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>

              <h1 style={{ fontSize: 15, color: "#0d3b6b", margin: "18px 0 8px" }}>
                Enquiry Form
              </h1>
              <form action="#" style={{ fontSize: 12 }}>
                <input placeholder="Name" style={{ width: 200, fontSize: 11, marginRight: 6 }} />
                <input placeholder="Email" style={{ width: 200, fontSize: 11, marginRight: 6 }} />
                <input placeholder="Phone" style={{ width: 140, fontSize: 11, marginRight: 6 }} />
                <br />
                <textarea
                  placeholder="Your Message"
                  rows={3}
                  style={{ width: 560, fontSize: 11, marginTop: 6 }}
                />
                <br />
                <input
                  type="submit"
                  value="SUBMIT"
                  style={{ fontSize: 11, padding: "2px 10px", marginTop: 6 }}
                />
              </form>
            </td>
          </tr>

          <tr>
            <td
              style={{
                background: "#0d3b6b",
                color: "#7f9fc0",
                fontSize: 11,
                padding: "10px 18px",
              }}
            >
              Copyright © Thirty-Two Dental Clinic. All Rights Reserved. |
              Designed &amp; Maintained By Web Solutions
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
