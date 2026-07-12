"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { formatPrice, formatWeight, products } from "@/lib/products";
import {
  applyDiscount,
  getUniversityGroup,
  identifyUniversityFromEmail,
  isBlockedPersonalEmail,
  rollStudentDiscountPercent,
  UNIVERSITIES,
  UNIVERSITY_GROUP_LABELS,
  UNIVERSITY_GROUP_ORDER,
  validateStudentClaim,
} from "@/lib/studentDiscount";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { ProductCard } from "./ProductCard";
import { WhatsAppFab } from "./WhatsAppFab";

function WhatsAppIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-5 w-5"
      aria-hidden
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

const inputClassName =
  "w-full rounded-xl border border-gold/20 bg-white px-4 py-3.5 text-base text-navy placeholder:text-navy/30 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/20 sm:py-3 sm:text-sm";

export function HomeContent() {
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");
  const [isStudent, setIsStudent] = useState(false);
  const [studentEmail, setStudentEmail] = useState("");
  const [universityId, setUniversityId] = useState("");
  const [studentId, setStudentId] = useState("");
  const [discountPercent, setDiscountPercent] = useState<number | null>(null);
  const [verifiedUniversity, setVerifiedUniversity] = useState<string | null>(
    null,
  );

  const handleQuantityChange = (id: string, quantity: number) => {
    setQuantities((prev) => ({ ...prev, [id]: quantity }));
    setError("");
  };

  const resetStudentDiscount = () => {
    setDiscountPercent(null);
    setVerifiedUniversity(null);
  };

  const selectedItems = products
    .filter((p) => (quantities[p.id] ?? 0) > 0)
    .map((p) => ({
      productName: p.name,
      quantity: quantities[p.id],
      price: p.price,
      weightGrams: p.weightGrams,
    }));

  const orderSubtotal = selectedItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  const discountApplied =
    isStudent && discountPercent != null && discountPercent > 0
      ? applyDiscount(orderSubtotal, discountPercent)
      : null;

  const orderTotal = discountApplied?.total ?? orderSubtotal;
  const itemCount = selectedItems.reduce((sum, item) => sum + item.quantity, 0);

  const emailBlocked = studentEmail.trim()
    ? isBlockedPersonalEmail(studentEmail)
    : false;

  const emailMatchedUni =
    studentEmail.trim() && !emailBlocked
      ? identifyUniversityFromEmail(studentEmail)
      : null;

  useEffect(() => {
    if (itemCount > 0) {
      document.body.classList.add("has-mobile-checkout");
    } else {
      document.body.classList.remove("has-mobile-checkout");
    }
    return () => document.body.classList.remove("has-mobile-checkout");
  }, [itemCount]);

  const resolveStudentDiscount = ():
    | {
        claim: Extract<
          ReturnType<typeof validateStudentClaim>,
          { valid: true }
        >;
        percent: number;
      }
    | { error: string }
    | null => {
    const claim = validateStudentClaim({
      email: studentEmail,
      universityId,
      studentId,
    });

    if (!claim.valid) {
      resetStudentDiscount();
      return { error: claim.error };
    }

    const percent = discountPercent ?? rollStudentDiscountPercent();
    if (discountPercent == null) {
      setDiscountPercent(percent);
    }
    setVerifiedUniversity(claim.university.name);
    return { claim, percent };
  };

  const handleVerifyStudent = () => {
    setError("");
    const result = resolveStudentDiscount();
    if (result && "error" in result) {
      setError(result.error);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!name.trim()) {
      setError("Please enter your name.");
      return;
    }
    if (!phone.trim()) {
      setError("Please enter your phone number.");
      return;
    }
    if (!address.trim()) {
      setError("Please enter your delivery address.");
      return;
    }
    if (selectedItems.length === 0) {
      setError("Please select at least one product.");
      return;
    }

    let studentPayload: {
      university: string;
      studentEmail?: string;
      studentId?: string;
      discountPercent: number;
      discountAmount: number;
      subtotal: number;
    } | null = null;

    if (isStudent) {
      const result = resolveStudentDiscount();
      if (!result || "error" in result) {
        setError(result?.error ?? "Student verification failed.");
        return;
      }
      const applied = applyDiscount(orderSubtotal, result.percent);
      studentPayload = {
        university: result.claim.university.name,
        studentEmail: result.claim.email,
        studentId: result.claim.studentId,
        discountPercent: result.percent,
        discountAmount: applied.discountAmount,
        subtotal: orderSubtotal,
      };
    }

    const url = buildWhatsAppUrl({
      name: name.trim(),
      phone: phone.trim(),
      address: address.trim(),
      items: selectedItems,
      notes: notes.trim() || undefined,
      ...(studentPayload ?? {}),
    });

    window.open(url, "_blank", "noopener,noreferrer");
  };

  const pickles = products.filter((p) => p.category === "pickle");
  const flour = products.filter((p) => p.category === "flour");

  return (
    <>
      <section
        className="relative overflow-hidden bg-navy"
        aria-labelledby="hero-heading"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--color-gold)_0%,_transparent_50%)] opacity-10" />
        <div className="relative mx-auto flex max-w-6xl flex-col items-center gap-8 px-4 py-14 sm:gap-10 sm:px-6 sm:py-20 lg:flex-row lg:py-28">
          <div className="flex-1 text-center lg:text-left">
            <p className="text-xs font-semibold tracking-[0.2em] text-gold uppercase sm:text-sm sm:tracking-[0.25em]">
              Premium Quality
            </p>
            <h1
              id="hero-heading"
              className="mt-3 font-serif text-3xl font-bold leading-tight text-cream min-[480px]:text-4xl sm:text-5xl lg:text-6xl"
            >
              AF Products
            </h1>
            <p className="mt-2 font-serif text-lg text-gold sm:text-xl lg:text-2xl">
              Fresh • Hygienic • Delicious
            </p>
            <p className="mx-auto mt-5 max-w-lg text-sm leading-relaxed text-cream/70 sm:mt-6 sm:text-base lg:mx-0">
              Authentic Sri Lankan pickles and nutritious red rice flour —
              handcrafted with care and delivered straight to your door.
            </p>
            <div className="mt-7 flex w-full flex-col gap-3 sm:mt-8 sm:w-auto sm:flex-row sm:justify-center lg:justify-start">
              <a
                href="#products"
                className="min-h-12 rounded-full bg-gold px-8 py-3.5 text-center text-sm font-semibold leading-none text-navy transition-colors hover:bg-gold-light sm:flex sm:items-center sm:justify-center"
              >
                Browse Products
              </a>
              <a
                href="/gallery"
                className="min-h-12 rounded-full border border-cream/30 px-8 py-3.5 text-center text-sm font-semibold leading-none text-cream transition-colors hover:border-gold hover:text-gold sm:flex sm:items-center sm:justify-center"
              >
                View Gallery
              </a>
            </div>
          </div>
          <div className="relative shrink-0">
            <div className="absolute -inset-3 rounded-full border border-gold/30 sm:-inset-4" />
            <Image
              src="/logo.png"
              alt="AF Products — Premium Sri Lankan pickles and red rice flour, Eravur Patru"
              width={280}
              height={280}
              className="relative h-44 w-44 rounded-full shadow-2xl sm:h-56 sm:w-56 lg:h-[280px] lg:w-[280px]"
              priority
              sizes="(max-width: 640px) 176px, (max-width: 1024px) 224px, 280px"
            />
          </div>
        </div>
      </section>

      <section className="border-b border-gold/10 bg-white py-8 sm:py-12" aria-label="Brand values">
        <div className="mx-auto grid max-w-4xl grid-cols-1 gap-6 px-4 sm:grid-cols-3 sm:gap-4 sm:px-6">
          {[
            { label: "Fresh", desc: "Made with quality ingredients" },
            { label: "Hygienic", desc: "Prepared with utmost care" },
            { label: "Delicious", desc: "Authentic Sri Lankan taste" },
          ].map((item) => (
            <div key={item.label}>
              <p className="font-serif text-lg font-bold text-navy">{item.label}</p>
              <p className="mt-1 text-xs text-navy/50 sm:text-sm">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="products" className="py-12 sm:py-20" aria-labelledby="products-heading">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-8 text-center sm:mb-12">
            <p className="text-xs font-semibold tracking-widest text-gold uppercase sm:text-sm">
              Our Products / எங்கள் பொருட்கள்
            </p>
            <h2
              id="products-heading"
              className="mt-2 font-serif text-2xl font-bold text-navy sm:text-3xl lg:text-4xl"
            >
              Premium Pickles &amp; Flour
            </h2>
            <p className="mt-1 font-tamil text-xl text-navy/70">
              பிரீமியம் ஊறுகாய் &amp; மாவு
            </p>
            <p className="mx-auto mt-4 max-w-xl text-navy/60">
              Select your favourites and set quantities. Prices shown per pack —
              net weight without packing.
            </p>
            <p className="mx-auto mt-1 max-w-xl font-tamil text-sm text-navy/50">
              உங்களுக்குப் பிடித்த பொருட்களைத் தேர்ந்தெடுத்து அளவைக் குறிப்பிடுங்கள்.
              விலை ஒரு அலகுக்கு இலங்கை ரூபாயில் காட்டப்படுகிறது.
            </p>
          </div>

          <h3 className="mb-6 font-serif text-lg font-semibold text-navy">
            Pickles <span className="text-navy/50">/ ஊறுகாய்</span>
          </h3>
          <div className="mb-8 grid grid-cols-1 gap-5 min-[480px]:grid-cols-2 sm:gap-6 lg:grid-cols-4">
            {pickles.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                quantity={quantities[product.id] ?? 0}
                onQuantityChange={handleQuantityChange}
              />
            ))}
          </div>

          <h3 className="mb-6 font-serif text-lg font-semibold text-navy">
            Flour <span className="text-navy/50">/ மாவு</span>
          </h3>
          <div className="grid grid-cols-1 gap-5 min-[480px]:grid-cols-2 sm:max-w-md sm:gap-6 lg:max-w-none lg:grid-cols-4">
            {flour.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                quantity={quantities[product.id] ?? 0}
                onQuantityChange={handleQuantityChange}
              />
            ))}
          </div>
        </div>
      </section>

      <section id="order" className="bg-cream py-12 sm:py-20" aria-labelledby="order-heading">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-8 text-center sm:mb-12">
            <p className="text-xs font-semibold tracking-widest text-gold uppercase sm:text-sm">
              Place Your Order / ஆர்டர் செய்யுங்கள்
            </p>
            <h2
              id="order-heading"
              className="mt-2 font-serif text-2xl font-bold text-navy sm:text-3xl lg:text-4xl"
            >
              Order via WhatsApp
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-navy/60">
              Fill in your details and send your order directly to us. We will
              confirm availability via WhatsApp.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="grid gap-8 lg:grid-cols-2 lg:gap-10">
            <div>
              <h3 className="mb-6 font-serif text-xl font-bold text-navy">
                Your Details
              </h3>
              <div className="space-y-4">
                <div>
                  <label
                    htmlFor="name"
                    className="mb-1.5 block text-sm font-medium text-navy/80"
                  >
                    Full Name *
                  </label>
                  <input
                    id="name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    autoComplete="name"
                    enterKeyHint="next"
                    className={inputClassName}
                  />
                </div>
                <div>
                  <label
                    htmlFor="phone"
                    className="mb-1.5 block text-sm font-medium text-navy/80"
                  >
                    Phone Number *
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="07X XXX XXXX"
                    autoComplete="tel"
                    enterKeyHint="next"
                    className={inputClassName}
                  />
                </div>
                <div>
                  <label
                    htmlFor="address"
                    className="mb-1.5 block text-sm font-medium text-navy/80"
                  >
                    Delivery Address *
                  </label>
                  <textarea
                    id="address"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Your full delivery address"
                    autoComplete="street-address"
                    enterKeyHint="done"
                    rows={3}
                    className={`resize-none ${inputClassName}`}
                  />
                </div>
                <div>
                  <label
                    htmlFor="notes"
                    className="mb-1.5 block text-sm font-medium text-navy/80"
                  >
                    Special Notes (optional)
                  </label>
                  <textarea
                    id="notes"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Any special requests or preferences"
                    rows={2}
                    className={`resize-none ${inputClassName}`}
                  />
                </div>

                <div className="rounded-xl border border-gold/20 bg-white p-4">
                  <label className="flex cursor-pointer items-start gap-3">
                    <input
                      type="checkbox"
                      checked={isStudent}
                      onChange={(e) => {
                        const checked = e.target.checked;
                        setIsStudent(checked);
                        setError("");
                        if (!checked) {
                          setStudentEmail("");
                          setUniversityId("");
                          setStudentId("");
                          resetStudentDiscount();
                        }
                      }}
                      className="mt-1 h-4 w-4 rounded border-gold/40 text-gold focus:ring-gold/30"
                    />
                    <span>
                      <span className="block text-sm font-medium text-navy">
                        I&apos;m a university / NVQ / NAITA student
                      </span>
                      <span className="mt-0.5 block text-xs text-navy/50">
                        State, private, NVQ &amp; NAITA campuses — verify for a
                        lucky 10–30% discount
                      </span>
                    </span>
                  </label>

                  {isStudent && (
                    <div className="mt-4 space-y-3 border-t border-gold/10 pt-4">
                      <div>
                        <label
                          htmlFor="student-email"
                          className="mb-1.5 block text-sm font-medium text-navy/80"
                        >
                          University email
                        </label>
                        <input
                          id="student-email"
                          type="email"
                          value={studentEmail}
                          onChange={(e) => {
                            const value = e.target.value;
                            setStudentEmail(value);
                            resetStudentDiscount();
                            if (value.trim() && isBlockedPersonalEmail(value)) {
                              setError(
                                "Gmail and personal emails are blocked. Use a university / campus email, or leave email empty and verify with campus + student ID.",
                              );
                            } else {
                              setError("");
                            }
                          }}
                          placeholder="name@sliit.lk or @cmb.ac.lk — not Gmail"
                          autoComplete="email"
                          className={inputClassName}
                          aria-invalid={emailBlocked}
                        />
                        {emailBlocked && (
                          <p className="mt-1.5 text-xs text-spice">
                            Gmail / personal emails are not allowed.
                          </p>
                        )}
                        {emailMatchedUni && (
                          <p className="mt-1.5 text-xs text-navy/60">
                            Detected: {emailMatchedUni.name}
                          </p>
                        )}
                      </div>

                      <p className="text-center text-xs text-navy/40">
                        or verify with student ID
                      </p>

                      <div>
                        <label
                          htmlFor="university"
                          className="mb-1.5 block text-sm font-medium text-navy/80"
                        >
                          University
                        </label>
                        <select
                          id="university"
                          value={universityId}
                          onChange={(e) => {
                            setUniversityId(e.target.value);
                            resetStudentDiscount();
                            setError("");
                          }}
                          className={inputClassName}
                        >
                          <option value="">Select university / campus</option>
                          {UNIVERSITY_GROUP_ORDER.map((group) => {
                            const items = UNIVERSITIES.filter(
                              (uni) => getUniversityGroup(uni) === group,
                            );
                            if (items.length === 0) return null;
                            return (
                              <optgroup
                                key={group}
                                label={UNIVERSITY_GROUP_LABELS[group]}
                              >
                                {items.map((uni) => (
                                  <option key={uni.id} value={uni.id}>
                                    {uni.name}
                                  </option>
                                ))}
                              </optgroup>
                            );
                          })}
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="student-id"
                          className="mb-1.5 block text-sm font-medium text-navy/80"
                        >
                          Student ID
                        </label>
                        <input
                          id="student-id"
                          type="text"
                          value={studentId}
                          onChange={(e) => {
                            setStudentId(e.target.value);
                            resetStudentDiscount();
                            setError("");
                          }}
                          placeholder="Student / NVQ / registration ID"
                          className={inputClassName}
                        />
                      </div>

                      <button
                        type="button"
                        onClick={handleVerifyStudent}
                        className="w-full rounded-xl border border-gold/40 bg-cream px-4 py-3 text-sm font-semibold text-navy transition-colors hover:border-gold hover:bg-gold/10"
                      >
                        Verify &amp; unlock discount
                      </button>

                      {discountPercent != null && verifiedUniversity && (
                        <p className="rounded-lg bg-gold/10 px-3 py-2 text-sm text-navy">
                          {discountPercent === 30 ? (
                            <>
                              Lucky you! <strong>{discountPercent}%</strong> off
                              for {verifiedUniversity}
                            </>
                          ) : (
                            <>
                              Verified: <strong>{discountPercent}%</strong>{" "}
                              student discount for {verifiedUniversity}
                            </>
                          )}
                        </p>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div>
              <h3 className="mb-6 font-serif text-xl font-bold text-navy">
                Order Summary
              </h3>
              <div className="rounded-2xl border border-gold/20 bg-white p-6">
                {selectedItems.length === 0 ? (
                  <p className="py-6 text-center text-sm text-navy/40">
                    No products selected yet. Choose items from the products
                    section above.
                  </p>
                ) : (
                  <ul className="space-y-3">
                    {selectedItems.map((item) => (
                      <li
                        key={item.productName}
                        className="flex items-center justify-between border-b border-gold/10 pb-3 text-sm last:border-0"
                      >
                        <div>
                          <span className="text-navy/80">{item.productName}</span>
                          <p className="text-xs text-navy/40">
                            {formatPrice(item.price)} ·{" "}
                            {formatWeight(item.weightGrams)} each
                          </p>
                        </div>
                        <span className="text-right font-semibold text-navy">
                          × {item.quantity}
                          <span className="block text-xs text-gold">
                            {formatPrice(item.price * item.quantity)}
                          </span>
                        </span>
                      </li>
                    ))}
                  </ul>
                )}

                {selectedItems.length > 0 && (
                  <div className="mt-4 space-y-2 border-t border-gold/20 pt-4">
                    {discountApplied && discountPercent != null ? (
                      <>
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-navy/70">Subtotal</span>
                          <span className="text-navy">
                            {formatPrice(orderSubtotal)}
                          </span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-navy/70">
                            Student discount ({discountPercent}%
                            {discountPercent === 30 ? " · lucky!" : ""})
                          </span>
                          <span className="text-navy">
                            −{formatPrice(discountApplied.discountAmount)}
                          </span>
                        </div>
                      </>
                    ) : null}
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-navy">
                        Total / மொத்தம்
                      </span>
                      <span className="font-serif text-lg font-bold text-gold">
                        {formatPrice(orderTotal)}
                      </span>
                    </div>
                  </div>
                )}

                {error && (
                  <p className="mt-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="mt-6 flex min-h-14 w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-6 py-4 text-base font-semibold text-white transition-all hover:bg-[#1fb855] hover:shadow-lg active:scale-[0.98]"
                >
                  <WhatsAppIcon />
                  Send Order on WhatsApp
                </button>
                <p className="mt-3 text-center text-xs text-navy/40">
                  You will be redirected to WhatsApp to send your order to{" "}
                  <span className="font-medium text-navy/60">077 352 9674</span>
                </p>
              </div>
            </div>
          </form>
        </div>
      </section>

      <WhatsAppFab
        itemCount={itemCount}
        total={orderTotal}
        hasDiscount={discountApplied != null}
      />
    </>
  );
}
