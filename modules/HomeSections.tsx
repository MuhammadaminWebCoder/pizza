import Image from "next/image";
import Link from "next/link";
import {
  Award,
  ChefHat,
  Clock3,
  Flame,
  MapPin,
  Sparkles,
  Star,
  Truck,
} from "lucide-react";

const heroStats = [
  { value: "30+", label: "pizza turi" },
  { value: "25 min", label: "o'rtacha yetkazish" },
  { value: "4.9", label: "mijozlar bahosi" },
];

const aboutCards = [
  {
    icon: ChefHat,
    title: "Qo'lda tayyorlangan xamir",
    text: "Har kuni yangi qorilgan xamir, tabiiy sous va mozzarella bilan pishiramiz.",
  },
  {
    icon: Flame,
    title: "Tandirdek issiq pech",
    text: "Pizzalar yuqori haroratda tez pishadi, chetlari qarsildoq va ichi yumshoq qoladi.",
  },
  {
    icon: Truck,
    title: "Tez va ozoda yetkazish",
    text: "Buyurtma holati aniq, qadoqlash issiqlikni yaxshi ushlab turadi.",
  },
];

const portfolioItems = [
  {
    title: "Family Set",
    category: "Katta yig'ilishlar uchun",
    image:
      "https://images.unsplash.com/photo-1548369937-47519962c11a?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Spicy Night",
    category: "Achchiq ta'mlar kolleksiyasi",
    image:
      "https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Cheese Lab",
    category: "Pishloqli maxsus retseptlar",
    image:
      "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&w=900&q=80",
  },
];

