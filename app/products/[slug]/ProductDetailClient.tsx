"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { useCart } from "@/hooks/useCart";
import {
  formatPrice,
  type Product,
  type CustomProperty,
  type CustomPropertyOption,
} from "@/lib/mockData";
import {
  AlertCircle,
  ArrowLeft,
  Check,
  RefreshCw,
  Shield,
  ShoppingCart,
  Truck,
  MessageCircle,
  Play,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useState, useRef, useEffect } from "react";

interface ProductDetailClientProps {
  product: Product;
}

// Componente de video personalizado
function ProductVideo({ src, alt }: { src: string; alt: string }) {
  return (
    <video
      src={src}
      autoPlay
      muted
      loop
      playsInline
      className="w-full h-full object-contain"
      controls={false}
    >
      <source src={src} type="video/mp4" />
      Tu navegador no soporta el elemento de video.
    </video>
  );
}

export default function ProductDetailClient({
  product,
}: ProductDetailClientProps) {
  const { addItem } = useCart();
  const [isAdded, setIsAdded] = useState(false);
  const [quantity, setQuantity] = useState(1);

  const productImages = useMemo(() => {
    const images: string[] = [];

    if (product.image) {
      images.push(product.image);
    }

    product.customProperties
      ?.filter((prop) => prop.changeImage)
      .forEach((prop) => {
        prop.options.forEach((option) => {
          if (option.image) {
            images.push(option.image);
          }
        });
      });

    product.additionalImages?.forEach((img) => {
      if (img) {
        images.push(img);
      }
    });

    const uniqueImages = Array.from(new Set(images));

    if (uniqueImages.length === 0) {
      uniqueImages.push("/placeholder.svg?height=300&width=400");
    }

    return uniqueImages;
  }, [product]);

  const [selectedOptions, setSelectedOptions] = useState<
    Record<string, { label: string; image?: string }>
  >(() => {
    const initial: Record<string, { label: string; image?: string }> = {};
    product.customProperties?.forEach((prop) => {
      const first = prop.options[0];
      initial[prop.name] = { label: first.label, image: first.image };
    });
    return initial;
  });

  const [selectedImage, setSelectedImage] = useState(0);

  const thumbRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const didMountRef = useRef(false);

  const thumbsContainerRef = useRef<HTMLDivElement | null>(null);

  const scrollThumbIntoView = (index: number, behavior: ScrollBehavior = "smooth") => {
  const container = thumbsContainerRef.current;
  const el = thumbRefs.current[index];
  if (!container || !el) return;

  const targetLeft = el.offsetLeft - (container.clientWidth - el.clientWidth) / 2;
  container.scrollTo({ left: targetLeft, behavior });
};


  useEffect(() => {
    const hasMounted = didMountRef.current;
    didMountRef.current = true;

    const el = thumbRefs.current[selectedImage];

    if (!hasMounted) {
      el?.focus({ preventScroll: true });
      return;
    }

    scrollThumbIntoView(selectedImage, "smooth");
    el?.focus({ preventScroll: true });
  }, [selectedImage]);

  const specs = product.specifications ?? null;
  const specEntries = specs ? Object.entries(specs) : [];

  const handleOptionSelect = (
    property: CustomProperty,
    option: CustomPropertyOption
  ) => {
    setSelectedOptions((prev) => ({
      ...prev,
      [property.name]: { label: option.label, image: option.image },
    }));
    if (option.image && property.changeImage) {
      const index = productImages.indexOf(option.image);
      if (index !== -1) {
        setSelectedImage(index);
      }
    }
  };

  const handleAddToCart = () => {
    const optionsId = Object.entries(selectedOptions)
      .map(([key, val]) => `${key}:${val.label}`)
      .join("-");
    const cartItem = {
      id: optionsId ? `${product.id}-${optionsId}` : product.id.toString(),
      name: product.name,
      price: product.price,
      type: "product" as const,
      image: productImages[selectedImage],
      category: product.category,
      quantity,
      customOptions: Object.fromEntries(
        Object.entries(selectedOptions).map(([key, val]) => [key, val.label])
      ),
    };

    addItem(cartItem);

    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 3000);
  };

  // Función para verificar si un archivo es un video
  const isVideo = (src: string) => {
    return src.toLowerCase().endsWith('.mp4') || src.toLowerCase().endsWith('.webm') || src.toLowerCase().endsWith('.mov');
  };

  // Función para renderizar el contenido principal (imagen o video)
  const renderMainContent = (src: string, alt: string) => {
    if (isVideo(src)) {
      return <ProductVideo src={src} alt={alt} />;
    }
    return (
      <Image
        src={src}
        alt={alt}
        fill
        className="object-contain"
      />
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
      <div className="container mx-auto px-4 py-8">
        {/* Breadcrumb y botón volver */}
        <div className="flex flex-wrap sm:flex-nowrap items-center text-xs sm:text-base gap-2 sm:gap-4 mb-8">
          <Link href="/products">
            <Button
              variant="ghost"
              className="text-[#FF4444] hover:text-[#FF4444]/80"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Volver a Productos
            </Button>
          </Link>
          <span className="text-slate-500 dark:text-slate-400">/</span>
          <Link
            href={{
              pathname: "/products",
              query: { category: product.category },
            }}
            className="text-slate-600 dark:text-slate-300 font-medium capitalize hover:text-[#FF4444]"
          >
            {product.category}
          </Link>
          <span className="text-slate-500 dark:text-slate-400">/</span>
          <span className="text-slate-800 dark:text-slate-200 font-semibold text-sm">
            {product.name}
          </span>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 mb-12">
          {/* Galería de imágenes */}
          <div className="space-y-4 min-w-0">
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-white dark:bg-slate-800 shadow-2xl">
              {renderMainContent(productImages[selectedImage], product.name)}
              {!product.inStock && (
                <div className="absolute inset-0 bg-black/70 flex items-center justify-center">
                  <Badge
                    variant="destructive"
                    className="text-lg font-semibold px-6 py-3"
                  >
                    <AlertCircle className="h-5 w-5 mr-2" />
                    Sin Stock
                  </Badge>
                </div>
              )}
            </div>

            {/* Miniaturas */}
            <div
              ref={thumbsContainerRef}
              className="flex gap-2 overflow-y-hidden overflow-x-auto p-1 scrollbar-hide min-w-0"
              
            >
              {productImages.map((img, index) => (
                <button
                  key={index}
                  ref={(el) => {
                    thumbRefs.current[index] = el;
                  }}
                  onClick={() => setSelectedImage(index)}
                  aria-pressed={selectedImage === index}
                  className={`relative h-auto w-28 sm:w-32 shrink-0 aspect-square rounded-lg overflow-hidden border-2 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#FF4444]
        ${
          selectedImage === index
            ? "border-[#FF4444] shadow-lg scale-105"
            : "border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600"
        }`}
                >
                  {isVideo(img) ? (
                    <div className="relative w-full h-full">
                      <video
                        src={img}
                        className="w-full h-full object-cover"
                        muted
                        playsInline
                      />
                      <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                        <Play className="h-6 w-6 text-white" />
                      </div>
                    </div>
                  ) : (
                    <Image
                      src={img}
                      alt={product.name}
                      fill
                      className="object-cover"
                    />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Información del producto */}
          <div className="space-y-6">
            <div>
              <Badge className="bg-[#FF4444] hover:bg-[#FF4444]/90 text-white mb-4 capitalize">
                {product.category}
              </Badge>
              <h1 className="text-4xl font-bold text-slate-800 dark:text-slate-100 mb-4">
                {product.name}
              </h1>

              {/* Rating
              {product.rating && product.reviews && (
                <div className="flex items-center gap-3 mb-6">
                  <div className="flex items-center">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className={`h-5 w-5 ${
                          star <= Math.floor(product.rating!)
                            ? 'fill-yellow-400 text-yellow-400'
                            : 'text-slate-300 dark:text-slate-600'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-lg font-semibold text-slate-700 dark:text-slate-300">
                    {product.rating}
                  </span>
                  <span className="text-slate-500 dark:text-slate-400">
                    ({product.reviews} reseñas)
                  </span>
                </div>
              )} */}

              <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
                {product.fullDescription || product.description}
              </p>
            </div>

            {/* Precio y acciones */}
            <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-lg border border-slate-200 dark:border-slate-700">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <span className="text-3xl font-bold text-[#FF4444]">
                    ${formatPrice(product.price)}
                  </span>
                  <span className="text-slate-500 dark:text-slate-400 ml-2">
                    ARS
                  </span>
                </div>
              </div>

              {product.customProperties?.map((prop) => (
                <div key={prop.name} className="mb-6">
                  {prop.type === "color" ? (
                    <>
                      <p className="font-medium text-slate-700 dark:text-slate-300 mb-2">
                        {prop.name}: {selectedOptions[prop.name]?.label}
                      </p>
                      <div className="flex gap-2">
                        {prop.options.map((option) => {
                          const selected =
                            selectedOptions[prop.name]?.label === option.label;
                          return (
                            <button
                              key={option.value}
                              onClick={() => handleOptionSelect(prop, option)}
                              className={`w-8 h-8 rounded-full border-2 ${
                                selected
                                  ? "border-[#FF4444]"
                                  : "border-slate-300 dark:border-slate-600"
                              }`}
                              style={{
                                backgroundColor: option.color ?? "transparent",
                              }}
                              aria-label={option.label}
                            />
                          );
                        })}
                      </div>
                    </>
                  ) : (
                    <>
                      <span className="font-medium text-slate-700 dark:text-slate-300 mb-2 block">
                        {prop.name}:
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {prop.options.map((option) => {
                          const selected =
                            selectedOptions[prop.name]?.label === option.label;
                          return (
                            <Button
                              key={option.value}
                              variant={selected ? "default" : "outline"}
                              onClick={() => handleOptionSelect(prop, option)}
                              className="capitalize"
                            >
                              {option.label}
                            </Button>
                          );
                        })}
                      </div>
                    </>
                  )}
                </div>
              ))}

              {/* Selector de cantidad */}
              {product.inStock && (
                <div className="flex items-center gap-4 mb-6">
                  <span className="font-medium text-slate-700 dark:text-slate-300">
                    Cantidad:
                  </span>
                  <div className="flex items-center border border-slate-300 dark:border-slate-600 rounded-lg">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="px-3"
                    >
                      -
                    </Button>
                    <span className="px-4 py-2 font-semibold">{quantity}</span>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setQuantity(quantity + 1)}
                      className="px-3"
                    >
                      +
                    </Button>
                  </div>
                </div>
              )}

              <Button
                onClick={handleAddToCart}
                disabled={!product.inStock}
                className={`w-full font-semibold py-4 text-lg transition-all duration-300 ${
                  product.inStock
                    ? isAdded
                      ? "bg-green-500 hover:bg-green-600 text-white"
                      : "bg-[#FF4444] hover:bg-[#FF4444]/90 text-white hover:scale-105"
                    : "bg-slate-300 dark:bg-slate-600 text-slate-500 dark:text-slate-400 cursor-not-allowed"
                }`}
              >
                {!product.inStock ? (
                  <>
                    <AlertCircle className="h-5 w-5 mr-2" />
                    Sin Stock
                  </>
                ) : isAdded ? (
                  <>
                    <Check className="h-5 w-5 mr-2" />
                    ¡Agregado al Carrito!
                  </>
                ) : (
                  <>
                    <ShoppingCart className="h-5 w-5 mr-2" />
                    Agregar al Carrito
                  </>
                )}
              </Button>

              {/* Botón de consulta por WhatsApp */}
              {product.benefits?.whatsappLink && (
                <Button
                  variant="outline"
                  className="w-full font-semibold py-4 text-lg mt-3 border-[#FF4444] text-[#FF4444] hover:bg-[#FF4444] hover:text-white transition-all duration-300"
                  onClick={() => {
                    window.open(product.benefits!.whatsappLink!, '_blank');
                  }}
                >
                  <MessageCircle className="h-5 w-5 mr-2" />
                  Consultar por este Producto
                </Button>
              )}

              {/* Beneficios */}
              <div className="grid grid-cols-3 gap-4 mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
                <div className="text-center">
                  <Truck className="h-6 w-6 text-[#FF4444] mx-auto mb-2" />
                  <span className="text-sm text-slate-600 dark:text-slate-400">
                    {product.benefits?.shipping ?? "Envío Gratis"}
                  </span>
                </div>
                <div className="text-center">
                  <Shield className="h-6 w-6 text-[#FF4444] mx-auto mb-2" />
                  <span className="text-sm text-slate-600 dark:text-slate-400">
                    {product.benefits?.warranty ?? "Garantía"}
                  </span>
                </div>
                <div className="text-center">
                  <RefreshCw className="h-6 w-6 text-[#FF4444] mx-auto mb-2" />
                  <span className="text-sm text-slate-600 dark:text-slate-400">
                    {product.benefits?.warrantyTime ?? "30 días"}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Características y especificaciones */}
        {(product.features || specs) && (
          <div className="grid lg:grid-cols-2 gap-8 mb-12">
            {/* Características */}
            {product.features && (
              <Card className="p-6 bg-white dark:bg-slate-800 shadow-lg border-slate-200 dark:border-slate-700">
                <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-6">
                  Características Principales
                </h3>
                <ul className="space-y-3">
                  {product.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <Check className="h-5 w-5 text-[#FF4444] mt-0.5 flex-shrink-0" />
                      <span className="text-slate-600 dark:text-slate-300">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </Card>
            )}

            {/* Especificaciones */}
            {specs && (
              <Card className="p-6 bg-white dark:bg-slate-800 shadow-lg border-slate-200 dark:border-slate-700">
                <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-6">
                  Especificaciones Técnicas
                </h3>
                <div className="space-y-4">
                  {specEntries.map(([key, value], index) => (
                    <div key={index}>
                      <div className="flex justify-between items-center py-2">
                        <span className="font-medium text-slate-700 dark:text-slate-300">
                          {key}:
                        </span>
                        <span className="text-slate-600 dark:text-slate-400 font-semibold">
                          {value}
                        </span>
                      </div>
                      {index < specEntries.length - 1 && (
                        <Separator className="bg-slate-200 dark:bg-slate-700" />
                      )}
                    </div>
                  ))}
                </div>
              </Card>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
