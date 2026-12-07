import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState, type FormEvent } from "react";
import {
  ArrowDownRight,
  ArrowRight,
  Check,
  Minus,
  Plus,
  Search,
  ShoppingBag,
  Trash2,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

const products = [
  {
    id: "sculpt-legging",
    name: "Sculpt High-Rise Legging",
    category: "Women",
    description: "A second-skin feel for the long way around.",
    price: 88,
    image: "/kinetic-product-leggings-black.webp",
    imageAlt: "Black woman wearing a forest-green sports bra and legging set",
    tone: "swatch-forest",
    label: "BEST SELLER",
  },
  {
    id: "tempo-set",
    name: "Tempo Studio Set",
    category: "Women",
    description: "The set you reach for, rep after rep.",
    price: 112,
    image: "/kinetic-product-set-black.webp",
    imageAlt: "Black woman wearing a deep berry training set",
    tone: "swatch-berry",
    label: "JUST IN",
  },
  {
    id: "pace-jacket",
    name: "Pace Track Jacket",
    category: "Men",
    description: "A light layer for the warm-up and beyond.",
    price: 96,
    image: "/kinetic-product-top-black.webp",
    imageAlt: "Black man wearing a charcoal training jacket and shorts",
    tone: "swatch-smoke",
    label: null,
  },
  {
    id: "everyday-set",
    name: "Everyday Movement Set",
    category: "Women",
    description: "Easy support, wherever your day takes you.",
    price: 124,
    image: "/kinetic-product-lime-black.webp",
    imageAlt: "Black woman wearing a chartreuse sports bra and leggings",
    tone: "swatch-signal",
    label: "NEW COLOR",
  },
] as const;

type Product = (typeof products)[number];
type BagItem = { product: Product; size: string; quantity: number };
type Category = "All" | "Women" | "Men";
const sizes = ["XS", "S", "M", "L", "XL"];
const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Kinetic — Performance Wear, Made to Move" },
      {
        name: "description",
        content: "Explore Kinetic performance wear for training, movement, and everything between.",
      },
      { property: "og:title", content: "Kinetic — Performance Wear, Made to Move" },
      {
        property: "og:description",
        content: "Explore Kinetic performance wear for training, movement, and everything between.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [category, setCategory] = useState<Category>("All");
  const [sizesByProduct, setSizesByProduct] = useState<Record<string, string>>({});
  const [bag, setBag] = useState<BagItem[]>([]);
  const [bagOpen, setBagOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchText, setSearchText] = useState("");

  const visibleProducts = useMemo(() => {
    const query = searchText.trim().toLowerCase();
    return products.filter((product) => {
      const matchesCategory = category === "All" || product.category === category;
      const matchesSearch =
        !query || `${product.name} ${product.category}`.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
  }, [category, searchText]);

  const itemCount = bag.reduce((total, item) => total + item.quantity, 0);
  const subtotal = bag.reduce((total, item) => total + item.product.price * item.quantity, 0);

  function scrollToCollection(nextCategory?: Category) {
    if (nextCategory) setCategory(nextCategory);
    document.getElementById("the-line")?.scrollIntoView({ behavior: "smooth" });
  }

  function addToBag(product: Product) {
    const size = sizesByProduct[product.id] ?? "M";
    setBag((currentBag) => {
      const existing = currentBag.find(
        (item) => item.product.id === product.id && item.size === size,
      );
      if (existing) {
        return currentBag.map((item) =>
          item.product.id === product.id && item.size === size
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }
      return [...currentBag, { product, size, quantity: 1 }];
    });
  }

  function changeQuantity(productId: string, size: string, change: number) {
    setBag((currentBag) =>
      currentBag
        .map((item) =>
          item.product.id === productId && item.size === size
            ? { ...item, quantity: item.quantity + change }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  }

  function selectCategory(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSearchOpen(false);
    scrollToCollection();
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="flex min-h-9 items-center justify-center bg-primary px-4 py-2 text-center text-xs font-medium text-primary-foreground">
        <span>Made for the miles, the reps, and everything between.</span>
      </div>

      <header className="relative z-20 border-b border-border bg-background">
        <div className="mx-auto flex min-h-[76px] max-w-[1480px] items-center justify-between gap-3 px-5 md:px-10">
          <nav aria-label="Shop categories" className="hidden items-center gap-7 md:flex">
            <button
              type="button"
              onClick={() => scrollToCollection("Women")}
              className="text-sm font-medium transition-colors hover:text-muted-foreground"
            >
              Women
            </button>
            <button
              type="button"
              onClick={() => scrollToCollection("Men")}
              className="text-sm font-medium transition-colors hover:text-muted-foreground"
            >
              Men
            </button>
            <button
              type="button"
              onClick={() => scrollToCollection("All")}
              className="text-sm font-medium transition-colors hover:text-muted-foreground"
            >
              New arrivals
            </button>
          </nav>

          <button
            type="button"
            onClick={() => scrollToCollection("All")}
            aria-label="Kinetic home"
            className="font-display text-2xl font-black tracking-[0.16em] md:absolute md:left-1/2 md:-translate-x-1/2"
          >
            KINETIC<span className="text-foreground">.</span>
          </button>

          <div className="flex items-center gap-1.5">
            <label className="hidden h-10 items-center gap-2 rounded-full border border-border px-3.5 sm:flex">
              <Search aria-hidden="true" className="size-4 text-muted-foreground" />
              <input
                type="search"
                aria-label="Search products"
                placeholder="Search the line"
                value={searchText}
                onChange={(event) => setSearchText(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter") scrollToCollection();
                }}
                className="w-28 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
              />
            </label>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              aria-label={searchOpen ? "Close search" : "Search products"}
              aria-expanded={searchOpen}
              className="rounded-full"
              onClick={() => setSearchOpen((open) => !open)}
            >
              <Search aria-hidden="true" />
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              aria-label={`Shopping bag, ${itemCount} items`}
              className="relative rounded-full"
              onClick={() => setBagOpen(true)}
            >
              <ShoppingBag aria-hidden="true" />
              {itemCount > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex size-[18px] items-center justify-center rounded-full bg-signal text-[10px] font-bold text-signal-foreground">
                  {itemCount}
                </span>
              )}
            </Button>
          </div>
        </div>

        {searchOpen && (
          <form
            onSubmit={selectCategory}
            className="absolute inset-x-0 top-full flex items-center gap-3 border-b border-border bg-background px-5 py-3 shadow-sm sm:hidden"
          >
            <Search aria-hidden="true" className="size-4 text-muted-foreground" />
            <input
              type="search"
              aria-label="Search products"
              placeholder="Search the line"
              value={searchText}
              onChange={(event) => setSearchText(event.target.value)}
              className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
            />
            <Button type="submit" variant="ghost" size="icon" aria-label="View search results">
              <ArrowRight aria-hidden="true" />
            </Button>
          </form>
        )}
      </header>

      <main>
        <section aria-labelledby="campaign-title" className="px-3 pt-3 md:px-6 md:pt-6">
          <div className="relative mx-auto aspect-[4/5] max-h-[790px] max-w-[1560px] overflow-hidden bg-muted md:aspect-[16/8]">
            <img
              src="/kinetic-campaign-black.webp"
              alt="Black athlete in Kinetic lime training wear, stepping onto a box in a sunlit studio"
              fetchPriority="high"
              className="absolute inset-0 size-full object-cover object-[67%_center] md:object-center"
            />
            <div aria-hidden="true" className="campaign-scrim absolute inset-0" />
            <div className="relative z-10 flex h-full items-center px-7 py-12 md:px-14 lg:px-20">
              <div className="max-w-[410px]">
                <span className="mb-5 inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.2em] text-foreground">
                  <span className="size-2 rounded-full bg-signal" />
                  THE NEW MOVEMENT COLLECTION
                </span>
                <h1
                  id="campaign-title"
                  className="max-w-[380px] font-display text-6xl font-extrabold leading-[0.94] md:text-7xl lg:text-8xl"
                >
                  Move in your element.
                </h1>
                <p className="mt-5 max-w-[310px] text-base leading-relaxed text-foreground/80 md:text-lg">
                  Performance pieces for whatever moving means to you.
                </p>
                <Button
                  type="button"
                  onClick={() => scrollToCollection("All")}
                  className="mt-7 h-12 gap-3 rounded-none px-6 font-bold"
                >
                  Shop the collection <ArrowDownRight aria-hidden="true" />
                </Button>
              </div>
            </div>
            <span className="absolute bottom-5 right-5 z-10 hidden items-center gap-2 text-[10px] font-medium tracking-[0.16em] text-foreground/70 md:flex">
              TRAIN YOUR WAY <ArrowDownRight aria-hidden="true" className="size-3.5" />
            </span>
          </div>
        </section>

        <section id="the-line" aria-labelledby="collection-title" className="scroll-mt-5">
          <div className="mx-auto max-w-[1480px] px-5 pb-20 pt-16 md:px-10 md:pb-28 md:pt-24">
            <div className="mb-8 flex flex-col justify-between gap-6 sm:flex-row sm:items-end md:mb-10">
              <div>
                <p className="mb-3 text-[11px] font-bold tracking-[0.2em] text-muted-foreground">
                  GEAR UP. GET OUT THERE.
                </p>
                <h2
                  id="collection-title"
                  className="font-display text-4xl font-bold leading-tight md:text-5xl"
                >
                  The everyday line
                </h2>
              </div>
              <div aria-label="Shop by category" className="flex flex-wrap items-center gap-2">
                {(["All", "Women", "Men"] as const).map((item) => (
                  <Button
                    key={item}
                    type="button"
                    variant={category === item ? "default" : "outline"}
                    onClick={() => setCategory(item)}
                    aria-pressed={category === item}
                    className="min-w-[70px] rounded-full px-5"
                  >
                    {item}
                  </Button>
                ))}
              </div>
            </div>

            <div aria-live="polite" className="mb-4 flex min-h-5 justify-between text-xs text-muted-foreground">
              <span>{visibleProducts.length} pieces</span>
              {searchText && <span>Results for “{searchText}”</span>}
            </div>

            {visibleProducts.length > 0 ? (
              <div className="grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 lg:grid-cols-4 lg:gap-x-7 lg:gap-y-12">
                {visibleProducts.map((product) => (
                  <article key={product.id} className="group min-w-0">
                    <div className="relative aspect-[4/5] overflow-hidden bg-muted">
                      <img
                        src={product.image}
                        alt={product.imageAlt}
                        loading="lazy"
                        className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.025]"
                      />
                      {product.label && (
                        <span className="absolute left-2.5 top-2.5 bg-background/95 px-2.5 py-1.5 text-[9px] font-bold tracking-[0.14em] sm:left-4 sm:top-4">
                          {product.label}
                        </span>
                      )}
                    </div>

                    <div className="flex items-start justify-between gap-2 pt-4">
                      <div className="min-w-0">
                        <p className="mb-1.5 text-[10px] font-medium tracking-[0.13em] text-muted-foreground">
                          {product.category.toUpperCase()} · PERFORMANCE
                        </p>
                        <h3 className="font-semibold leading-snug">{product.name}</h3>
                        <p className="mt-1 text-sm text-muted-foreground">{money.format(product.price)}</p>
                      </div>
                      <span
                        aria-label={`Color: ${product.tone.replace("swatch-", "")}`}
                        className={`mt-1.5 size-4 shrink-0 rounded-full border border-border ${product.tone}`}
                      />
                    </div>

                    <p className="mt-2 hidden text-sm leading-relaxed text-muted-foreground sm:block">
                      {product.description}
                    </p>

                    <div className="mt-3 flex min-w-0 items-center gap-2">
                      <label className="sr-only" htmlFor={`size-${product.id}`}>
                        Size for {product.name}
                      </label>
                      <select
                        id={`size-${product.id}`}
                        value={sizesByProduct[product.id] ?? "M"}
                        onChange={(event) =>
                          setSizesByProduct((current) => ({
                            ...current,
                            [product.id]: event.target.value,
                          }))
                        }
                        className="h-10 min-w-0 flex-1 border border-border bg-background px-2 text-sm outline-none focus-visible:ring-1 focus-visible:ring-ring"
                      >
                        {sizes.map((size) => (
                          <option key={size} value={size}>
                            {size}
                          </option>
                        ))}
                      </select>
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => addToBag(product)}
                        className="h-10 shrink-0 rounded-none px-3 text-xs font-semibold sm:px-4 sm:text-sm"
                      >
                        Add to bag <Plus aria-hidden="true" className="size-4" />
                      </Button>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="border-y border-border py-16 text-center">
                <p className="font-display text-2xl font-semibold">No pieces found.</p>
                <p className="mt-2 text-sm text-muted-foreground">Try another search or category.</p>
                <Button
                  type="button"
                  variant="outline"
                  className="mt-5 rounded-full"
                  onClick={() => {
                    setSearchText("");
                    setCategory("All");
                  }}
                >
                  Show all pieces
                </Button>
              </div>
            )}
          </div>
        </section>

        <section aria-label="Kinetic design philosophy" className="bg-primary text-primary-foreground">
          <div className="mx-auto flex max-w-[1480px] flex-col gap-10 px-5 py-14 md:flex-row md:items-end md:justify-between md:px-10 md:py-20">
            <div className="max-w-[620px]">
              <p className="mb-4 text-[11px] font-bold tracking-[0.2em] text-primary-foreground/65">
                THE KINETIC APPROACH
              </p>
              <h2 className="font-display text-4xl font-bold leading-[1.05] md:text-6xl">
                More than a workout uniform.
              </h2>
            </div>
            <p className="max-w-[380px] text-base leading-relaxed text-primary-foreground/75 md:text-lg">
              Thoughtful fits. Uncomplicated layers. Pieces that feel like you, from the first warm-up
              to whatever comes next.
            </p>
          </div>
        </section>
      </main>

      <footer className="mx-auto flex max-w-[1480px] flex-col gap-5 px-5 py-8 md:flex-row md:items-center md:justify-between md:px-10">
        <p className="font-display text-xl font-black tracking-[0.15em]">KINETIC.</p>
        <p className="text-xs text-muted-foreground">Movement looks different on everyone.</p>
        <p className="text-xs text-muted-foreground">© 2026 Kinetic. Store preview.</p>
      </footer>

      <Sheet open={bagOpen} onOpenChange={setBagOpen}>
        <SheetContent className="flex w-full flex-col gap-0 border-l border-border bg-background px-5 sm:max-w-[440px] sm:px-7">
          <SheetHeader className="border-b border-border pb-5 text-left">
            <SheetTitle className="flex items-center gap-2 font-display text-2xl">
              Your bag <span className="text-sm font-medium text-muted-foreground">({itemCount})</span>
            </SheetTitle>
            <SheetDescription>Your selected pieces, ready when you are.</SheetDescription>
          </SheetHeader>

          {bag.length > 0 ? (
            <>
              <div className="flex-1 overflow-y-auto py-5">
                <ul className="space-y-5">
                  {bag.map((item) => (
                    <li
                      key={`${item.product.id}-${item.size}`}
                      className="flex gap-4 border-b border-border pb-5"
                    >
                      <img
                        src={item.product.image}
                        alt=""
                        className="aspect-[4/5] w-[76px] shrink-0 bg-muted object-cover"
                      />
                      <div className="flex min-w-0 flex-1 flex-col justify-between gap-3">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <p className="font-semibold leading-snug">{item.product.name}</p>
                            <p className="mt-1 text-sm text-muted-foreground">Size {item.size}</p>
                          </div>
                          <p className="shrink-0 text-sm font-semibold">
                            {money.format(item.product.price * item.quantity)}
                          </p>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center border border-border">
                            <Button
                              type="button"
                              variant="ghost"
                              size="icon"
                              aria-label={`Decrease ${item.product.name} quantity`}
                              className="size-8 rounded-none"
                              onClick={() => changeQuantity(item.product.id, item.size, -1)}
                            >
                              <Minus aria-hidden="true" className="size-3.5" />
                            </Button>
                            <span className="min-w-8 text-center text-sm">{item.quantity}</span>
                            <Button
                              type="button"
                              variant="ghost"
                              size="icon"
                              aria-label={`Increase ${item.product.name} quantity`}
                              className="size-8 rounded-none"
                              onClick={() => changeQuantity(item.product.id, item.size, 1)}
                            >
                              <Plus aria-hidden="true" className="size-3.5" />
                            </Button>
                          </div>
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            aria-label={`Remove ${item.product.name} size ${item.size}`}
                            className="size-8 text-muted-foreground hover:text-foreground"
                            onClick={() => changeQuantity(item.product.id, item.size, -item.quantity)}
                          >
                            <Trash2 aria-hidden="true" className="size-4" />
                          </Button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <SheetFooter className="mt-auto border-t border-border px-0 pt-5 sm:flex-col sm:space-x-0">
                <div className="flex w-full items-center justify-between pb-2">
                  <span className="text-sm font-medium">Subtotal</span>
                  <span className="text-sm font-bold">{money.format(subtotal)}</span>
                </div>
                <p className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Check aria-hidden="true" className="size-3.5 text-foreground" /> This is a storefront preview.
                </p>
                <Button type="button" disabled className="mt-4 h-12 w-full rounded-none">
                  Checkout unavailable
                </Button>
              </SheetFooter>
            </>
          ) : (
            <div className="flex flex-1 flex-col items-center justify-center text-center">
              <div className="mb-5 flex size-14 items-center justify-center rounded-full bg-secondary">
                <ShoppingBag aria-hidden="true" className="size-6" />
              </div>
              <p className="font-display text-xl font-semibold">Your bag is taking a breather.</p>
              <p className="mt-2 max-w-[250px] text-sm leading-relaxed text-muted-foreground">
                Find something you love in the collection.
              </p>
              <Button
                type="button"
                onClick={() => {
                  setBagOpen(false);
                  scrollToCollection("All");
                }}
                className="mt-6 rounded-none px-6"
              >
                Explore the collection <ArrowRight aria-hidden="true" />
              </Button>
            </div>
          )}
        </SheetContent>
      </Sheet>
    </div>
  );
}
