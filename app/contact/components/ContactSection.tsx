"use client";

import type React from "react";
import { useState } from "react";
import { Phone, MessageCircle, Mail, MapPin, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export function ContactSection() {
  const contactInfo = [
    { icon: Phone, title: "Teléfono", content: "2994022167", action: "tel:2994022167" },
    { icon: MessageCircle, title: "WhatsApp", content: "2994022167", action: "https://wa.me/5492994022167" },
    { icon: Mail, title: "Email", content: "nadirmoscas@gmail.com", action: "mailto:nadirmoscas@gmail.com" },
    { icon: MapPin, title: "Ubicación", content: "Neuquén, Capital", action: null },
  ];

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
    _honey: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((f) => ({ ...f, [name]: value }));
    setErrors((err) => ({ ...err, [name]: "" }));
  };

  const validate = () => {
    const err: Record<string, string> = {};
    if (!formData.name.trim()) err.name = "Ingresa tu nombre.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
      err.email = "Ingresa un email válido.";
    if (!/^[\d\s+\-()]{6,}$/.test(formData.phone))
      err.phone = "Ingresa un teléfono válido.";
    if (formData.message.trim().length < 10)
      err.message = "El mensaje debe tener al menos 10 caracteres.";
    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (formData._honey) return;
    if (!validate()) return;

    try {
      setLoading(true);
      const fd = new FormData();
      fd.append("name", formData.name);
      fd.append("email", formData.email);
      fd.append("phone", formData.phone);
      fd.append("subject", formData.subject);
      fd.append("message", formData.message);

      fd.append(
        "_subject",
        `Nuevo mensaje - ${formData.name}${formData.subject ? " | " + formData.subject : ""}`
      );
      fd.append("_replyto", formData.email);
      fd.append("_captcha", "false");
      fd.append("_template", "table");
      fd.append("_honey", formData._honey);

      const res = await fetch("https://formsubmit.co/nadirmoscas@gmail.com", {
        method: "POST",
        body: fd, // NO seteamos Content-Type manualmente
      });

      if (!res.ok) throw new Error("Error al enviar");

      alert("¡Mensaje enviado! Te responderemos a la brevedad.");
      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
        _honey: "",
      });
    } catch (err) {
      console.error(err);
      alert(
        "No pudimos enviar el mensaje. Por favor, intenta nuevamente o escríbenos por WhatsApp."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-20 bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 overflow-hidden">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-[#FF4444]/10 dark:bg-[#FF4444]/20 rounded-full mb-6">
            <MessageCircle className="h-8 w-8 text-[#FF4444]" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-[#FF4444] to-red-600 bg-clip-text text-transparent">
            Contacto
          </h2>
          <p className="text-xl md:text-2xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
            ¿Tienes preguntas? Estamos aquí para ayudarte a planificar tu
            próxima aventura de pesca.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Formulario (80%) */}
          <div className="lg:w-4/5 flex flex-col gap-6 w-full">
            <Card className="border-l-4 border-l-[#FF4444] hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-6">
                  Envíanos tu consulta
                </h3>

                <form className="grid grid-cols-1 md:grid-cols-2 gap-6" onSubmit={handleSubmit} noValidate>
                  {/* Honeypot */}
                  <input
                    type="text"
                    name="_honey"
                    value={formData._honey}
                    onChange={handleChange}
                    className="hidden"
                    tabIndex={-1}
                    autoComplete="off"
                  />

                  <div className="flex flex-col">
                    <label htmlFor="name" className="sr-only">Nombre</label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      placeholder="Nombre"
                      autoComplete="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      aria-invalid={!!errors.name}
                      aria-describedby={errors.name ? "name-error" : undefined}
                      className="p-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent text-slate-800 dark:text-white"
                    />
                    {errors.name && <span id="name-error" className="mt-1 text-sm text-red-600">{errors.name}</span>}
                  </div>

                  <div className="flex flex-col">
                    <label htmlFor="email" className="sr-only">Email</label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="Email"
                      autoComplete="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      aria-invalid={!!errors.email}
                      aria-describedby={errors.email ? "email-error" : undefined}
                      className="p-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent text-slate-800 dark:text-white"
                    />
                    {errors.email && <span id="email-error" className="mt-1 text-sm text-red-600">{errors.email}</span>}
                  </div>

                  <div className="flex flex-col">
                    <label htmlFor="phone" className="sr-only">Teléfono</label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      placeholder="Teléfono"
                      autoComplete="tel"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      aria-invalid={!!errors.phone}
                      aria-describedby={errors.phone ? "phone-error" : undefined}
                      className="p-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent text-slate-800 dark:text-white"
                    />
                    {errors.phone && <span id="phone-error" className="mt-1 text-sm text-red-600">{errors.phone}</span>}
                  </div>

                  <div className="flex flex-col">
                    <label htmlFor="subject" className="sr-only">Asunto</label>
                    <input
                      id="subject"
                      name="subject"
                      type="text"
                      placeholder="Asunto"
                      value={formData.subject}
                      onChange={handleChange}
                      className="p-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent text-slate-800 dark:text-white"
                    />
                  </div>

                  <div className="flex flex-col md:col-span-2">
                    <label htmlFor="message" className="sr-only">Mensaje</label>
                    <textarea
                      id="message"
                      name="message"
                      placeholder="Mensaje"
                      required
                      value={formData.message}
                      onChange={handleChange}
                      aria-invalid={!!errors.message}
                      aria-describedby={errors.message ? "message-error" : undefined}
                      className="p-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent text-slate-800 dark:text-white h-40"
                    />
                    {errors.message && <span id="message-error" className="mt-1 text-sm text-red-600">{errors.message}</span>}
                  </div>

                  <div className="col-span-1 md:col-span-2">
                    <Button
                      type="submit"
                      disabled={loading}
                      className="bg-[#FF4444] hover:bg-red-600 text-white w-full py-3 text-lg"
                    >
                      {loading && <Loader2 className="h-5 w-5 mr-2 animate-spin" />}
                      Enviar mensaje
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>

            {/* Mapa */}
            <div className="rounded-xl hidden md:block overflow-hidden shadow-lg h-96 w-full">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3172.8898378652624!2d-68.05931592441035!3d-38.95160604968419!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x960a332e8aa2a86b%3A0x75ff7b64fbdacb1e!2sNeuqu%C3%A9n!5e0!3m2!1ses-419!2sar!4v1721650111111!5m2!1ses-419!2sar"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
              />
            </div>
          </div>

          {/* Info + Mapa (20%) */}
          <div className="lg:w-1/5 w-full flex flex-col gap-6">
            {contactInfo.map((info, index) => (
              <Card
                key={index}
                className="hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-l-4 border-l-[#FF4444] group"
              >
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="bg-[#FF4444]/10 dark:bg-[#FF4444]/20 rounded-full w-12 h-12 flex items-center justify-center group-hover:bg-[#FF4444]/20 transition-colors">
                      <info.icon className="h-6 w-6 text-[#FF4444]" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-800 dark:text-slate-100">
                        {info.title}
                      </h4>
                      {info.action ? (
                        <a
                          href={info.action}
                          className="text-[#FF4444] hover:text-red-600 transition-colors text-sm font-medium"
                          target={info.action.startsWith("http") ? "_blank" : undefined}
                          rel={info.action.startsWith("http") ? "noopener noreferrer" : undefined}
                        >
                          {info.content}
                        </a>
                      ) : (
                        <p className="text-slate-600 dark:text-slate-300 text-sm font-medium">
                          {info.content}
                        </p>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}

            <div className="rounded-xl md:hidden overflow-hidden shadow-lg h-60 w-full">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3172.8898378652624!2d-68.05931592441035!3d-38.95160604968419!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x960a332e8aa2a86b%3A0x75ff7b64fbdacb1e!2sNeuqu%C3%A9n!5e0!3m2!1ses-419!2sar!4v1721650111111!5m2!1ses-419!2sar"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
