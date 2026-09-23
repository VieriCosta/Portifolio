import React, { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Mail, Phone, MapPin, Send, RadioTower, MessageCircle } from 'lucide-react';

const ContactForm = () => {
  const { t, language } = useLanguage();
  const contactEndpoint = import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined;
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const feedback = {
    pt: {
      loading: 'Enviando mensagem...',
      success: 'Mensagem enviada com sucesso! Vou responder assim que possivel.',
      error: 'Nao foi possivel enviar automaticamente. Seu app de email foi aberto como alternativa.',
    },
    en: {
      loading: 'Sending message...',
      success: 'Message sent successfully! I will reply as soon as possible.',
      error: 'Automatic sending failed. Your email app was opened as an alternative.',
    },
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const openEmailFallback = () => {
    const body = [
      `Nome: ${formData.name}`,
      `E-mail: ${formData.email}`,
      '',
      formData.message,
    ].join('\n');

    window.location.href = `mailto:viericostayt@gmail.com?subject=${encodeURIComponent(
      formData.subject
    )}&body=${encodeURIComponent(body)}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');

    if (!contactEndpoint) {
      openEmailFallback();
      setStatus('error');
      return;
    }

    try {
      const response = await fetch(contactEndpoint, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          subject: formData.subject,
          message: formData.message,
          _replyto: formData.email,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to send message');
      }

      setFormData({ name: '', email: '', subject: '', message: '' });
      setStatus('success');
    } catch (error) {
      openEmailFallback();
      setStatus('error');
    }
  };

  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: 'viericostayt@gmail.com',
    },
    {
      icon: Phone,
      label: 'Telefone',
      value: '+55 (83) 99650-8769',
    },
    {
      icon: MapPin,
      label: 'Localizacao',
      value: 'Pocinhos, PB - Brasil',
    },
  ];
  const whatsappMessage =
    language === 'pt'
      ? 'Ola Vieri, vim pelo seu portfolio e gostaria de conversar sobre um projeto.'
      : 'Hello Vieri, I came from your portfolio and would like to talk about a project.';
  const whatsappUrl = `https://wa.me/5583996508769?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <div className="container relative z-10 mx-auto px-6 py-24 pb-32 md:pb-24">
      <div data-reveal className="text-center mb-16">
        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-amber-200/25 bg-amber-200/10 px-4 py-2 text-sm font-medium text-amber-100 backdrop-blur-xl">
          <RadioTower size={16} className="text-cyan-200" />
          Open signal
        </div>
        <h1 className="holo-text text-4xl md:text-6xl font-black mb-6 animate-fade-in">
          {t('contactTitle')}
        </h1>
        <p className="text-xl text-cyan-50/70 max-w-2xl mx-auto animate-fade-in">
          {t('contactSubtitle')}
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
        <div data-reveal className="space-y-8">
          <Card className="cyber-card rounded-3xl">
            <CardHeader>
              <CardTitle className="text-white">{t('contactInfo')}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {contactInfo.map((info, index) => (
                <div key={index} className="flex items-center gap-4">
                  <div className="p-3 bg-cyan-200/10 border border-cyan-100/25 rounded-full shadow-[0_0_18px_rgba(103,232,249,0.16)]">
                    <info.icon size={20} className="text-cyan-100" />
                  </div>
                  <div>
                    <p className="text-cyan-50/55 text-sm">{info.label}</p>
                    <p className="text-white font-medium">{info.value}</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <div className="rounded-3xl border border-fuchsia-200/20 bg-fuchsia-300/10 p-6 text-cyan-50/70 backdrop-blur-xl shadow-[0_0_28px_rgba(217,70,239,0.12)]">
            <h3 className="text-xl font-semibold text-white mb-4">{t('availability')}</h3>
            <p className="mb-2">{t('availabilityText')}</p>
            <p>{t('responseTime')}</p>
          </div>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-center gap-3 rounded-full border border-emerald-200/40 bg-emerald-300 px-6 py-4 font-bold text-emerald-950 shadow-[0_0_28px_rgba(110,231,183,0.3)] transition-all duration-300 hover:-translate-y-1 hover:bg-cyan-300 hover:shadow-[0_0_36px_rgba(103,232,249,0.35)]"
          >
            <MessageCircle size={22} className="transition-transform duration-300 group-hover:rotate-12" />
            {language === 'pt' ? 'Chamar no WhatsApp' : 'Message on WhatsApp'}
          </a>
        </div>

        <Card data-reveal className="cyber-card rounded-3xl" style={{ '--reveal-delay': '120ms' } as React.CSSProperties}>
          <CardHeader>
            <CardTitle className="text-white">{t('sendMessage')}</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="name" className="text-white/80">{t('name')}</Label>
                  <Input
                    id="name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                    className="glass-input"
                    placeholder={t('namePlaceholder')}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="email" className="text-white/80">{t('email')}</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="glass-input"
                    placeholder={t('emailPlaceholder')}
                    required
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="subject" className="text-white/80">{t('subject')}</Label>
                <Input
                  id="subject"
                  name="subject"
                  type="text"
                  value={formData.subject}
                  onChange={handleChange}
                  className="glass-input"
                  placeholder={t('subjectPlaceholder')}
                  required
                />
              </div>

              <div>
                <Label htmlFor="message" className="text-white/80">{t('message')}</Label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  className="glass-input w-full min-h-32 px-3 py-2 rounded-md focus:outline-none focus:ring-2"
                  placeholder={t('messagePlaceholder')}
                  required
                />
              </div>

              <Button
                type="submit"
                disabled={status === 'loading'}
                className="neon-button w-full py-6"
              >
                <Send size={16} />
                {status === 'loading' ? feedback[language].loading : t('sendButton')}
              </Button>
              {status === 'success' && (
                <p className="text-center text-sm text-green-200">{feedback[language].success}</p>
              )}
              {status === 'error' && (
                <p className="text-center text-sm text-white/70">{feedback[language].error}</p>
              )}
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default ContactForm;
