/* eslint-disable @next/next/no-img-element */
import { ImageResponse } from "next/og";
import { source } from "@/lib/source";
import { NextRequest } from "next/server";
import { notFound } from "next/navigation";
import { readFile } from "fs/promises";
import { join } from "path";
import { i18n, ogLanguageBlacklist } from "@/lib/i18n";

const promises: Promise<Buffer>[] = [];

// prettier-ignore
{
  // promises.push(readFile(join(process.cwd(), "assets/geist/Geist-Thin.otf")));
  // promises.push(readFile(join(process.cwd(), "assets/geist/Geist-ThinItalic.otf")));
  // promises.push(readFile(join(process.cwd(), "assets/geist/Geist-ExtraLight.otf")));
  // promises.push(readFile(join(process.cwd(), "assets/geist/Geist-ExtraLightItalic.otf")));
  // promises.push(readFile(join(process.cwd(), "assets/geist/Geist-Light.otf")));
  // promises.push(readFile(join(process.cwd(), "assets/geist/Geist-LightItalic.otf")));
  promises.push(readFile(join(process.cwd(), "assets/geist/Geist-Regular.otf")));
  promises.push(readFile(join(process.cwd(), "assets/geist/Geist-RegularItalic.otf")));
  // promises.push(readFile(join(process.cwd(), "assets/geist/Geist-Medium.otf")));
  // promises.push(readFile(join(process.cwd(), "assets/geist/Geist-MediumItalic.otf")));
  promises.push(readFile(join(process.cwd(), "assets/geist/Geist-SemiBold.otf")));
  promises.push(readFile(join(process.cwd(), "assets/geist/Geist-SemiBoldItalic.otf")));
  // promises.push(readFile(join(process.cwd(), "assets/geist/Geist-Bold.otf")));
  // promises.push(readFile(join(process.cwd(), "assets/geist/Geist-BoldItalic.otf")));
  // promises.push(readFile(join(process.cwd(), "assets/geist/Geist-ExtraBold.otf")));
  // promises.push(readFile(join(process.cwd(), "assets/geist/Geist-ExtraBoldItalic.otf")));
  // promises.push(readFile(join(process.cwd(), "assets/geist/Geist-Black.otf")));
  // promises.push(readFile(join(process.cwd(), "assets/geist/Geist-BlackItalic.otf")));

  promises.push(readFile(join(process.cwd(), "public/og.png")));
  promises.push(readFile(join(process.cwd(), "public/branding/hytale/hytale-logo-white.svg")));
  promises.push(readFile(join(process.cwd(), "public/assets/official-documentation/background/content-lower.png")));
}

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ lang: string; slug?: string[] }> },
) {
  const { lang, slug = [] } = await params;

  if (
    !i18n.languages.some((locale) => locale === lang) ||
    ogLanguageBlacklist.includes(lang)
  ) {
    return notFound();
  }

  const page = source.getPage(slug, lang);

  if (!page) {
    return notFound();
  }

  const [
    // Thin,
    // ThinItalic,
    // ExtraLight,
    // ExtraLightItalic,
    // Light,
    // LightItalic,
    Regular,
    RegularItalic,
    // Medium,
    // MediumItalic,
    SemiBold,
    SemiBoldItalic,
    // Bold,
    // BoldItalic,
    // ExtraBold,
    // ExtraBoldItalic,
    // Black,
    // BlackItalic,

    logoImage,
    hytaleLogo,
    contentLowerImage,
  ] = await Promise.all(promises);

  const isOfficialDocumentation = slug.includes("official-documentation");
  const backgroundImage = isOfficialDocumentation
    ? `data:image/png;base64,${contentLowerImage.toString("base64")}`
    : undefined;

  const containerStyle = {
    backgroundColor: isOfficialDocumentation ? "#162039" : "#0a0a0a",
    color: "white",
    height: "100%",
    width: "100%",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    padding: "96px",
    position: "relative",
    overflow: "hidden",
  } as const;

  const titleStyle = {
    fontSize: 64,
    fontWeight: 600,
    ...(isOfficialDocumentation
      ? {
          color: "transparent",
          backgroundImage: "linear-gradient(#ffe98d, #e19f27)",
          backgroundClip: "text",
          WebkitBackgroundClip: "text",
        }
      : { color: "white" }),
  } as const;

  const authors = page.data.authors ?? [];
  const descriptionStyle = {
    display: "block",
    lineClamp: (page.data.title?.length ?? 0) > 30 && authors.length ? 2 : 3,
    fontSize: 40,
    fontWeight: 400,
    color: "lightgray",
  } as const;

  const authorList = new Intl.ListFormat(lang, { type: "conjunction" });

  return new ImageResponse(
    <div style={containerStyle}>
      {backgroundImage ? (
        <img
          src={backgroundImage}
          alt=""
          width={1340}
          height={763}
          // Keep the embedded corner branding above the visible canvas.
          style={{ position: "absolute", top: -130, left: -70 }}
        />
      ) : null}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          alignSelf: "flex-start",
          gap: 28,
        }}
      >
        {isOfficialDocumentation && (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 28,
              color: "white",
              fontSize: 40,
            }}
          >
            <img
              src={`data:image/svg+xml;base64,${hytaleLogo.toString("base64")}`}
              alt="Hytale"
              width={350}
              height={197}
              style={{ margin: "-55px -52px" }}
            />
            ×
          </div>
        )}
        <img
          src={`data:image/png;base64,${logoImage.toString("base64")}`}
          alt="HytaleModding"
          width={300}
          height={100}
          style={{ margin: "-6px -27px" }}
        />
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "16px",
          position: "relative",
        }}
      >
        <span style={{ ...titleStyle, display: "block", lineClamp: 2 }}>
          {page.data.title}
        </span>
        {page.data.description && (
          <span style={descriptionStyle}>{page.data.description}</span>
        )}
      </div>
      {authors.length > 0 && (
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "baseline",
            fontSize: 30,
            color: "#aaa",
          }}
        >
          <span style={{ marginRight: 8 }}>by</span>
          {authorList
            .formatToParts(authors.map(({ name }) => name))
            .map(({ type, value }, index) =>
              type === "element" ? (
                <span key={index} style={{ color: "white", fontWeight: 600 }}>
                  {value}
                </span>
              ) : (
                <span
                  key={index}
                  style={{
                    marginLeft: value.startsWith(" ") ? 8 : 0,
                    marginRight: value.endsWith(" ") ? 8 : 0,
                  }}
                >
                  {value.trim()}
                </span>
              ),
            )}
        </div>
      )}
    </div>,
    {
      fonts: [
        // { name: "Geist", data: Thin, weight: 100, style: "normal" },
        // { name: "Geist", data: ThinItalic, weight: 100, style: "italic" },
        // { name: "Geist", data: ExtraLight, weight: 200, style: "normal" },
        // { name: "Geist", data: ExtraLightItalic, weight: 200, style: "italic" },
        // { name: "Geist", data: Light, weight: 300, style: "normal" },
        // { name: "Geist", data: LightItalic, weight: 300, style: "italic" },
        { name: "Geist", data: Regular, weight: 400, style: "normal" },
        { name: "Geist", data: RegularItalic, weight: 400, style: "italic" },
        // { name: "Geist", data: Medium, weight: 500, style: "normal" },
        // { name: "Geist", data: MediumItalic, weight: 500, style: "italic" },
        { name: "Geist", data: SemiBold, weight: 600, style: "normal" },
        { name: "Geist", data: SemiBoldItalic, weight: 600, style: "italic" },
        // { name: "Geist", data: Bold, weight: 700, style: "normal" },
        // { name: "Geist", data: BoldItalic, weight: 700, style: "italic" },
        // { name: "Geist", data: ExtraBold, weight: 800, style: "normal" },
        // { name: "Geist", data: ExtraBoldItalic, weight: 800, style: "italic" },
        // { name: "Geist", data: Black, weight: 900, style: "normal" },
        // { name: "Geist", data: BlackItalic, weight: 900, style: "italic" },
      ],
    },
  );
}

export const dynamic = "force-static";
export const revalidate = 86400;

export function generateStaticParams() {
  return [];
}
