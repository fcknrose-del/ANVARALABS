import { useState, useMemo, useEffect } from "react";
import {
  Star,
  ThumbsUp,
  Search,
  Plus,
  X,
  LogOut,
  Trash2,
  Loader2,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import {
  User,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
} from "firebase/auth";
import {
  Timestamp,
  collection,
  deleteDoc,
  doc,
  getDoc,
  increment,
  limit,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  where,
  writeBatch,
} from "firebase/firestore";
import { BrandConfig, getAccentPreset } from "../data/brandConfig";
import { FEATURED_REVIEWS, ReviewItem } from "../data/studioData";
import {
  OperationType,
  auth,
  db,
  googleProvider,
  handleFirestoreError,
} from "../firebase";
import { EASE_PRO, Reveal } from "./MotionPrimitives";

interface TestimonialsSectionProps {
  brand: BrandConfig;
}

const VALID_PACKAGES = [
  "Paket Starter",
  "Paket Reguler",
  "Paket Pro AI",
  "Android APK",
  "Paket Enterprise",
] as const;

const FILTER_OPTIONS = ["Semua", ...VALID_PACKAGES];

interface LiveReview extends ReviewItem {
  authorId: string;
  createdAtMs: number;
  isLive: true;
}

function formatIndonesianDate(ts: unknown): { label: string; ms: number } {
  if (ts instanceof Timestamp) {
    const date = ts.toDate();
    return {
      label: date.toLocaleDateString("id-ID", {
        day: "numeric",
        month: "short",
        year: "numeric",
      }),
      ms: date.getTime(),
    };
  }
  return { label: "Baru saja", ms: Date.now() };
}

export function TestimonialsSection({ brand }: TestimonialsSectionProps) {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [authBusy, setAuthBusy] = useState(false);

  const [liveReviews, setLiveReviews] = useState<LiveReview[]>([]);
  const [loadingReviews, setLoadingReviews] = useState(true);
  const [userVotedMap, setUserVotedMap] = useState<Record<string, boolean>>({});
  const [featuredVotes, setFeaturedVotes] = useState<Record<string, boolean>>({});

  const [activeFilter, setActiveFilter] = useState<string>("Semua");
  const [queryText, setQueryText] = useState<string>("");
  const [formOpen, setFormOpen] = useState(false);

  // Form state synced with firebase-blueprint.json bounds
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [city, setCity] = useState("");
  const [beforeText, setBeforeText] = useState("");
  const [pkg, setPkg] = useState<string>("Paket Reguler");
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [formError, setFormError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");
  const [busyVoteId, setBusyVoteId] = useState<string | null>(null);
  const [busyDeleteId, setBusyDeleteId] = useState<string | null>(null);

  const accent = getAccentPreset(brand.accentId);
  const isAdmin =
    Boolean(user?.emailVerified) && user?.email === "fcknrose533@gmail.com";

  // Track Firebase Auth readiness
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (current) => {
      setUser(current);
      setAuthReady(true);
      if (current?.displayName) {
        setName((prev) => prev || current.displayName || "");
      }
    });
    return unsubscribe;
  }, []);

  // Subscribe to public live reviews from Firestore (bounded & rule-matched)
  useEffect(() => {
    const path = "reviews";
    const liveQuery = query(
      collection(db, path),
      where("visibility", "==", "public"),
      limit(50)
    );

    const unsubscribe = onSnapshot(
      liveQuery,
      (snapshot) => {
        const items: LiveReview[] = snapshot.docs.map((snap) => {
          const data = snap.data();
          const { label, ms } = formatIndonesianDate(data.createdAt);
          return {
            id: snap.id,
            authorId: String(data.authorId || ""),
            name: String(data.name || "Pengguna"),
            role: String(data.role || "Klien"),
            city: String(data.city || "Indonesia"),
            packageName: String(data.packageName || "Paket Reguler"),
            rating: Number(data.rating || 5),
            beforeText: String(data.beforeText || "Pengalaman langsung"),
            comment: String(data.comment || ""),
            helpfulCount: Number(data.helpfulCount || 0),
            dateLabel: label,
            createdAtMs: ms,
            isLive: true,
          };
        });
        items.sort((a, b) => b.createdAtMs - a.createdAtMs);
        setLiveReviews(items);
        setLoadingReviews(false);
      },
      (error) => {
        setLoadingReviews(false);
        handleFirestoreError(error, OperationType.LIST, path);
      }
    );

    return unsubscribe;
  }, []);

  // Load current user's vote status for live reviews (single get per doc only after auth ready)
  useEffect(() => {
    if (!authReady || !user || liveReviews.length === 0) {
      setUserVotedMap({});
      return;
    }

    let cancelled = false;
    const uid = user.uid;

    const loadVotes = async () => {
      const next: Record<string, boolean> = {};
      await Promise.all(
        liveReviews.slice(0, 50).map(async (rev) => {
          const votePath = `reviews/${rev.id}/votes/${uid}`;
          try {
            const snap = await getDoc(doc(db, "reviews", rev.id, "votes", uid));
            if (snap.exists()) next[rev.id] = true;
          } catch (error) {
            handleFirestoreError(error, OperationType.GET, votePath);
          }
        })
      );
      if (!cancelled) setUserVotedMap(next);
    };

    void loadVotes();
    return () => {
      cancelled = true;
    };
  }, [authReady, user, liveReviews]);

  const allReviews = useMemo<(LiveReview | ReviewItem)[]>(
    () => [...liveReviews, ...FEATURED_REVIEWS],
    [liveReviews]
  );

  const filteredReviews = useMemo(() => {
    const q = queryText.trim().toLowerCase();
    return allReviews.filter((rev) => {
      const matchPkg =
        activeFilter === "Semua" || rev.packageName === activeFilter;
      const matchQuery =
        !q ||
        rev.name.toLowerCase().includes(q) ||
        rev.role.toLowerCase().includes(q) ||
        rev.comment.toLowerCase().includes(q) ||
        rev.city.toLowerCase().includes(q);
      return matchPkg && matchQuery;
    });
  }, [allReviews, activeFilter, queryText]);

  const averageRating = useMemo(() => {
    if (!allReviews.length) return "5.0";
    const total = allReviews.reduce((acc, r) => acc + r.rating, 0);
    return (total / allReviews.length).toFixed(1);
  }, [allReviews]);

  const handleGoogleSignIn = async () => {
    setAuthBusy(true);
    setFormError("");
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Gagal masuk dengan Google.";
      if (!message.includes("popup-closed-by-user")) {
        setFormError("Login Google dibatalkan atau gagal. Silakan coba lagi.");
      }
    } finally {
      setAuthBusy(false);
    }
  };

  const handleSignOut = async () => {
    try {
      await signOut(auth);
      setStatusMessage("Berhasil keluar dari akun Google.");
      setTimeout(() => setStatusMessage(""), 2400);
    } catch {
      // Ignore signout error
    }
  };

  const handleToggleHelpful = async (rev: LiveReview | ReviewItem) => {
    if (!("isLive" in rev)) {
      setFeaturedVotes((prev) => ({ ...prev, [rev.id]: !prev[rev.id] }));
      return;
    }

    if (!user || !user.emailVerified) {
      setFormOpen(true);
      setFormError(
        "Silakan masuk dengan akun Google terlebih dahulu untuk memberi tanda membantu."
      );
      return;
    }

    setBusyVoteId(rev.id);
    setFormError("");
    const alreadyVoted = Boolean(userVotedMap[rev.id]);
    const reviewRef = doc(db, "reviews", rev.id);
    const voteRef = doc(db, "reviews", rev.id, "votes", user.uid);

    try {
      const batch = writeBatch(db);
      if (alreadyVoted) {
        batch.delete(voteRef);
        batch.update(reviewRef, {
          helpfulCount: increment(-1),
          updatedAt: serverTimestamp(),
        });
      } else {
        batch.set(voteRef, {
          createdAt: serverTimestamp(),
        });
        batch.update(reviewRef, {
          helpfulCount: increment(1),
          updatedAt: serverTimestamp(),
        });
      }
      await batch.commit();
      setUserVotedMap((prev) => ({ ...prev, [rev.id]: !alreadyVoted }));
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, `reviews/${rev.id}`);
    } finally {
      setBusyVoteId(null);
    }
  };

  const handleDeleteReview = async (rev: LiveReview) => {
    if (!user) return;
    setBusyDeleteId(rev.id);
    try {
      await deleteDoc(doc(db, "reviews", rev.id));
      setStatusMessage("Ulasan berhasil dihapus.");
      setTimeout(() => setStatusMessage(""), 2400);
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `reviews/${rev.id}`);
    } finally {
      setBusyDeleteId(null);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");

    if (!user) {
      setFormError("Silakan masuk dengan Google terlebih dahulu untuk mengirim ulasan.");
      return;
    }
    if (!user.emailVerified) {
      setFormError("Email Google Anda belum terverifikasi.");
      return;
    }

    const cleanName = name.trim().slice(0, 80);
    const cleanRole = (role.trim() || "Klien / Pengunjung").slice(0, 100);
    const cleanCity = (city.trim() || "Indonesia").slice(0, 60);
    const cleanBefore = (beforeText.trim() || "Pengalaman langsung pengguna").slice(
      0,
      140
    );
    const cleanComment = comment.trim().slice(0, 1000);

    if (cleanName.length < 2) {
      setFormError("Mohon isi nama lengkap minimal 2 karakter.");
      return;
    }
    if (cleanComment.length < 10) {
      setFormError("Mohon tulis ulasan atau pertanyaan minimal 10 karakter.");
      return;
    }
    if (!VALID_PACKAGES.includes(pkg as (typeof VALID_PACKAGES)[number])) {
      setFormError("Pilihan paket tidak valid.");
      return;
    }

    setSubmitting(true);
    const newId = `rev_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
    const reviewRef = doc(db, "reviews", newId);

    try {
      await setDoc(reviewRef, {
        authorId: user.uid,
        name: cleanName,
        role: cleanRole,
        city: cleanCity,
        packageName: pkg,
        rating: Math.min(5, Math.max(1, Math.round(rating))),
        beforeText: cleanBefore,
        comment: cleanComment,
        helpfulCount: 0,
        visibility: "public",
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });

      setRole("");
      setCity("");
      setBeforeText("");
      setRating(5);
      setComment("");
      setActiveFilter("Semua");
      setFormOpen(false);
      setStatusMessage("Ulasan Anda telah tersimpan dan langsung tayang live.");
      setTimeout(() => setStatusMessage(""), 3500);
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, `reviews/${newId}`);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="testimoni"
      className="py-24 px-4 sm:px-6 lg:px-8 border-t border-white/[0.06]"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header + real computed summary */}
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-zinc-400 mb-3">
              Ulasan & Pengalaman Pengguna · Tersimpan Live
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight text-balance">
              Cerita Nyata Perubahan Alur Kerja Setelah Sistem Digunakan
            </h2>
            <p className="text-sm text-zinc-400 mt-3 leading-relaxed">
              Rata-rata{" "}
              <span className="font-mono-num text-white font-semibold">
                {averageRating} / 5.0
              </span>{" "}
              dari{" "}
              <span className="font-mono-num text-white font-semibold">
                {allReviews.length} ulasan
              </span>
              {liveReviews.length > 0 && (
                <> ({liveReviews.length} ulasan pengunjung terverifikasi)</>
              )}
              . Anda juga dapat langsung menulis ulasan sendiri di sini.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            {user && (
              <button
                type="button"
                onClick={handleSignOut}
                className="inline-flex items-center justify-center gap-1.5 h-10 px-3.5 rounded-lg border border-white/10 text-xs font-medium text-zinc-400 hover:text-white hover:bg-white/[0.05] whitespace-nowrap transition-colors"
                title={`Keluar dari ${user.email || "akun"}`}
              >
                <LogOut className="w-3.5 h-3.5" />
                Keluar
              </button>
            )}
            <button
              type="button"
              onClick={() => setFormOpen((prev) => !prev)}
              className="inline-flex items-center justify-center gap-2 h-10 px-4 rounded-lg border border-white/15 bg-white/[0.04] hover:bg-white/[0.08] text-xs font-semibold text-white whitespace-nowrap transition-colors"
            >
              {formOpen ? (
                <>
                  <X className="w-4 h-4" />
                  Tutup Form
                </>
              ) : (
                <>
                  <Plus className="w-4 h-4" />
                  Tulis Ulasan
                </>
              )}
            </button>
          </div>
        </Reveal>

        {statusMessage && (
          <div
            role="status"
            className="mb-6 px-4 py-3 rounded-xl border border-emerald-500/30 bg-emerald-500/10 text-xs font-medium text-emerald-300"
          >
            {statusMessage}
          </div>
        )}

        {/* Collapsible Submit Form */}
        <AnimatePresence>
          {formOpen && (
            <motion.form
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              onSubmit={handleSubmit}
              className="mb-10 p-6 rounded-2xl bg-[#111114] border border-white/[0.1] space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h3 className="font-display text-base font-bold text-white">
                    Tambahkan Ulasan atau Pertanyaan
                  </h3>
                  <p className="text-xs text-zinc-400 mt-0.5">
                    {user
                      ? `Masuk sebagai ${user.displayName || user.email} · ulasan akan tampil live untuk semua pengunjung.`
                      : "Masuk dengan Google agar ulasan terverifikasi dan tersimpan permanen."}
                  </p>
                </div>

                {user && (
                  <div
                    className="flex items-center gap-1"
                    aria-label="Pilih rating"
                  >
                    {[1, 2, 3, 4, 5].map((starVal) => (
                      <button
                        key={starVal}
                        type="button"
                        onClick={() => setRating(starVal)}
                        className="p-1 text-zinc-500 hover:text-amber-400 transition-colors"
                        aria-label={`Beri rating ${starVal} bintang`}
                      >
                        <Star
                          className={`w-4.5 h-4.5 ${
                            starVal <= rating
                              ? "fill-amber-400 text-amber-400"
                              : "text-zinc-600"
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {!user ? (
                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    disabled={authBusy}
                    onClick={handleGoogleSignIn}
                    className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-lg text-sm font-semibold transition-opacity hover:opacity-90 disabled:opacity-60"
                    style={{ backgroundColor: accent.accent, color: accent.ink }}
                  >
                    {authBusy && <Loader2 className="w-4 h-4 animate-spin" />}
                    Masuk dengan Google
                  </button>
                  <span className="text-xs text-zinc-500">
                    Email Anda tidak ditampilkan di halaman publik.
                  </span>
                </div>
              ) : (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                    <input
                      type="text"
                      maxLength={80}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Nama tampilan *"
                      className="h-10 px-3 rounded-lg bg-[#09090b] border border-white/12 text-sm text-white placeholder:text-zinc-500 focus:border-white/35 focus:outline-none"
                    />
                    <input
                      type="text"
                      maxLength={100}
                      value={role}
                      onChange={(e) => setRole(e.target.value)}
                      placeholder="Instansi / Jabatan"
                      className="h-10 px-3 rounded-lg bg-[#09090b] border border-white/12 text-sm text-white placeholder:text-zinc-500 focus:border-white/35 focus:outline-none"
                    />
                    <input
                      type="text"
                      maxLength={60}
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="Kota"
                      className="h-10 px-3 rounded-lg bg-[#09090b] border border-white/12 text-sm text-white placeholder:text-zinc-500 focus:border-white/35 focus:outline-none"
                    />
                    <select
                      value={pkg}
                      onChange={(e) => setPkg(e.target.value)}
                      className="h-10 px-3 rounded-lg bg-[#09090b] border border-white/12 text-sm text-white focus:border-white/35 focus:outline-none"
                    >
                      {VALID_PACKAGES.map((opt) => (
                        <option key={opt} value={opt} className="bg-[#09090b]">
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <input
                    type="text"
                    maxLength={140}
                    value={beforeText}
                    onChange={(e) => setBeforeText(e.target.value)}
                    placeholder="Kondisi sebelumnya (opsional, misal: rekap manual di Excel)"
                    className="w-full h-10 px-3 rounded-lg bg-[#09090b] border border-white/12 text-sm text-white placeholder:text-zinc-500 focus:border-white/35 focus:outline-none"
                  />

                  <textarea
                    rows={3}
                    maxLength={1000}
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="Ceritakan pengalaman atau pertanyaan Anda mengenai layanan ANVARALABS *"
                    className="w-full p-3 rounded-lg bg-[#09090b] border border-white/12 text-sm text-white placeholder:text-zinc-500 focus:border-white/35 focus:outline-none resize-none"
                  />

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="text-xs text-zinc-500 font-mono-num">
                      {comment.length} / 1000 karakter
                    </span>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex items-center justify-center gap-2 h-10 px-5 rounded-lg text-xs font-semibold transition-opacity hover:opacity-90 disabled:opacity-60"
                      style={{
                        backgroundColor: accent.accent,
                        color: accent.ink,
                      }}
                    >
                      {submitting && (
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      )}
                      Kirim Ulasan Live
                    </button>
                  </div>
                </>
              )}

              {formError && (
                <p className="text-xs text-rose-400" role="alert">
                  {formError}
                </p>
              )}
            </motion.form>
          )}
        </AnimatePresence>

        {/* Filter & Search Toolbar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div className="flex flex-wrap gap-1.5">
            {FILTER_OPTIONS.map((option) => {
              const active = option === activeFilter;
              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => setActiveFilter(option)}
                  className={`relative h-8 px-3 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
                    active
                      ? "text-white"
                      : "text-zinc-400 hover:text-zinc-200 hover:bg-white/[0.04]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="review-filter-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-lg bg-white/12 border border-white/10"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{option}</span>
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-64 shrink-0">
            <Search className="w-4 h-4 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={queryText}
              onChange={(e) => setQueryText(e.target.value)}
              placeholder="Cari nama, kota, topik..."
              className="w-full h-9 pl-9 pr-3 rounded-lg bg-[#111114] border border-white/[0.09] text-xs text-white placeholder:text-zinc-500 focus:border-white/30 focus:outline-none"
            />
          </div>
        </div>

        {/* Review Grid */}
        {loadingReviews ? (
          <div className="py-12 px-6 text-center rounded-2xl border border-white/[0.08] bg-[#111114] flex items-center justify-center gap-2 text-sm text-zinc-400">
            <Loader2 className="w-4 h-4 animate-spin" />
            Memuat ulasan...
          </div>
        ) : filteredReviews.length === 0 ? (
          <div className="py-12 px-6 text-center rounded-2xl border border-white/[0.08] bg-[#111114]">
            <p className="text-sm text-zinc-400">
              Tidak ada ulasan yang cocok dengan pencarian Anda.
            </p>
            <button
              type="button"
              onClick={() => {
                setQueryText("");
                setActiveFilter("Semua");
              }}
              className="mt-3 text-xs font-medium text-white underline underline-offset-4"
            >
              Reset filter
            </button>
          </div>
        ) : (
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            <AnimatePresence mode="popLayout">
            {filteredReviews.map((review, index) => {
              const isLive = "isLive" in review;
              const voted = isLive
                ? Boolean(userVotedMap[review.id])
                : Boolean(featuredVotes[review.id]);
              const canDelete =
                isLive &&
                Boolean(user) &&
                (review.authorId === user?.uid || isAdmin);
              const displayedHelpful = isLive
                ? review.helpfulCount
                : review.helpfulCount + (voted ? 1 : 0);

              return (
                <motion.article
                  key={review.id}
                  layout
                  initial={{ opacity: 0, y: 14, scale: 0.985 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{
                    duration: 0.28,
                    delay: Math.min(index * 0.04, 0.2),
                    ease: EASE_PRO,
                  }}
                  className="p-6 rounded-2xl bg-[#111114] border border-white/[0.08] hover:border-white/[0.16] transition-[border-color,transform] duration-200 hover:-translate-y-0.5 flex flex-col justify-between gap-5"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <div
                        className="flex items-center gap-0.5"
                        aria-label={`Rating ${review.rating} dari 5`}
                      >
                        {[1, 2, 3, 4, 5].map((n) => (
                          <Star
                            key={n}
                            className={`w-3.5 h-3.5 ${
                              n <= review.rating
                                ? "fill-amber-400 text-amber-400"
                                : "text-zinc-700"
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-xs text-zinc-500">
                        {review.packageName} · {review.dateLabel}
                      </span>
                    </div>

                    <p className="text-xs text-zinc-400 mb-2">
                      Sebelumnya: {review.beforeText}
                    </p>
                    <p className="text-sm text-zinc-200 leading-relaxed">
                      “{review.comment}”
                    </p>
                  </div>

                  <div className="pt-4 border-t border-white/[0.06] flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-white truncate">
                        {review.name}
                      </p>
                      <p className="text-xs text-zinc-400 truncate">
                        {review.role} · {review.city}
                      </p>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      {canDelete && (
                        <button
                          type="button"
                          disabled={busyDeleteId === review.id}
                          onClick={() => handleDeleteReview(review)}
                          className="inline-flex items-center justify-center w-8 h-8 rounded-lg border border-white/[0.08] text-zinc-500 hover:text-rose-400 hover:border-rose-400/30 transition-colors disabled:opacity-50"
                          aria-label="Hapus ulasan"
                          title="Hapus ulasan"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                      <button
                        type="button"
                        disabled={busyVoteId === review.id}
                        onClick={() => handleToggleHelpful(review)}
                        className={`inline-flex items-center gap-1.5 h-8 px-2.5 rounded-lg border text-xs font-mono-num transition-colors disabled:opacity-50 ${
                          voted
                            ? "border-white/30 bg-white/10 text-white"
                            : "border-white/[0.08] text-zinc-400 hover:text-zinc-200"
                        }`}
                        aria-pressed={voted}
                        aria-label="Tandai ulasan membantu"
                      >
                        <ThumbsUp className="w-3.5 h-3.5" />
                        {displayedHelpful}
                      </button>
                    </div>
                  </div>
                </motion.article>
              );
            })}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </section>
  );
}
