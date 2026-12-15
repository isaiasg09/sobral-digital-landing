import { useIdioma } from '../../i18n/IdiomaContext';
import { cabecalhoSecao, rotulo, secao } from '../ui/estilos';

export function Processo() {
  const { t } = useIdioma();
  const etapas = t.processo.etapas;

  return (
    <section id="processo" aria-labelledby="processo-titulo" className={`${secao} !pt-0`}>
      <header className={cabecalhoSecao}>
        <span className={rotulo}>{t.processo.rotulo}</span>
        <h2 id="processo-titulo" className="font-display text-sd-h2">
          {t.processo.h2Antes}
          <span className="text-sd-esmeralda">{t.processo.h2Destaque}</span>
          {t.processo.h2Depois}
        </h2>
      </header>
      <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
        {etapas.map((e, i) => (
          <li key={e.id} className="grid content-start gap-3 rounded-sd-md bg-sd-pedra p-6">
            <span aria-hidden="true" className="font-display text-[33px] font-extrabold leading-none tracking-[-.045em] text-sd-esmeralda">
              {String(i + 1).padStart(2, '0')}
            </span>
            <h3 className="font-display text-sd-h4">{e.titulo}</h3>
            <p className="font-body text-base text-sd-cinza">{e.texto}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
