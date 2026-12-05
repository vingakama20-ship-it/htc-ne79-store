"use client";

import React, { useState } from "react";
import { supabase } from "./lib/supabase";

interface OrderFormState {
  fullName: string;
  phone: string;
  email: string;
  address: string;
  deliveryOption: "home" | "pickup_point" | "no_delivery";
  notes: string;
}

const GREETINGS = [
  { lang: "الفرنسية", word: "Bonjour" },
  { lang: "الإنجليزية", word: "Hello" },
  { lang: "الإسبانية", word: "Hola" },
  { lang: "الألمانية", word: "Hallo" },
  { lang: "الإيطالية", word: "Ciao" },
  { lang: "البرتغالية", word: "Olá" },
  { lang: "الصينية", word: "你好" },
  { lang: "اليابانية", word: "こんにちは" },
  { lang: "الكورية", word: "안녕하세요" },
  { lang: "العربية", word: "مرحبا" },
  { lang: "الروسية", word: "Привет" },
  { lang: "الهندية", word: "नमस्ते" },
  { lang: "التركية", word: "Merhaba" },
  { lang: "الفيتنامية", word: "Xin chào" },
];

const SPECS = [
  {
    title: "ترجمة ذكاء اصطناعي حتى 134 لغة",
    detail:
      "ترجمة ثنائية الاتجاه، وضع المحادثة، وضع الاجتماعات، ومساعد صوتي ذكي عبر التطبيق المخصص على الهاتف.",
  },
  {
    title: "Bluetooth 6.0 وزمن استجابة أقل من 30 ms",
    detail:
      "اتصال لاسلكي True Wireless سريع ومستقر بمدى يقارب 10 أمتار، مناسب للموسيقى والفيديو والمكالمات والألعاب.",
  },
  {
    title: "صوت Hi-Fi ومشغلات 10 mm",
    detail:
      "جهير غني ومتوسطات متوازنة وترددات عالية واضحة، استجابة تردد 20 Hz – 20 kHz، مع دعم كوديك AAC وSBC.",
  },
  {
    title: "ميكروفون HD مع عزل الضوضاء ENC",
    detail:
      "تقنية إلغاء الضوضاء البيئية لتقليل الأصوات المحيطة وجعل المكالمات أكثر وضوحاً.",
  },
  {
    title: "خفيفة جداً: 3 غرام لكل سماعة",
    detail:
      "راحة طويلة للاستماع للموسيقى، البودكاست والكتب الصوتية، قبل النوم، الألعاب، الاجتماعات، والمكالمات.",
  },
  {
    title: "مقاومة IPX5 وتحكم باللمس",
    detail:
      "حماية من التعرق ورذاذ الماء. نقرتان: رفع الصوت (يسار) / خفض الصوت (يمين)؛ ضغط مطول 3s/5s: تشغيل/إيقاف.",
  },
  {
    title: "البطارية والشحن عبر USB-C",
    detail:
      "حوالي 3.5 ساعة تشغيل لكل شحنة، مدة شحن حوالي 1.5 ساعة، منفذ USB-C، بطارية معلنة 230 mAh، وشاشة LED على العلبة.",
  },
  {
    title: "تصميم TWS داخل الأذن",
    detail:
      "لون أزرق داكن مع داخلية برونزية/نحاسية وسدادات سيليكون، متوافقة مع الأجهزة الداعمة للبلوتوث.",
  },
];

const SIMILAR_MODELS = [
  {
    name: "HTC NE76",
    desc: "سماعات Bluetooth 6.0 مع ترجمة ذكاء اصطناعي | مخصصة للنوم (134 لغة)",
  },
  {
    name: "HTC NE40",
    desc: "سماعات Bluetooth 6.0، ترجمة ذكاء اصطناعي، شاشة LED وإلغاء الضوضاء",
  },
  {
    name: "موديل ترجمة 134 لغة (تصميم حول الأذن)",
    desc: "سماعات ترجمة فورية حتى 134 لغة الظاهرة ضمن المنتجات المشابهة",
  },
];

