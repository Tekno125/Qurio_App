"use client";
import Image from "next/image";
import Link from "next/link";
import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import { Card, CardHeader, CardContent, CardTitle } from "@/components/ui/card";

import { cn } from "@/lib/utils";

import {
  IconArrowRight,
  IconArrowUp,
  IconBrandInstagram,
  IconBrandX,
  IconBrandYoutube,
  IconBolt,
  IconChartBar,
  IconCheck,
  IconChevronDown,
  IconCircleCheck,
  IconDeviceMobile,
  IconDownload,
  IconFileDownload,
  IconMenu2,
  IconRefresh,
  IconShieldCheck,
  IconTrendingUp,
  IconUserPlus,
  IconUsers,
  IconX,
  type Icon,
} from "@tabler/icons-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AccessForm } from "@/components/AccessForm";
import { ThemeToggle } from "@/components/ThemeToggle";

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

// Heading section versi redesign Figma: rata kiri, tanpa eyebrow.
function SectionHeading({
  title,
  description,
}: {
  title: ReactNode;
  description?: string;
}) {
  return (
    <div className="max-w-[720px]">
      <h2 className="m-0 text-balance text-[32px] leading-[40px] font-bold tracking-[-0.03em] text-foreground sm:text-[40px] sm:leading-[48px]">
        {title}
      </h2>
      {description && (
        <p className="mt-4 max-w-[640px] text-pretty text-lg leading-[29px] text-muted-foreground">
          {description}
        </p>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Data                                                                */
/* ------------------------------------------------------------------ */

const featureCards: [Icon, string, string][] = [
  [
    IconChartBar,
    "Dua Mode Sesi",
    "Pilih Sesi Quiz untuk penilaian, atau Sesi Interaktif untuk diskusi, brainstorming, dan ice breaker.",
  ],
  [
    IconBolt,
    "Real-time WebSocket",
    "Respons siswa muncul otomatis di layar guru tanpa refresh, dengan latensi di bawah 0,2 detik.",
  ],
  [
    IconTrendingUp,
    "Analitik Kelas Lengkap",
    "Skor rata-rata, tingkat kehadiran, topik tersulit, dan peringkat siswa dalam satu dashboard.",
  ],
  [
    IconFileDownload,
    "Ekspor CSV & PDF",
    "Unduh laporan lengkap dalam format CSV untuk analisis Excel, atau PDF untuk arsip dan rapor.",
  ],
];

const trustPoints: [Icon, string, string][] = [
  [
    IconDeviceMobile,
    "Tanpa unduh aplikasi",
    "Siswa cukup membuka tautan dari HP atau laptop apa pun.",
  ],
  [
    IconShieldCheck,
    "Data siswa seminimal mungkin",
    "Siswa tidak perlu membuat akun. Cukup kode kelas, nama, dan nomor absen.",
  ],
  [
    IconUsers,
    "Dirancang untuk ruang kelas nyata",
    "Dari kelas kecil sampai ruang penuh, semua suara tetap terbaca.",
  ],
];

const teacherBenefits = [
  "Gratis tanpa kartu kredit",
  "Tanpa unduh aplikasi",
  "Sesi pertama siap dalam 1 menit",
];

const steps: [string, string, string][] = [
  ["1", "Guru Membuat Sesi", "Siapkan pertanyaan dan pilih mode interaksi."],
  [
    "2",
    "Siswa Memasukkan Kode",
    "Siswa bergabung dengan 6 digit kode tanpa login.",
  ],
  [
    "3",
    "Qurio Membaca Pola",
    "Lihat insight, rekomendasi, dan hasil secara instan.",
  ],
];

const faqs: [string, string][] = [
  [
    "Apakah siswa harus mengunduh aplikasi atau membuat akun?",
    "Tidak. Siswa bergabung lewat browser dengan memasukkan kode kelas, nama, dan nomor absen. Tidak ada aplikasi yang perlu diunduh dan tidak ada akun yang perlu dibuat.",
  ],
  [
    "Apa bedanya Sesi Quiz dan Sesi Interaktif?",
    "Sesi Quiz dipakai untuk penilaian dengan skor dan peringkat. Sesi Interaktif dipakai untuk diskusi, brainstorming, dan ice breaker lewat word cloud, Q&A, dan polling.",
  ],
  [
    "Seberapa cepat respons siswa muncul di layar guru?",
    "Respons muncul otomatis lewat koneksi real-time tanpa perlu menyegarkan halaman, dengan latensi di bawah 0,2 detik.",
  ],
  [
    "Bisakah saya menyimpan hasil kelas untuk arsip atau rapor?",
    "Bisa. Laporan sesi dapat diekspor dalam format CSV untuk dianalisis di Excel, atau PDF untuk arsip dan rapor.",
  ],
  [
    "Apakah Qurio gratis?",
    "Anda bisa mendaftar tanpa kartu kredit dan membuat sesi pertama dalam sekitar satu menit.",
  ],
];

const marqueeItems = [
  "Qurio: Transparansi Intelektual Murid",
  "Tanpa download aplikasi & tanpa login siswa",
  "Real-time WebSocket, respons di bawah 0,2 detik",
  "Quiz, word cloud, Q&A, polling dalam satu platform",
];

const footerLinks = [
  ["Fitur", "#features"],
  ["Cara Kerja", "#modes"],
  ["FAQ", "#faq"],
  ["Untuk Guru", "#daftar-guru"],
] as const;

const footerAccountLinks = [
  ["Daftar", "/register"],
  ["Masuk", "/login"],
] as const;

const footerLegalLinks = [
  ["Privasi", "/privasi"],
  ["Syarat", "/syarat"],
] as const;

type PreviewTab = "quiz" | "interactive";

function DashboardPreview() {
  const [activeTab, setActiveTab] = useState<PreviewTab>("quiz");

  const selectTab = (tab: PreviewTab) => {
    setActiveTab(tab);
    document.getElementById(`preview-tab-${tab}`)?.focus();
  };

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
      event.preventDefault();
      selectTab(activeTab === "quiz" ? "interactive" : "quiz");
    } else if (event.key === "Home") {
      event.preventDefault();
      selectTab("quiz");
    } else if (event.key === "End") {
      event.preventDefault();
      selectTab("interactive");
    }
  };

  const stats =
    activeTab === "quiz"
      ? [
          ["Total Siswa", "24", "Siswa yang ikut sesi"],
          ["Rata-rata Skor Kuis", "78%", "Dari jawaban yang dinilai"],
          ["Tingkat Kehadiran", "92%", "Rata-rata per sesi"],
          ["Sesi Dianalisis", "8", "Sesi mode Quiz"],
        ]
      : [
          ["Total Sesi Interaktif", "6", "Sesi tanpa penilaian"],
          ["Total Partisipasi", "124", "Kehadiran di seluruh sesi"],
          ["Rata-rata Peserta", "21", "Siswa per sesi"],
          [
            "Aktivitas Digunakan",
            "—",
            "Segera hadir (Word Cloud, Q&A, Polling)",
          ],
        ];

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-card shadow-[0_2px_4px_color-mix(in_oklch,var(--color-slate-900)_4%,transparent),0_32px_64px_-24px_color-mix(in_oklch,var(--color-brand-700)_20%,transparent)]">
      <div className="flex h-12 items-center justify-between gap-3 border-b border-border bg-secondary px-6">
        <div className="flex items-center gap-2" aria-hidden="true">
          <span className="size-2.5 rounded-full bg-rose-300" />
          <span className="size-2.5 rounded-full bg-amber-300" />
          <span className="size-2.5 rounded-full bg-emerald-300" />
        </div>
        <span className="rounded-full bg-brand-100 px-3 py-1 text-xs font-bold text-primary">
          Contoh tampilan · Data simulasi
        </span>
      </div>

      <div className="min-w-0 p-4 sm:p-7">
          <div className="flex flex-col gap-3 xl:flex-row xl:items-start xl:justify-between">
            <div>
              <h3 className="m-0 text-xl font-bold tracking-tight text-foreground sm:text-2xl">
                Analitik Kelas
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                Pantau pemahaman dan keaktifan siswa di seluruh sesi kelas Anda
              </p>
            </div>
            <div
              className="flex flex-wrap gap-2 justify-end"
              aria-label="Aksi contoh"
            >
              <span className="inline-flex h-9 items-center gap-1.5 rounded-md border border-border bg-background px-2.5 text-xs font-medium text-muted-foreground">
                <IconRefresh className="size-4" />
                Muat ulang
              </span>
              <span className="inline-flex h-9 items-center gap-1.5 rounded-md border border-border bg-background px-2.5 text-xs font-medium text-muted-foreground">
                <IconDownload className="size-4" />
                Ekspor CSV
              </span>
              <span className="inline-flex h-9 items-center gap-1.5 rounded-md border border-border bg-background px-2.5 text-xs font-medium text-muted-foreground">
                <IconDownload className="size-4" />
                Ekspor PDF
              </span>
            </div>
          </div>

          <div
            className="mt-5 flex border-b border-border"
            role="tablist"
            aria-label="Contoh tab analitik"
          >
            {(
              [
                ["quiz", "Performa Quiz"],
                ["interactive", "Engagement Interaktif"],
              ] as const
            ).map(([tab, label]) => (
              <button
                key={tab}
                id={`preview-tab-${tab}`}
                type="button"
                role="tab"
                aria-selected={activeTab === tab}
                aria-controls="preview-tabpanel"
                tabIndex={activeTab === tab ? 0 : -1}
                onClick={() => setActiveTab(tab)}
                onKeyDown={handleTabKeyDown}
                className={cn(
                  "-mb-px inline-flex min-h-11 items-center border-b-2 px-3 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:px-4 sm:text-sm",
                  activeTab === tab
                    ? "border-primary text-foreground"
                    : "border-transparent text-muted-foreground hover:text-foreground",
                )}
              >
                {label}
              </button>
            ))}
          </div>

          <div
            id="preview-tabpanel"
            role="tabpanel"
            aria-labelledby={`preview-tab-${activeTab}`}
            tabIndex={0}
            className="relative max-h-[620px] overflow-hidden pt-4 outline-none"
          >
            <div className="grid grid-cols-2 gap-2.5 xl:grid-cols-4 sm:gap-3">
              {stats.map(([label, value, detail]) => (
                <div
                  key={label}
                  className="min-w-0 rounded-xl border border-border bg-background p-4"
                >
                  <p className="m-0 text-xs font-medium text-muted-foreground">
                    {label}
                  </p>
                  <p className="m-0 mt-1.5 text-2xl leading-8 font-bold tabular-nums tracking-tight text-foreground">
                    {value}
                  </p>
                  <p className="m-0 mt-1 text-xs text-muted-foreground">
                    {detail}
                  </p>
                </div>
              ))}
            </div>

            {activeTab === "quiz" ? (
              <div className="mt-3 grid gap-3 lg:grid-cols-2">
                <section className="rounded-xl border border-border bg-background p-5">
                  <h4 className="m-0 text-sm font-bold text-foreground">
                    Ringkasan Kelas
                  </h4>
                  <p className="m-0 mt-2 text-sm leading-[23px] text-muted-foreground">
                    Kehadiran contoh berada di 92%. Skor rata-rata kuis 78% —
                    Fotosintesis menjadi topik dengan persentase jawaban salah
                    tertinggi.
                  </p>
                </section>
                <section className="rounded-xl border border-border bg-background p-5">
                  <h4 className="m-0 text-sm font-bold text-foreground">
                    Kehadiran per Sesi
                  </h4>
                  <div className="mt-3 space-y-3">
                    {[
                      ["Fotosintesis", 92],
                      ["Tata Surya", 81],
                      ["Energi", 62],
                    ].map(([name, pct]) => (
                      <div key={name}>
                        <div className="mb-1 flex justify-between gap-2 text-xs">
                          <span className="truncate font-medium">{name}</span>
                          <span className="tabular-nums text-muted-foreground">
                            {pct}%
                          </span>
                        </div>
                        <div className="h-2 overflow-hidden rounded-full bg-muted">
                          <div
                            className={cn(
                              "h-full rounded-full",
                              Number(pct) >= 80
                                ? "bg-emerald-500"
                                : Number(pct) >= 60
                                  ? "bg-amber-500"
                                  : "bg-rose-500",
                            )}
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              </div>
            ) : (
              <div className="mt-3 space-y-3">
                <div className="grid gap-3 sm:grid-cols-3">
                  {[
                    ["Word Cloud", "42 kata"],
                    ["Tanya Jawab", "14 pertanyaan"],
                    ["Polling", "32 suara"],
                  ].map(([label, value]) => (
                    <div
                      key={label}
                      className="flex items-center justify-between gap-2 rounded-xl border border-border bg-background p-3 sm:p-4"
                    >
                      <span className="text-xs font-semibold text-muted-foreground">
                        {label}
                      </span>
                      <span className="text-sm font-bold tabular-nums text-foreground">
                        {value}
                      </span>
                    </div>
                  ))}
                </div>
                <section className="rounded-xl border border-border bg-background p-5">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h4 className="m-0 text-sm font-bold text-foreground">
                        Siswa Paling Aktif
                      </h4>
                      <p className="m-0 mt-1 text-xs text-muted-foreground">
                        Contoh aktivitas dari sesi interaktif
                      </p>
                    </div>
                    <span className="rounded-full border border-primary/20 bg-primary/10 px-2.5 py-1 text-xs font-semibold text-primary">
                      3 aktivitas
                    </span>
                  </div>
                  <div className="mt-3 divide-y divide-border">
                    {[
                      ["A", "Alya Putri", "12 aktivitas", "Sangat Aktif"],
                      ["B", "Bima Pratama", "8 aktivitas", "Aktif"],
                      ["C", "Citra Nabila", "6 aktivitas", "Aktif"],
                    ].map(([initial, name, count, status]) => (
                      <div
                        key={name}
                        className="flex items-center gap-3 py-2.5"
                      >
                        <span className="grid size-8 shrink-0 place-items-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                          {initial}
                        </span>
                        <span className="min-w-0 flex-1 truncate text-xs font-semibold text-foreground">
                          {name}
                        </span>
                        <span className="hidden text-xs text-muted-foreground sm:inline">
                          {count}
                        </span>
                        <span
                          className={cn(
                            "rounded-full px-2 py-1 text-xs font-semibold",
                            status === "Sangat Aktif"
                              ? "border border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950 dark:text-emerald-300"
                              : "border border-sky-200 bg-sky-50 text-sky-700 dark:border-sky-900 dark:bg-sky-950 dark:text-sky-300",
                          )}
                        >
                          {status}
                        </span>
                      </div>
                    ))}
                  </div>
                </section>
              </div>
            )}
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-card to-transparent"
              aria-hidden="true"
            />
          </div>
        </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") setMobileMenuOpen(false);
    };
    const onOutside = (event: MouseEvent | TouchEvent) => {
      if (
        event.target instanceof Node &&
        !headerRef.current?.contains(event.target)
      )
        setMobileMenuOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onOutside);
    document.addEventListener("touchstart", onOutside);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onOutside);
      document.removeEventListener("touchstart", onOutside);
    };
  }, [mobileMenuOpen]);

  // Animasi GSAP sesuai catatan di Figma (landing-page-catatan-animasi):
  // hero muncul bergantian dari bawah, section reveal sekali saat scroll.
  // Marquee tetap CSS; semua animasi mati untuk prefers-reduced-motion.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-hero]",
        { y: 16, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: "power2.out", stagger: 0.1 },
      );
      // Panel demo menyusul 120ms setelah CTA mulai muncul.
      gsap.fromTo(
        "[data-hero-panel]",
        { y: 16, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: "power2.out", delay: 0.32 },
      );
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.fromTo(
          el,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            ease: "power2.out",
            scrollTrigger: { trigger: el, start: "top 85%", once: true },
          },
        );
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <main id="top" className="theme-transition transition-colors duration-300">
      {/* ============================ NAVBAR ============================ */}
      <header
        ref={headerRef}
        className="sticky top-0 z-40 h-16 border-b border-border/70 bg-background/90 backdrop-blur-xl sm:h-20"
      >
        <div className="mx-auto flex h-full w-full max-w-7xl items-center justify-between gap-6 px-4 sm:px-8">
          <a
            className="logo inline-flex shrink-0 items-center"
            href="#top"
            aria-label="Qurio beranda"
          >
            <Image
              src="/Qurio-Cropped.svg"
              alt="Qurio"
              width={100}
              height={48}
              priority
              draggable={false}
            />
          </a>
          <nav
            aria-label="Navigasi utama"
            className="hidden md:mx-auto md:flex md:items-center md:gap-9 md:text-sm md:font-semibold md:text-muted-foreground [&_a]:rounded-md [&_a]:py-2 [&_a]:transition-colors [&_a]:duration-200 [&_a:hover]:text-brand-700 [&_a:focus-visible]:outline-2 [&_a:focus-visible]:outline-offset-4 [&_a:focus-visible]:outline-primary"
          >
            <a href="#features">Fitur</a>
            <a href="#modes">Cara Kerja</a>
            <a href="#faq">FAQ</a>
            <a href="#daftar-guru">Untuk Guru</a>
          </nav>
          <button
            type="button"
            className="grid size-11 shrink-0 place-items-center rounded-xl border border-border text-foreground transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary md:hidden"
            aria-label={
              mobileMenuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"
            }
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-main-navigation"
            onClick={() => setMobileMenuOpen((open) => !open)}
          >
            {mobileMenuOpen ? (
              <IconX className="size-5" />
            ) : (
              <IconMenu2 className="size-5" />
            )}
          </button>
          <div className="hidden items-center gap-1 sm:gap-2 md:flex">
            <Link
              className="inline-flex min-h-11 shrink-0 items-center justify-center whitespace-nowrap rounded-lg px-2 text-sm font-semibold text-foreground transition-colors hover:text-brand-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:px-3"
              href="/login"
            >
              <span>Masuk</span>
            </Link>
            <Link
              className="inline-flex h-11 shrink-0 items-center justify-center whitespace-nowrap rounded-lg bg-primary px-4 text-sm font-bold text-white shadow-[0_1px_2px_rgba(15,23,42,0.08),0_6px_16px_-6px_color-mix(in_oklch,var(--color-brand-700)_55%,transparent)] transition-all duration-200 ease-out hover:-translate-y-0.5 hover:bg-brand-800 hover:shadow-[0_10px_24px_-8px_color-mix(in_oklch,var(--color-brand-700)_60%,transparent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:transition-none motion-reduce:hover:translate-y-0"
              href="/register"
            >
              <span>Daftar Gratis</span>
            </Link>
            <button
              type="button"
              className="grid size-11 shrink-0 place-items-center rounded-xl border-0 bg-transparent text-foreground transition-colors hover:bg-transparent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary md:hidden"
              aria-label={
                mobileMenuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"
              }
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-main-navigation"
              onClick={() => setMobileMenuOpen((open) => !open)}
            >
              {mobileMenuOpen ? (
                <IconX className="size-5" />
              ) : (
                <IconMenu2 className="size-5" />
              )}
            </button>
          </div>
        </div>
        <nav
          id="mobile-main-navigation"
          aria-label="Navigasi utama"
          aria-hidden={!mobileMenuOpen}
          inert={!mobileMenuOpen}
          className={cn(
            "absolute inset-x-0 top-full overflow-hidden border-b border-border bg-background/95 px-4 shadow-lg backdrop-blur-xl transition-[max-height,opacity,padding] duration-200 ease-out motion-reduce:transition-none md:hidden",
            mobileMenuOpen
              ? "max-h-[24rem] py-3 opacity-100"
              : "pointer-events-none max-h-0 py-0 opacity-0",
          )}
        >
          {[
            ["Fitur", "#features"],
            ["Cara Kerja", "#modes"],
            ["FAQ", "#faq"],
            ["Untuk Guru", "#daftar-guru"],
          ].map(([label, href]) => (
            <a
              key={href}
              href={href}
              onClick={() => setMobileMenuOpen(false)}
              className="flex min-h-11 items-center rounded-lg px-3 text-sm font-semibold text-muted-foreground transition-colors hover:bg-brand-50 hover:text-brand-800 focus-visible:outline-2 focus-visible:outline-primary"
            >
              {label}
            </a>
          ))}
          <div className="mt-2 grid gap-2 border-t border-border pt-3">
            <Link
              href="/login"
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex min-h-11 items-center justify-center rounded-xl border border-border px-4 text-sm font-semibold text-foreground hover:bg-muted"
            >
              Masuk
            </Link>
            <Link
              href="/register"
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex min-h-11 items-center justify-center rounded-xl bg-primary px-4 text-sm font-bold text-white hover:bg-brand-800"
            >
              Daftar Gratis
            </Link>
          </div>
        </nav>
      </header>

      {/* Toggle tema selalu tersedia tanpa memenuhi area navbar. */}
      <ThemeToggle className="fixed bottom-6 right-6 z-50 size-12 rounded-full border-border bg-background/95 shadow-2xl backdrop-blur hover:bg-muted sm:bottom-8 sm:right-8" />

      <div className="flex min-h-[calc(100svh-4rem)] flex-col sm:min-h-[calc(100svh-5rem)]">
        {/* ============================== HERO ============================ */}
        <section className="bg-background pt-14 pb-12 sm:pt-[84px] sm:pb-[72px]">
          <div className="mx-auto w-full max-w-[1200px] px-6">
            <div className="mx-auto flex max-w-[860px] flex-col items-center text-center">
              <h1
                data-hero
                className="m-0 font-display text-balance text-[clamp(2rem,8vw,3.5rem)] leading-[1.05] font-normal tracking-tight text-brand-900 dark:text-brand-100"
              >
                Lihat <span>pemahaman</span> setiap
                murid, saat itu juga.
              </h1>
              <p
                data-hero
                className="mt-6 max-w-[640px] text-pretty text-base leading-[29px] text-muted-foreground sm:text-lg"
              >
                Qurio menampilkan siapa yang sudah paham, siapa yang
                tertinggal, dan topik mana yang masih sulit — langsung dari
                kuis, word cloud, tanya jawab, dan polling di kelasmu.
              </p>
              <div
                data-hero
                className="mt-8 flex w-full flex-col items-stretch justify-center gap-3 sm:w-auto sm:flex-row sm:items-center sm:gap-4"
              >
                <Link
                  href="/register"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-primary px-6 text-sm font-bold text-white shadow-[0_1px_2px_rgba(15,23,42,0.08),0_10px_24px_-8px_color-mix(in_oklch,var(--color-brand-700)_60%,transparent)] transition-all duration-200 ease-out hover:-translate-y-0.5 hover:bg-brand-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                >
                  Buat sesi gratis
                  <IconArrowRight className="size-4" />
                </Link>
                <a
                  href="#modes"
                  className="inline-flex h-12 items-center justify-center rounded-lg border border-border bg-background px-6 text-sm font-bold text-primary shadow-sm transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-brand-200 hover:bg-brand-50 hover:text-brand-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                >
                  Lihat cara kerja
                </a>
              </div>
              <ul
                data-hero
                className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2"
              >
                {teacherBenefits.map((benefit) => (
                  <li
                    key={benefit}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground"
                  >
                    <IconCheck className="size-4 text-emerald-600" />
                    {benefit}
                  </li>
                ))}
              </ul>
            </div>
            <div data-hero-panel className="mt-8">
              <DashboardPreview />
            </div>
          </div>
        </section>

        {/* ============================ MARQUEE =========================== */}
        <section
          className="marquee-mask group w-full overflow-hidden border-y border-border bg-muted"
          aria-label="Keunggulan utama Qurio"
        >
          <div className="marquee-track flex animate-marquee-scroll transition-none group-hover:paused motion-reduce:paused">
            {[false, true].map((hidden) => (
              <div
                key={String(hidden)}
                className="marquee-group flex items-center gap-12 py-4 pr-12 whitespace-nowrap text-sm font-bold text-foreground"
                aria-hidden={hidden || undefined}
              >
                {marqueeItems.map((item) => (
                  <div
                    key={item}
                    className="inline-flex items-center gap-12"
                  >
                    <span>{item}</span>
                    <span
                      className="h-1.5 w-1.5 rounded-full bg-border"
                      aria-hidden="true"
                    />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* ======================= AKSES SISWA (CTA) ====================== */}
      <section id="cta" className="bg-audience-section py-20 sm:py-24">
        <div
          data-reveal
          className="mx-auto flex w-full max-w-[1200px] flex-col items-center justify-center gap-10 px-6 text-center lg:grid lg:grid-cols-[1fr_512px] lg:items-center lg:text-left"
        >
          <div className="flex max-w-[640px] flex-col items-center lg:items-start">
            <h2 className="m-0 text-3xl font-bold tracking-[-0.03em] text-foreground sm:text-4xl">
              Sudah punya kode kelas?
            </h2>
            <p className="mt-4 max-w-[640px] text-base leading-[29px] text-neutral-600 sm:text-lg">
              Masukkan kode akses, nama, dan nomor absen untuk langsung masuk
              ke ruang kelas. Tanpa akun, tanpa aplikasi.
            </p>
          </div>
          <div className="flex w-full justify-center lg:justify-end">
            <AccessForm className="mt-0 w-full max-w-[512px] rounded-xl px-8 py-7 sm:w-full" />
          </div>
        </div>
      </section>

      {/* ============================ FITUR ============================= */}
      <section id="features" className="py-20 sm:py-28">
        <div data-reveal className="mx-auto w-full max-w-[1200px] px-6">
          <SectionHeading
            title="Setiap respons adalah cermin pemahaman."
            description="Jadikan data kelas sebagai dasar keputusan belajar yang tepat sasaran."
          />

          <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {featureCards.map(([Icon, title, copy]) => (
              <article key={title} className="h-full">
                <Card className="h-full gap-0 rounded-xl border-border bg-card p-7 shadow-card">
                  <span className="grid size-14 place-items-center rounded-lg bg-brand-50 text-brand-500">
                    <Icon className="size-7" />
                  </span>
                  <CardHeader className="p-0">
                    <CardTitle className="mt-6 mb-0 text-xl font-bold tracking-tight">
                      {title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="mt-3 p-0 text-[15px] leading-6 text-muted-foreground">
                    {copy}
                  </CardContent>
                </Card>
              </article>
            ))}
          </div>

          {/* Poin kepercayaan */}
          <div className="mt-12 grid gap-4 sm:grid-cols-3">
            {trustPoints.map(([Icon, title, copy]) => (
              <div
                key={title}
                className="flex items-start gap-4 rounded-xl border border-border bg-card p-5"
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-brand-50 text-brand-500">
                  <Icon className="size-5" />
                </span>
                <div>
                  <p className="m-0 text-sm font-bold text-foreground">
                    {title}
                  </p>
                  <p className="m-0 mt-1 text-sm leading-[22px] text-muted-foreground">
                    {copy}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ======================== 4 INTERAKSI UTAMA ===================== */}
      <section className="bg-muted py-20 sm:py-28">
        <div data-reveal className="mx-auto w-full max-w-[1200px] px-6">
          <SectionHeading
            title="Interaksi yang membuat kelas hidup."
            description="Bangun sinyal pemahaman dari setiap suara di kelas."
          />

          <div className="mt-14 grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {/* Word Cloud */}
            <Card className="h-full gap-0 rounded-xl border-border bg-card p-6 shadow-card">
              <CardContent className="flex flex-1 flex-col p-0">
                <h3 className="m-0 text-[22px] leading-7 font-bold tracking-tight">
                  Word Cloud
                </h3>
                <p className="mt-3 text-sm leading-[23px] text-muted-foreground">
                  Curah pendapat live yang memetakan kata dan pola pikir kelas.
                </p>
                <div className="mt-auto flex min-h-40 flex-wrap items-center justify-center gap-x-3 gap-y-2 rounded-xl bg-muted/60 p-4 pt-5">
                  <b className="text-[34px] leading-none text-brand-purple">
                    Konsep
                  </b>
                  <em className="text-[26px] not-italic text-indigo-500">
                    Seru
                  </em>
                  <strong className="text-lg text-emerald-700">
                    Eksperimen
                  </strong>
                  <span className="text-[15px] text-muted-foreground">
                    Berani
                  </span>
                  <i className="text-xl not-italic text-teal-700">Ide</i>
                  <small className="text-sm text-muted-foreground">
                    Diskusi
                  </small>
                </div>
              </CardContent>
            </Card>

            {/* Q&A */}
            <Card className="h-full gap-0 rounded-xl border-border bg-card p-6 shadow-card">
              <CardContent className="flex flex-1 flex-col p-0">
                <h3 className="m-0 text-[22px] leading-7 font-bold tracking-tight">
                  Tanya Jawab (Q&amp;A)
                </h3>
                <p className="mt-3 text-sm leading-[23px] text-muted-foreground">
                  Papan diskusi termoderasi agar semua pertanyaan terdengar.
                </p>

                <div className="mt-auto space-y-3 pt-4">
                  {[
                    [
                      "AJ",
                      "Bisakah dijelaskan lagi?",
                      "18 upvote · Direkomendasikan",
                    ],
                    [
                      "RN",
                      "Contoh di kehidupan nyata?",
                      "9 upvote · Menunggu moderasi",
                    ],
                  ].map(([initials, question, meta]) => (
                    <div
                      key={initials}
                      className="flex items-center gap-3 rounded-lg border border-border bg-background p-3"
                    >
                      <span className="grid size-10 flex-none place-items-center rounded-full bg-secondary text-sm font-extrabold text-primary">
                        {initials}
                      </span>
                      <div className="min-w-0">
                        <b className="block text-sm font-semibold text-foreground">
                          {question}
                        </b>
                        <small className="mt-0.5 block text-xs text-muted-foreground">
                          {meta}
                        </small>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Quiz */}
            <Card className="h-full gap-0 rounded-xl border-border bg-card p-6 shadow-card">
              <CardContent className="flex flex-1 flex-col p-0">
                <h3 className="m-0 text-[22px] leading-7 font-bold tracking-tight">
                  Kuis (Quiz)
                </h3>
                <p className="mt-3 text-sm leading-[23px] text-muted-foreground">
                  Evaluasi kognitif interaktif dengan leaderboard instan.
                </p>
                <div className="mt-auto rounded-xl bg-muted/60 p-4 pt-5">
                  <b className="mb-3 block text-sm text-foreground">
                    Planet Merah?
                  </b>

                  <div className="mt-2 flex items-center gap-2.5 rounded-lg border border-border bg-background p-2.5 text-sm text-muted-foreground">
                    <i className="grid size-7 place-items-center rounded-md bg-secondary text-xs font-extrabold not-italic text-muted-foreground">
                      A
                    </i>
                    <span>Venus</span>
                  </div>

                  <div className="mt-2 flex items-center gap-2.5 rounded-lg border border-primary bg-brand-50 p-2.5 text-sm font-semibold text-primary">
                    <i className="grid size-7 place-items-center rounded-md bg-primary text-xs font-extrabold not-italic text-primary-foreground">
                      B
                    </i>
                    <span>Mars</span>
                    <strong className="ml-auto inline-flex items-center gap-1 text-xs text-primary">
                      <IconCircleCheck className="size-4" />
                      #1
                    </strong>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Polling */}
            <Card className="h-full gap-0 rounded-xl border-border bg-card p-6 shadow-card">
              <CardContent className="flex flex-1 flex-col p-0">
                <h3 className="m-0 text-[22px] leading-7 font-bold tracking-tight">
                  Polling
                </h3>
                <p className="mt-3 text-sm leading-[23px] text-muted-foreground">
                  Ambil suara kelas dalam hitungan detik dan lihat hasilnya
                  langsung.
                </p>
                <div className="mt-auto rounded-xl bg-muted/60 p-4 pt-5">
                  <p className="m-0 mb-4 text-sm font-semibold leading-snug text-foreground">
                    Kota mana yang ingin kamu kunjungi?
                  </p>
                  <div className="space-y-3">
                    {[
                      ["Jakarta", 48],
                      ["Bandung", 32],
                      ["Yogyakarta", 20],
                    ].map(([city, percent]) => (
                      <div key={city}>
                        <div className="mb-1.5 flex items-center justify-between gap-2 text-xs">
                          <span className="font-medium text-foreground">
                            {city}
                          </span>
                          <span className="font-bold tabular-nums text-muted-foreground">
                            {percent}%
                          </span>
                        </div>
                        <div className="h-2 overflow-hidden rounded-full bg-background">
                          <div
                            className={cn(
                              "h-full rounded-full transition-[width] duration-500 motion-reduce:transition-none",
                              city === "Jakarta"
                                ? "bg-primary"
                                : "bg-brand-300",
                            )}
                            style={{ width: `${percent}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* =========================== 3 LANGKAH ========================== */}
      <section
        id="modes"
        className="bg-background py-20 text-foreground sm:py-28"
      >
        <div data-reveal className="mx-auto w-full max-w-[1200px] px-6">
          <SectionHeading
            title="Mulai dalam tiga langkah."
            description="Dari nol hingga analitik kelas aktif. Tidak perlu keahlian teknis."
          />

          <div className="relative mt-14">
            {/* Garis penghubung antar langkah (desktop) */}
            <div className="pointer-events-none absolute inset-0 z-0 hidden items-center md:flex">
              <div
                className="h-0 flex-1 border-t-2 border-brand-300"
                style={{
                  marginLeft: "calc((100% - 6rem) / 6)",
                  marginRight: "calc((100% - 6rem) / 6)",
                }}
              />
            </div>

            <div className="relative z-10 grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-12">
              {steps.map(([num, title, copy]) => (
                <Card
                  key={num}
                  className="relative z-10 gap-0 rounded-xl border-border px-8 text-center shadow-card"
                  style={{ paddingTop: 40, paddingBottom: 40 }}
                >
                  <span className="mx-auto mb-7 grid size-16 place-items-center rounded-full bg-primary text-2xl font-extrabold text-primary-foreground shadow-[0_10px_24px_-8px_color-mix(in_oklch,var(--color-brand-700)_55%,transparent)]">
                    {num}
                  </span>
                  <h3 className="m-0 mb-2 text-xl font-bold tracking-tight">
                    {title}
                  </h3>
                  <p className="m-0 text-[15px] leading-relaxed text-muted-foreground">
                    {copy}
                  </p>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============================== FAQ ============================= */}
      <section id="faq" className="bg-background py-20 sm:py-28">
        <div data-reveal className="mx-auto w-full max-w-[816px] px-6">
          <SectionHeading title="Hal yang sering ditanyakan guru." />
          <div className="mt-14 space-y-3">
            {faqs.map(([question, answer], index) => (
              <details
                key={question}
                open={index === 0}
                className="group rounded-xl border border-border bg-card px-5"
              >
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 text-left text-[15px] font-semibold text-foreground marker:hidden focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary [&::-webkit-details-marker]:hidden">
                  {question}
                  <IconChevronDown className="size-5 shrink-0 text-muted-foreground transition-transform duration-200 group-open:rotate-180 motion-reduce:transition-none" />
                </summary>
                <p className="m-0 pb-5 text-[15px] leading-6 text-muted-foreground">
                  {answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ========================== CTA UNTUK GURU ====================== */}
      <section id="daftar-guru" className="bg-audience-section py-20 sm:py-24">
        <div data-reveal className="mx-auto w-full max-w-[1200px] px-6">
          <div className="relative overflow-hidden rounded-xl bg-brand-700 px-6 py-14 text-center shadow-[0_32px_64px_-24px_color-mix(in_oklch,var(--color-brand-700)_55%,transparent)] sm:px-12 lg:grid lg:grid-cols-[1fr_auto] lg:items-center lg:gap-12 lg:text-left">
            <div className="relative mx-auto flex max-w-xl flex-col items-center justify-center text-center lg:mx-0 lg:items-start lg:justify-start lg:text-left">
              <h2 className="m-0 text-balance text-3xl leading-tight font-bold tracking-[-0.03em] text-white sm:text-4xl sm:leading-[44px]">
                Siap memahami perkembangan kelas dengan lebih jelas?
              </h2>
              <p className="mt-4 max-w-xl text-base leading-[29px] text-white/85 sm:text-lg">
                Daftarkan akun guru, siapkan pertanyaan pertama, lalu pantau
                pemahaman dan keaktifan murid Anda secara langsung.
              </p>
              <ul className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm font-semibold text-white lg:justify-start">
                {teacherBenefits.map((benefit) => (
                  <li key={benefit} className="inline-flex items-center gap-2">
                    <IconCheck className="size-4 text-white" />
                    {benefit}
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative mt-10 flex w-full flex-col items-center gap-4 lg:mt-0 lg:items-end">
              <Link
                href="/register"
                className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full bg-white px-7 py-4 text-base font-extrabold text-primary shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-50 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white motion-reduce:transition-none motion-reduce:hover:translate-y-0"
              >
                <span>Daftar Sekarang</span>
                <IconUserPlus className="size-5" />
              </Link>
              <span className="text-sm text-white/85">
                Sudah punya akun guru?{" "}
                <Link
                  href="/login"
                  className="font-extrabold text-white hover:underline hover:underline-offset-4"
                >
                  Masuk di sini
                </Link>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ============================= FOOTER =========================== */}
      <footer className="border-t border-brand-900 bg-brand-950 pt-16 pb-8 text-white">
        <div className="mx-auto grid w-full max-w-[1200px] grid-cols-2 gap-x-8 gap-y-10 px-6 sm:grid-cols-3 lg:grid-cols-[1.5fr_1fr_0.9fr_0.9fr_1fr] lg:gap-10">
          <div className="col-span-2 max-w-sm sm:col-span-3 lg:col-span-1">
            <a
              className="inline-flex h-11 w-24 items-center"
              href="#top"
              aria-label="Qurio beranda"
            >
              <Image
                src="/Qurio-Cropped.svg"
                alt="Qurio"
                width={100}
                height={48}
                className="h-auto w-24"
                draggable={false}
              />
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/70">
              Platform analitik kelas yang membantu guru memahami setiap suara
              dan pola belajar.
            </p>
          </div>

          <nav
            aria-label="Jelajahi Qurio"
            className="flex flex-col items-start gap-1"
          >
            <h2 className="mb-2 text-xs font-bold uppercase tracking-[0.14em] text-white/50">
              Jelajahi
            </h2>
            {footerLinks.map(([label, href]) => (
              <a
                href={href}
                key={href}
                className="inline-flex min-h-10 items-center text-sm text-white/75 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                {label}
              </a>
            ))}
          </nav>

          <nav aria-label="Akun" className="flex flex-col items-start gap-1">
            <h2 className="mb-2 text-xs font-bold uppercase tracking-[0.14em] text-white/50">
              Akun
            </h2>
            {footerAccountLinks.map(([label, href]) => (
              <Link
                key={href}
                href={href}
                className="inline-flex min-h-10 items-center text-sm text-white/75 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                {label}
              </Link>
            ))}
          </nav>

          <nav
            aria-label="Informasi legal"
            className="flex flex-col items-start gap-1"
          >
            <h2 className="mb-2 text-xs font-bold uppercase tracking-[0.14em] text-white/50">
              Informasi
            </h2>
            {footerLegalLinks.map(([label, href]) => (
              <Link
                key={href}
                href={href}
                className="inline-flex min-h-10 items-center text-sm text-white/75 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                {label}
              </Link>
            ))}
          </nav>

          <div>
            <h2 className="mb-3 text-xs font-bold uppercase tracking-[0.14em] text-white/50">
              Sosial
            </h2>
            <div className="flex gap-2.5">
              <a
                href="#"
                onClick={(event) => event.preventDefault()}
                aria-label="Instagram, tautan belum diatur"
                className="grid size-11 place-items-center rounded-lg border border-white/20 text-white/80 transition-colors hover:border-white/50 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <IconBrandInstagram className="size-5" />
              </a>
              <a
                href="#"
                onClick={(event) => event.preventDefault()}
                aria-label="X, tautan belum diatur"
                className="grid size-11 place-items-center rounded-lg border border-white/20 text-white/80 transition-colors hover:border-white/50 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <IconBrandX className="size-5" />
              </a>
              <a
                href="#"
                onClick={(event) => event.preventDefault()}
                aria-label="YouTube, tautan belum diatur"
                className="grid size-11 place-items-center rounded-lg border border-white/20 text-white/80 transition-colors hover:border-white/50 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <IconBrandYoutube className="size-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mx-auto mt-12 flex w-full max-w-[1200px] flex-col gap-1 border-t border-white/15 px-6 pt-6 text-xs text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <span>© 2026 Qurio. Hak cipta dilindungi undang-undang.</span>
          <a
            href="#top"
            className="inline-flex min-h-11 items-center gap-1.5 text-sm text-white/70 transition-colors hover:text-white"
          >
            Kembali ke atas
            <IconArrowUp className="size-4" />
          </a>
        </div>
      </footer>
    </main>
  );
}
