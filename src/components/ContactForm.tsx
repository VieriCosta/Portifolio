import React, { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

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

  return (
    <div className="container mx-auto px-6 py-20">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 animate-fade-in">
          {t('contactTitle')}
        </h1>
        <p className="text-xl text-white/70 max-w-2xl mx-auto animate-fade-in">
          {t('contactSubtitle')}
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
        <div className="space-y-8">
          <Card className="bg-white/[0.06] backdrop-blur-md border-white/15 text-white">
            <CardHeader>
              <CardTitle className="text-white">{t('contactInfo')}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {contactInfo.map((info, index) => (
                <div key={index} className="flex items-center gap-4">
                  <div className="p-3 bg-white/[0.08] border border-white/15 rounded-full">
                    <info.icon size={20} className="text-white" />
                  </div>
                  <div>
                    <p className="text-white/60 text-sm">{info.label}</p>
                    <p className="text-white font-medium">{info.value}</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <div className="text-white/70">
            <h3 className="text-xl font-semibold text-white mb-4">{t('availability')}</h3>
            <p className="mb-2">{t('availabilityText')}</p>
            <p>{t('responseTime')}</p>
          </div>
        </div>

        <Card className="bg-white/[0.06] backdrop-blur-md border-white/15">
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
                    className="bg-white/[0.06] border-white/20 text-white placeholder:text-white/45 focus-visible:ring-white/40"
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
                    className="bg-white/[0.06] border-white/20 text-white placeholder:text-white/45 focus-visible:ring-white/40"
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
                  className="bg-white/[0.06] border-white/20 text-white placeholder:text-white/45 focus-visible:ring-white/40"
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
                  className="w-full min-h-32 px-3 py-2 bg-white/[0.06] border border-white/20 rounded-md text-white placeholder:text-white/45 focus:outline-none focus:ring-2 focus:ring-white/40"
                  placeholder={t('messagePlaceholder')}
                  required
                />
              </div>

              <Button
                type="submit"
                disabled={status === 'loading'}
                className="w-full bg-white text-black hover:bg-neutral-200 transition-all duration-300"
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
