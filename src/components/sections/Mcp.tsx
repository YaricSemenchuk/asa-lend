"use client";

import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import { useInView, useReducedMotion } from "motion/react";
import type { Content } from "@/content";
import { Backdrop } from "@/components/ui/Backdrop";
import { mcpBlobs } from "@/components/ui/blobs";
import { mcpUrl } from "@/lib/links";
import { useTallest } from "@/lib/useTallest";
import { vars } from "@/lib/vars";
import { AssistantTicker } from "./art/AssistantTicker";
import { Sparkles } from "./art/Sparkles";
import s from "./Mcp.module.css";

/** Milliseconds of one scenario, in the order they happen. */
const T = { clear: 420, char: 40, think: 420, press: 170, read: 5200, fade: 380 };

const cycleOf = (prompt: string) =>
  T.clear + prompt.length * T.char + T.think + T.press + T.read + T.fade;

type Scenario = Content["mcp"]["scenarios"][number];

export function Mcp({ copy }: { copy: Content["mcp"] }) {
  const [current, setCurrent] = useState(0);
  const [playing, setPlaying] = useState(false);
  const section = useRef<HTMLElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  useTallest(list);
  const reduce = useReducedMotion();
  const baseId = useId();
  const { scenarios } = copy;

  // starts once a fifth of the band is in view, stops only when all of it is gone
  const entered = useInView(section, { amount: 0.2 });
  const onScreen = useInView(section);
  useEffect(() => {
    if (entered) setPlaying(true);
    else if (!onScreen) setPlaying(false);
  }, [entered, onScreen]);

  const run = playing && !reduce;

  function onKeyDown(e: KeyboardEvent, index: number) {
    const step =
      e.key === "ArrowDown" || e.key === "ArrowRight"
        ? 1
        : e.key === "ArrowUp" || e.key === "ArrowLeft"
          ? -1
          : 0;
    if (!step) return;
    e.preventDefault();
    const next = (index + step + scenarios.length) % scenarios.length;
    tabs.current[next]?.focus();
    setCurrent(next);
  }

  return (
    <section
      ref={section}
      className={`${s.mcp} ${run ? s.isAnim : ""} ${onScreen ? "" : s.isOff}`}
      data-header="dark"
      aria-labelledby={`${baseId}-title`}
    >
      <Backdrop
        name="mcp-bg"
        className={s.backdrop}
        blobs={mcpBlobs}
        frame={{ width: 1440, height: 944 }}
      />

      <div className="wrap">
        <div className={s.head}>
          <h2 className="h-section" id={`${baseId}-title`}>
            {copy.title}
          </h2>
          <p className="text">{copy.lede}</p>
          <ul className={s.facts}>
            {copy.facts.map((fact) => (
              <li key={fact}>
                <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                  <path
                    d="M5 12.5L9.5 17L19 7.5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.64"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                {fact}
              </li>
            ))}
          </ul>
        </div>

        <div className={s.row}>
          <div className={s.card}>
            <AssistantTicker label={copy.worksWith} run={onScreen} />
            <Chat
              id={`${baseId}-panel`}
              labelledBy={`${baseId}-tab-${current}`}
              scenarios={scenarios}
              index={current}
              run={run}
              onDone={() => setCurrent((current + 1) % scenarios.length)}
            />
          </div>

          <div className={s.scenes}>
            <div
              ref={list}
              role="tablist"
              aria-label={copy.tabsLabel}
              aria-orientation="vertical"
            >
              {scenarios.map((scenario, i) => (
                <button
                  key={scenario.tab}
                  ref={(el) => {
                    tabs.current[i] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`${baseId}-tab-${i}`}
                  className={s.tab}
                  aria-selected={i === current}
                  aria-controls={`${baseId}-panel`}
                  tabIndex={i === current ? 0 : -1}
                  style={vars({ "--cycle": `${cycleOf(scenario.prompt)}ms` })}
                  onClick={() => setCurrent(i)}
                  onPointerEnter={(e) => {
                    if (e.pointerType === "mouse" && playing) setCurrent(i);
                  }}
                  onKeyDown={(e) => onKeyDown(e, i)}
                >
                  <span className={s.tabTitle}>{scenario.tab}</span>
                  <span className={s.tabBody}>
                    <span>
                      <span className={s.tabText} data-text>
                        {scenario.text}
                      </span>
                    </span>
                  </span>
                </button>
              ))}
            </div>
            <CopyLink label={copy.copy} done={copy.copied} />
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * The conversation: the prompt is typed, sent, and the assistant answers with
 * a card to confirm. Without `run` it is a still of the same scenario.
 */
function Chat({
  id,
  labelledBy,
  scenarios,
  index,
  run,
  onDone,
}: {
  id: string;
  labelledBy: string;
  scenarios: Scenario[];
  index: number;
  run: boolean;
  onDone: () => void;
}) {
  const [chars, setChars] = useState(0);
  const [pressed, setPressed] = useState(false);
  const [answered, setAnswered] = useState(false);
  // the card keeps its old text until it has faded out
  const [filled, setFilled] = useState(index);

  const done = useRef(onDone);
  done.current = onDone;
  const { prompt } = scenarios[index];

  useLayoutEffect(() => {
    setChars(0);
    setPressed(false);
    setAnswered(false);
  }, [index, run]);

  useEffect(() => {
    if (!run) return;
    let timer = 0;
    // a cleared timer never resolves, which is what ends a superseded run
    const wait = (ms: number) =>
      new Promise<void>((resolve) => {
        timer = window.setTimeout(resolve, ms);
      });

    void (async () => {
      await wait(T.clear);
      setFilled(index);
      for (let n = 1; n <= prompt.length; n++) {
        setChars(n);
        await wait(T.char);
      }
      await wait(T.think);
      setPressed(true);
      await wait(T.press);
      setPressed(false);
      setAnswered(true);
      await wait(T.read);
      setAnswered(false);
      await wait(T.fade);
      done.current();
    })();

    return () => window.clearTimeout(timer);
  }, [index, run, prompt]);

  const answer = scenarios[run ? filled : index];

  return (
    <div className={s.content} id={id} role="tabpanel" aria-labelledby={labelledBy}>
      <div className={`${s.result} ${answered ? s.isIn : ""}`}>
        <p className={s.label} data-line style={vars({ "--line": 0 })}>
          {answer.label}
        </p>
        <div className={s.body}>
          <h3 className={s.title} data-line style={vars({ "--line": 1 })}>
            {answer.title}
          </h3>
          <p className={s.detail} data-line style={vars({ "--line": 2 })}>
            {answer.detail}
          </p>
        </div>
        {/* part of the picture, so not real buttons */}
        <div className={s.actions} data-line style={vars({ "--line": 3 })} aria-hidden="true">
          <span className={`${s.action} ${s.yes}`}>{answer.confirm}</span>
          {answer.cancel && <span className={`${s.action} ${s.no}`}>{answer.cancel}</span>}
        </div>
      </div>

      <div className={s.prompt}>
        <Sparkles className={s.spark} run={run} />
        <p className={s.text}>
          {/* screen readers get the whole line, not forty fragments */}
          <span className="sr-only">{prompt}</span>
          <span aria-hidden="true">{run ? prompt.slice(0, chars) : prompt}</span>
          <i className={s.caret} aria-hidden="true" />
        </p>
        <span className={`${s.send} ${pressed ? s.isPress : ""}`} aria-hidden="true">
          <svg viewBox="0 0 22 22" width="22" height="22" focusable="false">
            <path
              d="M11.0007 17.4168V4.5835M17.4173 11.0002L11.0007 4.5835L4.58398 11.0002"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </div>
    </div>
  );
}

function CopyLink({ label, done }: { label: string; done: string }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef(0);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(mcpUrl);
    } catch {
      return; // no permission, no false "Copied"
    }
    setCopied(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 1600);
  }

  return (
    <button type="button" className={s.copy} onClick={copy}>
      <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false">
        <g
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M8 4V16C8 16.5304 8.21071 17.0391 8.58579 17.4142C8.96086 17.7893 9.46957 18 10 18H18C18.5304 18 19.0391 17.7893 19.4142 17.4142C19.7893 17.0391 20 16.5304 20 16V7.242C20 6.97556 19.9467 6.71181 19.8433 6.46624C19.7399 6.22068 19.5885 5.99824 19.398 5.812L16.083 2.57C15.7094 2.20466 15.2076 2.00007 14.685 2H10C9.46957 2 8.96086 2.21071 8.58579 2.58579C8.21071 2.96086 8 3.46957 8 4Z" />
          <path d="M16 18V20C16 20.5304 15.7893 21.0391 15.4142 21.4142C15.0391 21.7893 14.5304 22 14 22H6C5.46957 22 4.96086 21.7893 4.58579 21.4142C4.21071 21.0391 4 20.5304 4 20V9C4 8.46957 4.21071 7.96086 4.58579 7.58579C4.96086 7.21071 5.46957 7 6 7H8" />
        </g>
      </svg>
      <span className={s.copyLabel} aria-live="polite">
        {copied ? done : label}
      </span>
    </button>
  );
}
