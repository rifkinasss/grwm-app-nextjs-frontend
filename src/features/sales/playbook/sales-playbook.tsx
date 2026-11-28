import Form from "next/form";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, BadgeCheck, Bike, BookCopy, BookOpen, CalendarCheck, ChevronLeft, ChevronRight, FileText, Search, UsersRound, Video, Wallet } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { playbookCategories } from "./categories";
import { nonSalesPlaybookPath, paginateGuides, playbookPageSize, playbookPath, type PlaybookGuide } from "./model";

const videoUrl = "https://drive.google.com/file/d/1ESdk1I_t4Kh58uHRneoe5Ugj26-Y7RYW/view?usp=sharing";

function guideIcon(title: string, nonSales: boolean) {
  if (nonSales && /video kasir|pembayaran|tagihan|uang|kuitansi/i.test(title)) return Wallet;
  if (/loyalty/i.test(title) && !/tier/i.test(title)) return BadgeCheck;
  if (/jadwal|monitoring/i.test(title)) return CalendarCheck;
  if (/motor|produk|riding test/i.test(title)) return Bike;
  if (/konsumen|pelanggan/i.test(title)) return UsersRound;
  return FileText;
}

function categoryLabel(category: string) {
  return playbookCategories.find(({ id }) => id === category)?.label ?? "Semua Panduan";
}

