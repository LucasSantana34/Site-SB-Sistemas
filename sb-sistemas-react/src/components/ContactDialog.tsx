import { useImperativeHandle, useRef, useState, type FormEvent, type Ref } from 'react';
import { Icon } from './Icon';
import { useMagnetic } from '../hooks/useMagnetic';
import { prefersReducedMotion } from '../lib/motion';

export type ContactDialogHandle = { open: () => void };

/** Simula o envio; troque pela chamada real à sua API. */
const SEND_DELAY = prefersReducedMotion ? 0 : 1100;

export default function ContactDialog({ ref }: { ref: Ref<ContactDialogHandle> }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const send = useMagnetic<HTMLButtonElement>();
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  useImperativeHandle(ref, () => ({
    open() {
      setSent(false);
      dialog.current?.showModal();
    },
  }), []);

  const close = () => dialog.current?.close();

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setSending(true);
    setTimeout(() => {
      setSending(false);
      setSent(true);
      form.reset();
    }, SEND_DELAY);
  };

  return (
    <dialog
      ref={dialog}
      id="dlg"
      aria-labelledby="dt"
      onClick={(e) => e.target === e.currentTarget && close()}
    >
      <button className="close" aria-label="Fechar" onClick={close}>×</button>
      <form onSubmit={onSubmit}>
        <div className="dlg-head">
          <p className="tag">Contato</p>
          <h2 id="dt">Como podemos ajudar você?</h2>
          <p>Preencha os campos e retornaremos o contato.</p>
        </div>
        <div className="two">
          <div><label htmlFor="n">Nome</label><input id="n" name="name" required autoComplete="name" placeholder="Seu nome" /></div>
          <div><label htmlFor="c">Empresa</label><input id="c" name="company" autoComplete="organization" placeholder="Nome da empresa" /></div>
        </div>
        <div><label htmlFor="e">E-mail</label><input id="e" name="email" type="email" required autoComplete="email" placeholder="voce@empresa.com.br" /></div>
        <div><label htmlFor="m">O que você quer resolver?</label><textarea id="m" name="message" required placeholder="Descreva brevemente o seu desafio" /></div>
        <button ref={send} className={`btn p lg${sending ? ' loading' : ''}`} type="submit" id="send">
          <span className="lbl">{sending ? 'Enviando…' : 'Enviar mensagem'}</span>
          <span className="spin" aria-hidden="true" />
        </button>
        <p className="ok" role="status" style={sent ? { display: 'flex' } : undefined}>
          {sent && <><Icon name="check" />Mensagem recebida. Entraremos em contato em breve.</>}
        </p>
      </form>
    </dialog>
  );
}
