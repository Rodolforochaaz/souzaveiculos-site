import { SITE, fullAddress } from '../data/site';
import { PageHead } from '../components/PageHead';
import { waGeneral } from '../lib/whatsapp';

export default function Contato() {
  const items = [
    { t: 'WhatsApp e telefone', v: SITE.phoneDisplay, href: waGeneral(), a: 'Chamar no WhatsApp', ext: true },
    { t: 'E-mail', v: SITE.email, href: `mailto:${SITE.email}`, a: 'Enviar e-mail', ext: false },
    { t: 'Instagram', v: SITE.instagramHandle, href: SITE.instagram, a: 'Abrir perfil', ext: true },
  ];
  return (
    <>
      <PageHead kicker="Atendimento" title="Contato" lead={fullAddress} />
      <section className="container-site grid grid-cols-1 gap-px border border-line bg-line md:grid-cols-3">
        {items.map((i) => (
          <a key={i.t} href={i.href} {...(i.ext ? { target: '_blank', rel: 'noopener' } : {})} className="group bg-coal p-8 transition-colors hover:bg-graphite">
            <p className="text-xs uppercase tracking-[0.18em] text-ash">{i.t}</p>
            <p className="mt-3 break-words text-xl tabular">{i.v}</p>
            <p className="mt-8 text-xs uppercase tracking-[0.14em] text-mist group-hover:text-white">{i.a}</p>
          </a>
        ))}
      </section>
      <section className="container-site py-16 lg:py-20">
        <div className="relative overflow-hidden border border-line">
          <iframe title={`Mapa: ${fullAddress}`} src={SITE.mapsEmbed} className="h-[24rem] w-full grayscale invert-[0.9] hue-rotate-180" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
        </div>
        <a href={SITE.maps} target="_blank" rel="noopener" className="btn btn-line mt-6">
          Abrir rota no Google Maps
        </a>
      </section>
    </>
  );
}