export function SalesPlaybook({ guides, category, query, requestedPage, guide, video = false, nonSales = false }: {
  guides: PlaybookGuide[] | null;
  category: string;
  query: string;
  requestedPage: string;
  guide?: PlaybookGuide;
  video?: boolean;
  nonSales?: boolean;
}) {
  const basePath = nonSales ? nonSalesPlaybookPath : playbookPath;
  const categoryParam = nonSales ? "role" : "category";
  const materialCount = nonSales ? guides?.filter((item) => item.category === category).length : guides?.length;
  const results = paginateGuides(guides ?? [], category, query, requestedPage);

  function href(page = results.page, suffix = "") {
    const params = new URLSearchParams();
    if (category) params.set(categoryParam, category);
    if (query) params.set("q", query);
    if (page > 1) params.set("page", String(page));
    return params.size ? `${basePath}${suffix}?${params}` : basePath + suffix;
  }

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-center justify-between gap-3 sm:gap-5">
        <div>
          <p className="mb-2 flex items-center gap-1 text-[11px] font-extrabold tracking-[.09em] text-primary"><BookOpen className="size-3" aria-hidden="true" /> {nonSales ? "NON SALES KNOWLEDGE" : "SALES KNOWLEDGE"}</p>
          <h1 className="mb-1.5 text-2xl font-extrabold tracking-tight sm:text-[28px]">{nonSales ? "Non Sales Playbook" : "Sales Playbook"}</h1>
          <p className="text-[13px] leading-relaxed text-muted-foreground">Kumpulan SOP, panduan, dan tutorial {nonSales ? `kerja ${category}` : "penjualan Honda"} yang praktis dan mudah dipahami.</p>
        </div>
        {guides && <p className="flex shrink-0 items-center gap-2 rounded-[10px] bg-red-50 px-4 py-3 text-xs font-bold text-primary"><BookCopy className="size-4" aria-hidden="true" />{materialCount} Materi</p>}
      </header>

      {video ? (
        <section className="rounded-[14px] border bg-card p-5 sm:p-6">
          <h2 className="flex items-center gap-2 text-xl font-extrabold"><Video className="size-5 text-primary" aria-hidden="true" /> Video Sales Playbook</h2>
          <p className="my-4 text-sm text-muted-foreground">Pelajari alur Sales Playbook dari awal sampai akhir.</p>
          <a href={videoUrl} target="_blank" rel="noreferrer" className={buttonVariants({ className: "min-h-11" })}>Buka video di Google Drive <span className="sr-only">(tab baru)</span></a>
        </section>
      ) : guide ? (
        <article className="space-y-5">
          <Link href={href()} className={buttonVariants({ variant: "outline", className: "min-h-11 gap-2 bg-card" })}><ArrowLeft aria-hidden="true" /> Kembali ke Daftar Panduan</Link>
          <div className="rounded-[14px] border bg-card p-5 sm:p-6">
            <p className="mb-2 text-xs font-semibold text-primary">SOP · {nonSales ? guide.category : categoryLabel(guide.category)}</p>
            <h2 className="text-xl font-extrabold sm:text-2xl">{guide.title}</h2>
            {guide.steps.length > 0 && (
              <>
                <h3 className="mt-6 mb-3 text-sm font-bold">Langkah-langkah</h3>
                <ol role="list" className="space-y-3">
                  {guide.steps.map((step, index) => (
                    <li key={index} className="flex items-start gap-3 border-b border-slate-100 py-2.5 text-sm leading-relaxed last:border-0">
                      <span className="grid size-6 shrink-0 place-items-center rounded-full bg-red-50 text-xs font-bold text-primary" aria-hidden="true">{index + 1}</span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </>
            )}
            {guide.media?.kind === "video" && (
              <a href={guide.media.url} target="_blank" rel="noreferrer" className={buttonVariants({ className: "mt-5 min-h-11" })}>
                <Video aria-hidden="true" /> Buka video di Google Drive <span className="sr-only">(tab baru)</span>
              </a>
            )}
            {guide.media?.kind === "image" && (
              <a href={guide.media.url} target="_blank" rel="noreferrer" className="mt-5 block w-fit rounded-lg focus-visible:outline-2 focus-visible:outline-primary">
                <Image src={guide.media.url} alt="Skrip Telepon Admin CRM. Buka gambar ukuran penuh di tab baru." width={1600} height={824} unoptimized className="h-auto max-w-full rounded-lg" />
              </a>
            )}
          </div>
        </article>
      ) : guides ? (
        <section aria-labelledby="playbook-list-heading" className="space-y-4">
          <Form action={basePath} role="search" className="relative w-full max-w-[470px]">
            {category && <input type="hidden" name={categoryParam} value={category} />}
            <Input key={query} name="q" type="search" defaultValue={query} maxLength={120} aria-label="Cari judul SOP atau topik" placeholder="Cari judul SOP atau topik..." className="h-11 rounded-[10px] border bg-card pr-3 pl-11 text-base shadow-none md:text-xs" />
            <button type="submit" aria-label="Cari panduan" className="absolute inset-y-0 left-0 grid w-11 place-items-center rounded-[10px] text-slate-500 hover:text-primary"><Search className="size-[18px]" aria-hidden="true" /></button>
          </Form>
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 id="playbook-list-heading" className="scroll-mt-24 text-base font-extrabold">{category && !nonSales ? categoryLabel(category) : "Daftar Panduan"}</h2>
            <p className="text-xs text-muted-foreground">{results.count} ditemukan</p>
          </div>

          {results.guides.length ? (
            <ul className="space-y-2.5">
              {results.guides.map((item) => {
                const Icon = guideIcon(item.title, nonSales);
                return (
                  <li key={item.id}>
                    <Link href={href(results.page, `/${item.id}`)} prefetch={false} className="flex min-h-[75px] items-center gap-3 rounded-xl border bg-card p-3 hover:border-red-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:px-4">
                      <span className="grid size-[43px] shrink-0 place-items-center rounded-[10px] bg-[#eff1f4] text-slate-700"><Icon className="size-5" aria-hidden="true" /></span>
                      <span className="min-w-0 flex-1">
                        <strong className="block text-[13px] leading-5 font-extrabold">{item.title}</strong>
                        <span className="mt-1 block text-[11px] text-muted-foreground">SOP · {nonSales ? item.category : categoryLabel(item.category)}</span>
                      </span>
                      <ChevronRight className="size-4 shrink-0 text-primary" aria-hidden="true" />
                    </Link>
                  </li>
                );
              })}
            </ul>
          ) : <p className="rounded-xl border bg-card p-5 text-sm text-muted-foreground">Tidak ada panduan yang cocok. Coba kata kunci lain.</p>}

          {results.pageCount > 1 && (
            <nav aria-label="Halaman panduan" className="flex flex-wrap items-center justify-between gap-3 rounded-xl border bg-card p-3">
              <p className="text-xs text-muted-foreground">Menampilkan {(results.page - 1) * playbookPageSize + 1}–{Math.min(results.page * playbookPageSize, results.count)} dari {results.count}</p>
              <div className="flex items-center gap-2">
                {results.page > 1 && <Link href={`${href(results.page - 1)}#playbook-list-heading`} aria-label="Halaman sebelumnya" className={buttonVariants({ variant: "outline", className: "size-11 bg-card" })}><ChevronLeft aria-hidden="true" /></Link>}
                <span className="px-2 text-xs font-semibold">Halaman {results.page} dari {results.pageCount}</span>
                {results.page < results.pageCount && <Link href={`${href(results.page + 1)}#playbook-list-heading`} aria-label="Halaman berikutnya" className={buttonVariants({ variant: "outline", className: "size-11 bg-card" })}><ChevronRight aria-hidden="true" /></Link>}
              </div>
            </nav>
          )}
        </section>
      ) : <p className="rounded-xl border bg-card p-5 text-sm text-muted-foreground">Panduan belum tersedia. Integrasi Google Sheets masih tertunda.</p>}
    </div>
  );
}