export default function HtcNe79ArabicPage() {
  const [quantity, setQuantity] = useState<number>(1);
  const [submittedOrder, setSubmittedOrder] = useState<OrderFormState | null>(
    null
  );
  const [isSubmitting, setIsSubmitting] = useState(false);
const [submitError, setSubmitError] = useState<string | null>(null);
  const [form, setForm] = useState<OrderFormState>({
    fullName: "",
    phone: "",
    email: "",
    address: "",
    deliveryOption: "home",
    notes: "",
  });

  const currentPrice = 4000;
  const oldPrice = 5500;

  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault(); if (isSubmitting || submittedOrder) return;
  setSubmitError(null);

  if (!form.fullName.trim() || !form.phone.trim() || !form.email.trim()) {
    setSubmitError("يرجى ملء الاسم واللقب، رقم الهاتف، والبريد الإلكتروني.");
    return;
  }

  setIsSubmitting(true);

  const totalAmount = currentPrice * quantity;

  const { error } = await supabase.from("orders").insert([
    {
      full_name: form.fullName.trim(),
      phone: form.phone.trim(),
      email: form.email.trim(),
      delivery_status: form.deliveryOption,
      address_wilaya: form.address.trim(),
      notes: form.notes.trim(),
      product_model: "HTC NE79",
      quantity,
      total_price: `${totalAmount.toLocaleString("fr-DZ")} د.ج`,
    },
  ]);

  setIsSubmitting(false);

  if (error) {
    setSubmitError("تعذّر حفظ الطلب حالياً. يرجى المحاولة مرة أخرى.");
    return;
  }

  setSubmittedOrder({ ...form });
};

  return (
    <main
      dir="rtl"
      className="min-h-screen bg-[#090A0D] text-[#F4F6FA] selection:bg-[#2563EB] selection:text-white"
    >
      {/* الشريط العلوي */}
      <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-[#090A0D]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <span className="h-2.5 w-2.5 rounded-full bg-[#2563EB]" />
            <span className="text-lg font-bold tracking-wider">HTC NE79</span>
          </div>
          <nav className="hidden items-center gap-6 text-sm text-[#9AA3B2] md:flex">
            <a href="#features" className="transition hover:text-white">
              الترجمة والتحكم
            </a>
            <a href="#specs" className="transition hover:text-white">
              المواصفات التقنية
            </a>
            <a href="#similar" className="transition hover:text-white">
              موديلات مشابهة
            </a>
          </nav>
          <a
            href="#order-section"
            className="rounded-lg bg-[#2563EB] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#1D4ED8]"
          >
            اطلب الآن
          </a>
        </div>
      </header>

      {/* الواجهة الرئيسية */}
      <section className="relative overflow-hidden border-b border-white/[0.08] py-16 md:py-24">
        <div className="pointer-events-none absolute -top-24 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-[#2563EB]/20 blur-[120px]" />
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 lg:grid-cols-2">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#C68B59]/40 bg-[#111318] px-3.5 py-1.5 text-xs font-medium text-[#C68B59]">
              <span>أزرق مع ترجمة (Bleu avec traduction)</span>
              <span>•</span>
              <span>Bluetooth 6.0 • ENC • IPX5</span>
            </div>

            <h1 className="text-4xl font-extrabold leading-tight sm:text-5xl">
              سماعات HTC NE79 اللاسلكية مع ترجمة ذكاء اصطناعي لـ 134 لغة
            </h1>

            <p className="text-lg leading-relaxed text-[#9AA3B2]">
              لا تدع حاجز اللغة يوقفك. قوة{" "}
              <span className="font-semibold text-white">Bluetooth 6.0</span>،
              وزمن استجابة{" "}
              <span className="font-semibold text-white">&lt; 30 ms</span>،
              وترجمة فورية حتى{" "}
              <span className="font-semibold text-white">134 لغة</span> في وزن
              خفيف جداً يبلغ{" "}
              <span className="font-semibold text-white">3 غرام</span> فقط.
            </p>

            <div className="rounded-xl border border-white/[0.08] bg-[#111318] px-4 py-3 text-sm font-medium text-[#F4F6FA]">
              الأقوى في فئتها العملية: صوت Hi-Fi بمشغلات 10 mm، عزل ضوضاء ENC،
              ومقاومة IPX5 لتجربة يومية سريعة ومريحة.
            </div>

            {/* السعر الحالي والسعر السابق المشطوب */}
            <div className="flex flex-wrap items-baseline gap-4 pt-1">
              <span className="text-3xl font-extrabold text-white">
                {currentPrice.toLocaleString("fr-DZ")} د.ج
              </span>
              <span className="text-lg font-medium text-[#9AA3B2] line-through decoration-[#C68B59] decoration-2">
                {oldPrice.toLocaleString("fr-DZ")} د.ج
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <div className="flex items-center rounded-lg border border-white/[0.1] bg-[#111318]">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="px-3.5 py-2.5 text-base font-bold text-[#9AA3B2] hover:text-white"
                  aria-label="تقليل الكمية"
                >
                  -
                </button>
                <span className="px-3 text-sm font-semibold">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  className="px-3.5 py-2.5 text-base font-bold text-[#9AA3B2] hover:text-white"
                  aria-label="زيادة الكمية"
                >
                  +
                </button>
              </div>

              <a
                href="#order-section"
                className="rounded-lg bg-[#2563EB] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#1D4ED8]"
              >
                شراء الآن ({(currentPrice * quantity).toLocaleString("fr-DZ")} د.ج)
              </a>
            </div>
          </div>

          {/* صورة السماعات */}
          <div className="relative flex justify-center">
            <div className="w-full max-w-md overflow-hidden rounded-2xl border border-white/[0.08] bg-[#111318] p-4 shadow-2xl">
              <img
                src="/images/htc-ne79.jpg"
                alt="سماعات HTC NE79 مع ترجمة ذكاء اصطناعي"
                className="aspect-[4/5] w-full rounded-xl object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* قسم الترجمة 134 لغة والتحكم باللمس */}
      <section
        id="features"
        className="border-b border-white/[0.08] py-16 md:py-20"
      >
        <div className="mx-auto max-w-6xl space-y-12 px-6">
          <div className="grid gap-8 lg:grid-cols-2">
            <div className="space-y-4 rounded-2xl border border-white/[0.08] bg-[#111318] p-7">
              <span className="text-xs font-semibold text-[#2563EB]">
                الترجمة الفورية بالذكاء الاصطناعي
              </span>
              <h2 className="text-2xl font-bold">
                ترجمة ذكاء اصطناعي حتى 134 لغة
              </h2>
              <p className="text-sm leading-relaxed text-[#9AA3B2]">
                تُفعّل ميزة الترجمة عبر تحميل التطبيق المخصص على الهاتف المحمول،
                وتدعم الترجمة ثنائية الاتجاه، وضع المحادثة اليومية، وضع
                الاجتماعات، ومساعد الذكاء الاصطناعي الصوتي للسفر واللقاءات
                والتواصل.
              </p>
              <div className="flex flex-wrap gap-2 pt-2">
                {GREETINGS.map((item) => (
                  <span
                    key={item.lang}
                    className="rounded-md border border-white/[0.08] bg-[#090A0D] px-3 py-1.5 text-xs text-[#F4F6FA]"
                  >
                    <strong className="text-[#C68B59]">{item.word}</strong> (
                    {item.lang})
                  </span>
                ))}
              </div>
            </div>

            <div className="space-y-5 rounded-2xl border border-white/[0.08] bg-[#111318] p-7">
              <span className="text-xs font-semibold text-[#C68B59]">
                التحكم باللمس والتطبيق
              </span>
              <h2 className="text-2xl font-bold">
                تحكم سريع ومباشر بدون إخراج الهاتف
              </h2>
              <ul className="space-y-3 text-sm text-[#9AA3B2]">
                <li className="rounded-xl border border-white/[0.06] bg-[#090A0D] p-4">
                  <span className="font-semibold text-white">نقرتان (Tap twice):</span>{" "}
                  رفع الصوت (يسار L) / خفض الصوت (يمين R)
                </li>
                <li className="rounded-xl border border-white/[0.06] bg-[#090A0D] p-4">
                  <span className="font-semibold text-white">
                    ضغط مطول 3s/5s:
                  </span>{" "}
                  تشغيل / إيقاف الطاقة (Power on/off)
                </li>
                <li className="rounded-xl border border-white/[0.06] bg-[#090A0D] p-4">
                  <span className="font-semibold text-white">
                    إدارة متكاملة:
                  </span>{" "}
                  التحكم بالصوت، إدارة المكالمات، وضبط الوظائف الذكية عبر
                  التطبيق المتوافق.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* قسم المواصفات التقنية الكاملة */}
      <section
        id="specs"
        className="border-b border-white/[0.08] py-16 md:py-20"
      >
        <div className="mx-auto max-w-6xl space-y-8 px-6">
          <div className="space-y-2">
            <span className="text-xs font-semibold text-[#2563EB]">
              المواصفات الكاملة
            </span>
            <h2 className="text-3xl font-bold">لماذا تختار سماعات HTC NE79؟</h2>
            <p className="max-w-3xl text-sm leading-relaxed text-[#9AA3B2]">
              تجمع HTC NE79 بين Bluetooth 6.0، صوت Hi-Fi بمشغلات 10 mm، زمن
              استجابة أقل من 30 ms، ترجمة حتى 134 لغة، وزن 3 غرام لكل سماعة،
              ميكروفون ENC، ومقاومة IPX5 للاستخدام اليومي المتنوع.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SPECS.map((spec) => (
              <div
                key={spec.title}
                className="space-y-2 rounded-2xl border border-white/[0.08] bg-[#111318] p-5"
              >
                <h3 className="text-base font-bold text-white">{spec.title}</h3>
                <p className="text-xs leading-relaxed text-[#9AA3B2]">
                  {spec.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* قسم الموديلات المشابهة */}
      <section
        id="similar"
        className="border-b border-white/[0.08] py-16 md:py-20"
      >
        <div className="mx-auto max-w-6xl space-y-8 px-6">
          <h2 className="text-2xl font-bold">منتجات مشابهة</h2>
          <div className="grid gap-5 md:grid-cols-3">
            {SIMILAR_MODELS.map((model) => (
              <div
                key={model.name}
                className="space-y-2 rounded-2xl border border-white/[0.08] bg-[#111318] p-6"
              >
                <h3 className="text-lg font-bold text-[#2563EB]">{model.name}</h3>
                <p className="text-sm text-[#9AA3B2]">{model.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* نموذج معلومات المشتري */}
      <section id="order-section" className="py-16 md:py-24">
        <div className="mx-auto max-w-3xl px-6">
          <div className="space-y-6 rounded-2xl border border-white/[0.08] bg-[#111318] p-7 md:p-10">
            <div className="space-y-2">
              <span className="text-xs font-semibold text-[#2563EB]">
                بيانات المشتري وإتمام الطلب
              </span>
              <h2 className="text-2xl font-bold">أدخل معلوماتك للشراء</h2>
              <p className="text-sm text-[#9AA3B2]">
                المنتج: <strong className="text-white">HTC NE79</strong> —
                الكمية: <strong className="text-white">{quantity}</strong> —
                المجموع:{" "}
                <strong className="text-white">
                  {(currentPrice * quantity).toLocaleString("fr-DZ")} د.ج
                </strong>{" "}
                (بدلاً من{" "}
                <span className="line-through">
                  {(oldPrice * quantity).toLocaleString("fr-DZ")} د.ج
                </span>
                )
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#9AA3B2]">
                    الاسم واللقب *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.fullName}
                    onChange={(e) =>
                      setForm({ ...form, fullName: e.target.value })
                    }
                    placeholder="مثال: ياسين منصوري"
                    className="w-full rounded-xl border border-white/[0.1] bg-[#090A0D] px-4 py-3 text-sm text-white outline-none focus:border-[#2563EB]"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#9AA3B2]">
                    رقم الهاتف *
                  </label>
                  <input
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="مثال: 0550 00 00 00"
                    className="w-full rounded-xl border border-white/[0.1] bg-[#090A0D] px-4 py-3 text-sm text-white outline-none focus:border-[#2563EB]"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#9AA3B2]">
                    البريد الإلكتروني *
                  </label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="name@example.com"
                    className="w-full rounded-xl border border-white/[0.1] bg-[#090A0D] px-4 py-3 text-sm text-white outline-none focus:border-[#2563EB]"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#9AA3B2]">
                    حالة التوصيل
                  </label>
                  <select
                    value={form.deliveryOption}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        deliveryOption: e.target
                          .value as OrderFormState["deliveryOption"],
                      })
                    }
                    className="w-full rounded-xl border border-white/[0.1] bg-[#090A0D] px-4 py-3 text-sm text-white outline-none focus:border-[#2563EB]"
                  >
                    <option value="home">التوصيل متوفر — إلى المنزل</option>
                    <option value="pickup_point">
                      التوصيل متوفر — إلى مكتب / نقطة استلام
                    </option>
                    <option value="no_delivery">
                      بدون توصيل — استلام مباشر
                    </option>
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-[#9AA3B2]">
                  العنوان والولاية
                </label>
                <input
                  type="text"
                  value={form.address}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                  placeholder="الولاية، المدينة أو العنوان التفصيلي"
                  className="w-full rounded-xl border border-white/[0.1] bg-[#090A0D] px-4 py-3 text-sm text-white outline-none focus:border-[#2563EB]"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-[#9AA3B2]">
                  ملاحظات إضافية
                </label>
                <textarea
                  rows={2}
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  placeholder="اختياري..."
                  className="w-full rounded-xl border border-white/[0.1] bg-[#090A0D] px-4 py-3 text-sm text-white outline-none focus:border-[#2563EB]"
                />
              </div>

              <button
  type="submit"
  disabled={isSubmitting || Boolean(submittedOrder)}
  className="w-full rounded-xl bg-[#2563EB] py-3.5 text-sm font-bold text-white transition hover:bg-[#1D4ED8] disabled:cursor-not-allowed disabled:opacity-50"
>
  {submittedOrder
    ? "تم تسجيل الطلب بنجاح"
    : isSubmitting
    ? "جاري تسجيل الطلب..."
    : "تأكيد طلب الشراء"}
</button>
            </form>

            {submittedOrder && (
              <div className="space-y-1.5 rounded-xl border border-[#2563EB]/50 bg-[#090A0D] p-5 text-sm">
                <p className="font-bold text-white">
                  تم تسجيل طلب المشتري: {submittedOrder.fullName}
                </p>
                <p className="text-[#9AA3B2]">
                  رقم الهاتف: {submittedOrder.phone} | البريد الإلكتروني:{" "}
                  {submittedOrder.email}
                </p>
                <p className="text-[#9AA3B2]">
                  التوصيل:{" "}
                  {submittedOrder.deliveryOption === "home"
                    ? "التوصيل متوفر — إلى المنزل"
                    : submittedOrder.deliveryOption === "pickup_point"
                    ? "التوصيل متوفر — إلى مكتب / نقطة استلام"
                    : "بدون توصيل — استلام مباشر"}
                  {submittedOrder.address ? ` — ${submittedOrder.address}` : ""}
                </p>
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}        
