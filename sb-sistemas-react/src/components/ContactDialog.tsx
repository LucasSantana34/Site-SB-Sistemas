import { useImperativeHandle, useRef, useState, type FormEvent, type ReactNode, type Ref } from 'react';
import { Icon } from './Icon';
import styles from './ContactDialog.module.css';
import { prefersReducedMotion } from '../lib/motion';

export type ContactDialogHandle = { open: () => void };

/** Simula o envio; troque pela chamada real à sua API. */
const SEND_DELAY = prefersReducedMotion ? 0 : 1100;

type FieldName = 'name' | 'company' | 'email' | 'message';
type Errors = Partial<Record<FieldName, string>>;

/** Mensagens que dizem o problema e como resolver. */
function validate(form: HTMLFormElement): Errors {
  const errors: Errors = {};
  const get = (n: FieldName) => form.elements.namedItem(n) as HTMLInputElement | HTMLTextAreaElement;
  if (!get('name').value.trim()) errors.name = 'Informe seu nome.';
  const email = get('email') as HTMLInputElement;
  if (!email.value.trim()) errors.email = 'Informe seu e-mail para podermos responder.';
  else if (email.validity.typeMismatch) errors.email = 'Confira o e-mail: ele precisa ter o formato nome@empresa.com.br.';
  if (!get('message').value.trim()) errors.message = 'Conte em poucas palavras o que você quer resolver.';
  return errors;
}

type FieldProps = {
  id: string;
  name: FieldName;
  label: string;
  required?: boolean;
  error?: string;
  onEdit: (n: FieldName) => void;
  children: (props: {
    id: string;
    name: FieldName;
    required?: boolean;
    'aria-invalid'?: true;
    'aria-describedby'?: string;
    onInput: () => void;
  }) => ReactNode;
};

/** Rótulo + campo + mensagem de erro ligada por aria-describedby. */
function Field({ id, name, label, required, error, onEdit, children }: FieldProps) {
  return (
    <div className={styles.field}>
      <label htmlFor={id}>
        {label}
        {required && <span className={styles.req}> (obrigatório)</span>}
      </label>
      {children({
        id,
        name,
        required,
        'aria-invalid': error ? true : undefined,
        'aria-describedby': error ? `${id}-erro` : undefined,
        onInput: () => onEdit(name),
      })}
      {error && <p className={styles.erro} id={`${id}-erro`}>{error}</p>}
    </div>
  );
}

export default function ContactDialog({ ref }: { ref: Ref<ContactDialogHandle> }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const clearError = (n: FieldName) => setErrors((e) => (e[n] ? { ...e, [n]: undefined } : e));

  useImperativeHandle(ref, () => ({
    open() {
      setSent(false);
      setErrors({});
      dialog.current?.showModal();
    },
  }), []);

  const close = () => dialog.current?.close();

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const found = validate(form);
    setErrors(found);
    const first = (Object.keys(found) as FieldName[])[0];
    if (first) {
      (form.elements.namedItem(first) as HTMLElement).focus();
      return;
    }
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
      className={styles.dialogo}
      aria-labelledby="dt"
      onClick={(e) => e.target === e.currentTarget && close()}
    >
      <button className={styles.fechar} aria-label="Fechar" onClick={close}><span aria-hidden="true">×</span></button>
      <form className={styles.form} onSubmit={onSubmit} noValidate>
        <div className={styles.cabeca}>
          <h2 id="dt">Como podemos ajudar você?</h2>
          <p>Preencha os campos e retornaremos o contato.</p>
        </div>
        <div className={styles.dois}>
          <Field id="n" name="name" label="Nome" required error={errors.name} onEdit={clearError}>
            {(p) => <input {...p} autoComplete="name" placeholder="Seu nome" />}
          </Field>
          <Field id="c" name="company" label="Empresa" onEdit={clearError}>
            {(p) => <input {...p} autoComplete="organization" placeholder="Nome da empresa" />}
          </Field>
        </div>
        <Field id="e" name="email" label="E-mail" required error={errors.email} onEdit={clearError}>
          {(p) => <input {...p} type="email" autoComplete="email" placeholder="voce@empresa.com.br" />}
        </Field>
        <Field id="m" name="message" label="O que você quer resolver?" required error={errors.message} onEdit={clearError}>
          {(p) => <textarea {...p} placeholder="Descreva brevemente o seu desafio" />}
        </Field>
        <button className={`button ${styles.enviar}`} type="submit" id="send" aria-busy={sending || undefined} disabled={sending}>
          <span>{sending ? 'Enviando…' : 'Enviar mensagem'}</span>
          {sending && <span className={styles.spin} aria-hidden="true" />}
        </button>
        <p className={styles.ok} role="status" data-visivel={sent || undefined}>
          {sent && <><Icon name="check" />Mensagem recebida. Entraremos em contato em breve.</>}
        </p>
      </form>
    </dialog>
  );
}
