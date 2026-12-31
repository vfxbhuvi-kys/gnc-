import { ArrowUp, ChevronLeft } from 'lucide-react';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Link, Navigate, useLocation, useParams } from 'react-router';
import { pages } from '../../components/pages';
import { BotFace } from '../../features/assistant/BotFace';
import { Thinking } from '../../features/assistant/Thinking';
import { findTopic } from '../../features/assistant/topics';
import { useAuth } from '../../features/auth/useAuth';
import { useLanguage } from '../../i18n/useLanguage';
import styles from './AssistantPage.module.css';

const suggestions = [pages.results, pages.attendance, pages.timetable, pages.contact];

export function AssistantPage() {
  const { language, t, pick, link } = useLanguage();
  const { user } = useAuth();
  const { pathname } = useLocation();
  const params = useParams();
  const [questions, setQuestions] = useState<string[]>([]);
  const [isThinking, setIsThinking] = useState(false);
  const [openedAt] = useState(() => new Date());
  const end = useRef<HTMLDivElement>(null);

  // A short pause before each answer, so the thinking animation can play.
  useEffect(() => {
    if (!isThinking) return;

    const timer = setTimeout(() => setIsThinking(false), 1800);
    return () => clearTimeout(timer);
  }, [isThinking, questions]);

  // Keep the newest message in view.
  useEffect(() => {
    end.current?.scrollIntoView({ block: 'end' });
  }, [isThinking, questions]);

  if (params.language !== language) {
    return <Navigate to={`/en${pathname}`} replace />;
  }

  function ask(question: string) {
    setQuestions([...questions, question]);
    setIsThinking(true);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    ask(String(new FormData(form).get('question')));
    form.reset();
  }

  function answer(question: string) {
    const topic = findTopic(question);

    if (!topic) {
      return <p className={styles.helper}>{t('assistantUnknown')}</p>;
    }

    const locked = topic.needsSignIn && !user;

    return (
      <p className={styles.helper}>
        {pick(topic.answer)}{' '}
        <Link to={link(locked ? 'sign-in' : topic.page)}>
          {t(locked ? 'signIn' : 'openPage')}
        </Link>
      </p>
    );
  }

  return (
    <main className={styles.screen} lang={language}>
      <header className={styles.topBar}>
        <Link
          to={link(user ? 'dashboard' : 'home')}
          className={styles.round}
          aria-label={t('home')}
        >
          <ChevronLeft aria-hidden="true" />
        </Link>
        <div className={styles.name}>
          <span className={styles.avatar}>
            <BotFace size={32} />
          </span>
          <h1>{t('assistant')}</h1>
        </div>
        <Link
          to={`/${language === 'en' ? 'ta' : 'en'}/assistant`}
          className={styles.round}
          aria-label={t('switchLanguage')}
        >
          {language === 'en' ? 'த' : 'En'}
        </Link>
      </header>

      <div className={styles.chat} aria-live="polite">
        <time dateTime={openedAt.toISOString()}>
          {openedAt.toLocaleTimeString(`${language}-IN`, {
            hour: 'numeric',
            minute: '2-digit',
          })}
        </time>
        <p className={styles.helper}>{t('assistantHello')}</p>
        {questions.map((question, index) => (
          <div key={index} className={styles.exchange}>
            <p className={styles.you}>{question}</p>
            {isThinking && index === questions.length - 1 ? (
              <Thinking />
            ) : (
              answer(question)
            )}
          </div>
        ))}
        {!isThinking && <BotFace size={36} />}
        <div ref={end} />
      </div>

      <footer className={styles.composer}>
        <div className={styles.suggestions}>
          {suggestions.map(({ page, label }) => (
            <button key={page} type="button" onClick={() => ask(t(label))}>
              {t(label)}
            </button>
          ))}
        </div>
        <form className={styles.form} onSubmit={handleSubmit}>
          <input
            name="question"
            aria-label={t('typeMessage')}
            placeholder={t('typeMessage')}
            autoComplete="off"
            required
          />
          <button type="submit" aria-label={t('send')}>
            <ArrowUp aria-hidden="true" />
          </button>
        </form>
      </footer>
    </main>
  );
}
