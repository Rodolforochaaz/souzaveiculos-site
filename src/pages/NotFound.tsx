import { Link } from 'react-router';
import { Silhouette } from '../components/Silhouette';

export default function NotFound() {
  return (
    <section className="stage flex min-h-[86svh] items-center py-32">
      <div className="container-site grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
        <div>
          <p className="display silver-text text-[clamp(4.5rem,14vw,9rem)]">404</p>
          <h1 className="mt-4 text-2xl font-light">Essa página não existe ou o carro já foi vendido.</h1>
          <p className="mt-3 max-w-md text-mist">Veja o que está disponível no estoque agora.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/estoque" className="btn btn-silver">Ver estoque</Link>
            <Link to="/" className="btn btn-line">Ir para o início</Link>
          </div>
        </div>
        <Silhouette body="Sedã" className="w-full opacity-70" />
      </div>
    </section>
  );
}