export const HeroSection = () => {
  return (
    <section className="relative overflow-hidden bg-[#fff7ec]">
      <div className="absolute inset-x-0 top-0 h-32 bg-white/70" />
      <div className="mx-auto grid min-h-[calc(100vh-92px)] w-full max-w-[1340px] items-center gap-10 px-5 py-12 sm:px-8 lg:grid-cols-[1fr_0.92fr] lg:px-11 lg:py-16">
        <div className="relative z-10 max-w-3xl reveal-up">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-orange-200 bg-white px-4 py-2 text-sm font-bold text-[#d9470f] shadow-sm">
            <Sparkles size={16} />
            Yangi pishgan pizza
          </div>

          <h1 className="max-w-3xl text-5xl font-black leading-[0.95] text-neutral-950 sm:text-6xl lg:text-7xl">
            React Pizza
          </h1>
          <p className="mt-5 max-w-2xl text-lg font-medium leading-8 text-neutral-600 sm:text-xl">
            Issiq, qarsildoq va zamonaviy pizza buyurtma platformasi. Bu yerda
            menyuni ko'rib, o'lchamini tanlab, bir necha bosishda buyurtma berasiz.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="#menu"
              className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#fe5f1e] px-7 py-3 text-base font-black text-white shadow-xl shadow-orange-500/25 transition hover:-translate-y-0.5 hover:bg-[#e85012]"
            >
              Menyuni ko'rish
            </Link>
            <Link
              href="#portfolio"
              className="inline-flex min-h-12 items-center justify-center rounded-full border-2 border-neutral-950 bg-white px-7 py-3 text-base font-black text-neutral-950 transition hover:-translate-y-0.5 hover:bg-neutral-950 hover:text-white"
            >
              Kolleksiyalar
            </Link>
          </div>

          <div className="mt-10 grid max-w-xl grid-cols-3 gap-3">
            {heroStats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-orange-100 bg-white/80 px-4 py-4 shadow-sm"
              >
                <div className="text-2xl font-black text-neutral-950">{stat.value}</div>
                <div className="mt-1 text-sm font-semibold text-neutral-500">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[560px] slide-in">
          <div className="absolute -left-4 top-8 z-20 rounded-2xl bg-white px-4 py-3 shadow-xl shadow-orange-950/10">
            <div className="flex items-center gap-2 text-sm font-black text-neutral-950">
              <Star className="fill-[#ffb703] text-[#ffb703]" size={17} />
              4.9 reyting
            </div>
            <p className="mt-1 text-xs font-semibold text-neutral-500">Mijozlar tanlovi</p>
          </div>

          <div className="relative aspect-square overflow-hidden rounded-[2rem] bg-[#fe5f1e] shadow-2xl shadow-orange-950/20">
            <Image
              src="https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1100&q=80"
              alt="Issiq pepperoni pizza"
              fill
              priority
              sizes="(max-width: 1024px) 90vw, 560px"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 rounded-2xl bg-white/90 p-4 backdrop-blur">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-bold text-[#fe5f1e]">Bugungi hit</p>
                  <h2 className="text-xl font-black text-neutral-950">Pepperoni flame</h2>
                </div>
                <div className="rounded-full bg-neutral-950 px-4 py-2 text-sm font-black text-white">
                  25 min
                </div>
              </div>
            </div>
          </div>

          <div className="absolute -right-3 -top-3 hidden h-24 w-24 rounded-full bg-white shadow-xl sm:grid sm:place-items-center orbit">
            <Flame className="text-[#fe5f1e]" size={34} />
          </div>
        </div>
      </div>
    </section>
  );
};

export const AboutSection = () => {
  return (
    <section id="about" className="bg-white py-16 sm:py-20">
      <div className="mx-auto grid w-full max-w-[1340px] gap-10 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:px-11">
        <div className="reveal-up">
          <p className="text-sm font-black uppercase tracking-[0.22em] text-[#fe5f1e]">
            Biz haqimizda
          </p>
          <h2 className="mt-3 text-4xl font-black leading-tight text-neutral-950 sm:text-5xl">
            Pizza faqat taom emas, bu tez va yoqimli lahza.
          </h2>
          <p className="mt-5 text-lg leading-8 text-neutral-600">
            Bizning maqsadimiz oddiy: mazali mahsulot, chiroyli servis va
            buyurtma jarayonini bir necha bosqichda tugatish.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          {aboutCards.map((card, index) => {
            const Icon = card.icon;

            return (
              <article
                key={card.title}
                className="reveal-up rounded-3xl border border-neutral-100 bg-[#fffaf3] p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl hover:shadow-orange-950/10"
                style={{ animationDelay: `${index * 120}ms` }}
              >
                <div className="mb-5 grid h-12 w-12 place-items-center rounded-2xl bg-[#fe5f1e] text-white">
                  <Icon size={23} />
                </div>
                <h3 className="text-lg font-black text-neutral-950">{card.title}</h3>
                <p className="mt-3 text-sm font-medium leading-6 text-neutral-600">{card.text}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export const PortfolioSection = () => {
  return (
    <section id="portfolio" className="bg-neutral-950 py-16 text-white sm:py-20">
      <div className="mx-auto w-full max-w-[1340px] px-5 sm:px-8 lg:px-11">
        <div className="mb-10 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl reveal-up">
            <p className="text-sm font-black uppercase tracking-[0.22em] text-orange-300">
              Kolleksiyalar
            </p>
            <h2 className="mt-3 text-4xl font-black leading-tight sm:text-5xl">
              Brend uchun tayyorlangan pizza kolleksiyalari.
            </h2>
          </div>
          <div className="flex items-center gap-3 rounded-full bg-white/10 px-5 py-3 text-sm font-bold text-white/80">
            <Award size={18} />
            Maxsus menyu
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {portfolioItems.map((item, index) => (
            <article
              key={item.title}
              className="group reveal-up overflow-hidden rounded-3xl bg-white/5"
              style={{ animationDelay: `${index * 140}ms` }}
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 90vw, 420px"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                <div className="absolute bottom-5 left-5 right-5">
                  <p className="text-sm font-bold text-orange-200">{item.category}</p>
                  <h3 className="mt-1 text-2xl font-black">{item.title}</h3>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 grid gap-4 rounded-3xl border border-white/10 bg-white/5 p-5 sm:grid-cols-3">
          <div className="flex items-center gap-3">
            <Clock3 className="text-orange-300" />
            <span className="font-bold">Har kuni 10:00-23:00</span>
          </div>
          <div className="flex items-center gap-3">
            <MapPin className="text-orange-300" />
            <span className="font-bold">Toshkent bo'ylab yetkazish</span>
          </div>
          <div className="flex items-center gap-3">
            <Sparkles className="text-orange-300" />
            <span className="font-bold">Har kuni yangi xamir</span>
          </div>
        </div>
      </div>
    </section>
  );
};
