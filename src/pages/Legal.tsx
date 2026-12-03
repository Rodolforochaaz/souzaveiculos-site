import type { ReactNode } from 'react';
import { Link } from 'react-router';
import { PageHead } from '../components/PageHead';
import { SITE } from '../data/site';

function Doc({ title, children }: { title: string; children: ReactNode }) {
  return (
    <>
      <PageHead title={title} />
      <section className="container-site prose-legal pb-28">
        <p>Atualizada em dezembro de 2026.</p>
        {children}
      </section>
    </>
  );
}

export function Privacidade() {
  return (
    <Doc title="Privacidade">
      <h2>Quais dados o site recebe</h2>
      <p>
        O site da {SITE.name} não tem cadastro nem formulário que grave dados em servidor. A simulação de financiamento e a avaliação do seu carro montam uma mensagem que só é enviada se você tocar no botão do WhatsApp, pelo seu próprio aplicativo. O site não pede CPF nem dados bancários.
      </p>
      <h2>Atendente do site</h2>
      <p>
        As perguntas digitadas no atendente são enviadas a um serviço de inteligência artificial apenas para gerar a resposta. Não peça nem informe dados pessoais, documentos ou dados bancários no atendente.
      </p>
      <h2>Contato pelo WhatsApp e Instagram</h2>
      <p>Conversas no WhatsApp e no Instagram seguem as políticas dessas plataformas. A {SITE.name} usa as informações recebidas só para responder e negociar com você.</p>
      <h2>Seus direitos</h2>
      <p>
        Pela LGPD você pode pedir acesso, correção ou exclusão dos seus dados. Faça o pedido pelo WhatsApp {SITE.phoneDisplay} ou pelo e-mail {SITE.email}. Veja também a <Link to="/cookies">política de cookies</Link>.
      </p>
    </Doc>
  );
}

export function Termos() {
  return (
    <Doc title="Termos de uso">
      <h2>Preços e disponibilidade</h2>
      <p>
        Os valores mostrados são os preços à vista do catálogo da {SITE.name}. Preço, disponibilidade e condições só valem depois de confirmados pela equipe.
      </p>
      <h2>Financiamento</h2>
      <p>A simulação do site organiza o valor do carro, a entrada e o prazo desejado. Taxas e parcelas dependem de análise de crédito e são informadas pela equipe.</p>
      <h2>Avaliação do seu carro</h2>
      <p>O valor de compra ou de troca do seu carro só é definido pela equipe depois de ver o veículo.</p>
      <h2>Fotos e textos</h2>
      <p>Fotos e textos pertencem à {SITE.name}. Não use sem autorização.</p>
    </Doc>
  );
}

export function Cookies() {
  return (
    <Doc title="Cookies">
      <h2>O que o site guarda</h2>
      <ul>
        <li>Sua escolha no aviso de cookies, guardada no próprio navegador.</li>
        <li>Cookies técnicos da hospedagem, necessários para o site carregar com segurança.</li>
      </ul>
      <h2>O que o site não usa</h2>
      <p>Não usamos cookies de publicidade nem de rastreamento entre sites.</p>
      <h2>Mapa</h2>
      <p>A página de contato mostra um mapa do Google, que pode gravar cookies próprios quando carregado.</p>
      <h2>Como apagar</h2>
      <p>Você pode apagar os dados do site nas configurações do seu navegador a qualquer momento.</p>
    </Doc>
  );
}
