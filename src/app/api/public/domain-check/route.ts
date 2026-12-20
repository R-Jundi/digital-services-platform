import dns from "dns/promises";
import { NextResponse } from "next/server";
import { z } from "zod";
import { getServices } from "@/lib/data";

const Schema = z.object({
  query: z.string().min(1).max(120),
});

const SUPPORTED_TLDS = [
  { tld: ".com", defaultUsd: 18, defaultJod: 13, slug: "domain-com-registration" },
  { tld: ".jo", defaultUsd: 85, defaultJod: 60, slug: "domain-jo-registration" },
  { tld: ".com.jo", defaultUsd: 85, defaultJod: 60, slug: "domain-jo-registration" },
  { tld: ".net", defaultUsd: 19, defaultJod: 14, slug: "domain-com-registration" },
  { tld: ".org", defaultUsd: 19, defaultJod: 14, slug: "domain-com-registration" },
  { tld: ".io", defaultUsd: 95, defaultJod: 68, slug: "domain-tech-ai-io-bundle" },
  { tld: ".ai", defaultUsd: 95, defaultJod: 68, slug: "domain-tech-ai-io-bundle" },
];

async function checkDomainDns(domain: string): Promise<"available" | "taken"> {
  try {
    await Promise.race([
      dns.resolveAny(domain),
      new Promise((_, reject) => setTimeout(() => reject(new Error("timeout")), 1800)),
    ]);
    return "taken";
  } catch (err: unknown) {
    const code = (err as { code?: string })?.code;
    if (code === "ENOTFOUND" || code === "ENODATA") {
      try {
        await Promise.race([
          dns.resolveNs(domain),
          new Promise((_, reject) => setTimeout(() => reject(new Error("timeout")), 1500)),
        ]);
        return "taken";
      } catch {
        return "available";
      }
    }
    return "available";
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = Schema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid domain query" }, { status: 400 });
    }

    const cleaned = parsed.data.query
      .trim()
      .toLowerCase()
      .replace(/^https?:\/\//, "")
      .replace(/^www\./, "")
      .replace(/\/.*$/, "");

    const matchedTld = SUPPORTED_TLDS.find((t) => cleaned.endsWith(t.tld));
    const baseName = (matchedTld ? cleaned.slice(0, -matchedTld.tld.length) : cleaned.split(".")[0])
      .replace(/[^a-z0-9-]/g, "")
      .replace(/^-+|-+$/g, "");

    if (!baseName || baseName.length < 2) {
      return NextResponse.json(
        { error: "Please enter at least 2 alphanumeric characters." },
        { status: 400 }
      );
    }

    const domainServices = getServices({ activeOnly: true, category: "domain" });
    const serviceBySlug = new Map(domainServices.map((s) => [s.slug, s]));

    const orderedTlds = matchedTld
      ? [matchedTld, ...SUPPORTED_TLDS.filter((t) => t.tld !== matchedTld.tld)]
      : SUPPORTED_TLDS;

    const results = await Promise.all(
      orderedTlds.map(async (item) => {
        const domain = `${baseName}${item.tld}`;
        const status = await checkDomainDns(domain);
        const svc = serviceBySlug.get(item.slug);
        return {
          domain,
          tld: item.tld,
          status,
          price_usd: svc?.price_usd ?? item.defaultUsd,
          price_jod: svc?.price_jod ?? item.defaultJod,
          service_id: svc?.id ?? null,
          service_slug: svc?.slug ?? item.slug,
        };
      })
    );

    return NextResponse.json({ baseName, results });
  } catch {
    return NextResponse.json({ error: "Domain check failed" }, { status: 500 });
  }
}
