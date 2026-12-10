'use client'

import Link from 'next/link'
import { useLang } from '@/hooks/useLang'
import { t } from '@/lib/i18n'
import { CONTACT, LEGAL_ENTITY } from '@/lib/site'
import Section from '@/components/ui/Section'
import SectionHeading from '@/components/ui/SectionHeading'

// Aquí había un formulario de siete campos que acababa redactando un mensaje de
// WhatsApp. Pedía el perfil, el CIF, el nombre, el teléfono, el tipo de obra,
// los metros y el consentimiento, y después de todo eso el visitante todavía
// tenía que pulsar enviar en su móvil. Se ha quitado entero: lo que queda es el
// botón, que lleva al mismo sitio en un toque. Quien quiera contar su obra la
// cuenta hablando, que es lo que iba a hacer de todas formas, y así la
// conversación empieza de verdad en vez de llegar como una ficha rellenada.
//
// Efecto secundario que importa: sin formulario la web no recoge ni un dato, no
// hay tratamiento que informar y no hay casilla que marcar. El aviso del
// artículo 13 del RGPD se queda en una línea, porque ya no hay nada que avisar.

export default function Contact() {
  const { t: tr, lang } = useLang()
  const es = lang === 'es'

  return (
    <Section id="contact" tone="dark">
      <SectionHeading
        tag={tr(t.contact.tag)}
        title={tr(t.contact.title1)}
        accent={tr(t.contact.title2)}
        className="mb-12"
      />

      <div className="grid gap-12 lg:gap-16 lg:grid-cols-[1.2fr_1fr]">
        {/* La única puerta: WhatsApp */}
        <div className="card p-7 sm:p-9 flex flex-col">
          <h3 className="font-display text-xl font-semibold text-sand-100 mb-4">
            {es ? 'Cuéntanoslo por WhatsApp' : 'Tell us on WhatsApp'}
          </h3>

          <p className="text-[15px] leading-relaxed text-sand-200 m-0 mb-7">
            {es
              ? 'Dinos qué quieres aislar y cuántos metros tiene. Te decimos qué producto le va, lo que hace falta, y te ponemos con el aplicador certificado de tu zona.'
              : 'Tell us what you want to insulate and how many square metres. We will tell you which product fits, what it takes, and put you in touch with the certified applicator in your area.'}
          </p>

          <a
            href={CONTACT.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-3 rounded-[3px] p-5 text-lg font-bold text-white no-underline transition-transform hover:-translate-y-0.5"
            style={{ background: 'linear-gradient(135deg,#25D366,#128C7E)' }}
          >
            {tr(t.contact.whatsapp)}
          </a>

          <p className="mt-4 text-sm text-sand-300 m-0">
            {es
              ? <>¿Prefieres llamar? <a href={`tel:${CONTACT.phoneIntl}`} className="text-gold-400 no-underline">{CONTACT.phone}</a>, de lunes a viernes.</>
              : <>Rather call? <a href={`tel:${CONTACT.phoneIntl}`} className="text-gold-400 no-underline">{CONTACT.phone}</a>, Monday to Friday.</>}
          </p>

          <p className="mt-auto pt-7 text-[12px] leading-relaxed text-sand-300 m-0">
            {es
              ? <>Esta web no recoge ningún dato: la conversación ocurre en tu WhatsApp y la atiende {LEGAL_ENTITY.name}. Cómo tratamos lo que nos cuentes, en la <Link href="/legal/privacidad" className="text-gold-400">política de privacidad</Link>.</>
              : <>This site collects no data: the conversation happens in your own WhatsApp and is handled by {LEGAL_ENTITY.name}. How we treat what you tell us, in our <Link href="/legal/privacidad" className="text-gold-400">privacy policy</Link>.</>}
          </p>
        </div>

        {/* Info */}
        <div className="flex flex-col gap-6">
          {[
            { title: { es: 'Teléfono', en: 'Phone' }, text: CONTACT.phone, href: `tel:${CONTACT.phoneIntl}` },
            { title: { es: 'Email', en: 'Email' }, text: CONTACT.email, href: `mailto:${CONTACT.email}` },
            { title: { es: 'Oficina central', en: 'Head office' }, text: tr(CONTACT.address) },
            { title: { es: 'Horario', en: 'Hours' }, text: tr(CONTACT.hours) },
          ].map((item, i) => (
            <div key={i} className="flex flex-col">
              <span className="field-label">{tr(item.title)}</span>
              {item.href ? (
                <a href={item.href} className="text-[15px] text-sand-100 no-underline hover:text-gold-400 transition-colors">{item.text}</a>
              ) : (
                <span className="text-[15px] text-sand-200 whitespace-pre-line">{item.text}</span>
              )}
            </div>
          ))}
        </div>
      </div>
    </Section>
  )
}
