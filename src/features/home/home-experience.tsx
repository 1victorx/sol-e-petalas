"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowUpRight,
  Heart,
  Leaf,
  Sparkles,
  Sun,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { demoProducts } from "@/features/catalog/demo-products";
import { formatBRL } from "@/features/catalog/money";

const storySections = [
  { id: "ritual", label: "O ritual" },
  { id: "detalhe", label: "O detalhe" },
  { id: "curadoria", label: "A curadoria" },
] as const;

const blush = demoProducts[0];
const earrings = demoProducts[2];
const necessaire = demoProducts[3];

export function HomeExperience() {
  const experienceRef = useRef<HTMLDivElement>(null);
  const [activeSection, setActiveSection] = useState("ritual");

  useEffect(() => {
    const experience = experienceRef.current;
    if (!experience) return;

    const sections = storySections
      .map(({ id }) => document.getElementById(id))
      .filter((section): section is HTMLElement => Boolean(section));
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) {
          window.requestAnimationFrame(() =>
            setActiveSection(visible.target.id),
          );
        }
      },
      { rootMargin: "-18% 0px -55%", threshold: [0.1, 0.35, 0.7] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  function handlePointerMove(event: React.PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - bounds.left;
    const y = event.clientY - bounds.top;
    event.currentTarget.style.setProperty("--pointer-x", `${x}px`);
    event.currentTarget.style.setProperty("--pointer-y", `${y}px`);
  }

  function scrollToSection(id: string) {
    document
      .getElementById(id)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <div
      className="home-experience"
      onPointerMove={handlePointerMove}
      ref={experienceRef}
    >
      <div aria-hidden="true" className="home-pointer-field" />

      <section aria-labelledby="home-title" className="home-hero" id="inicio">
        <div className="home-hero__rail" aria-hidden="true">
          <span>01</span>
          <i />
          <span>03</span>
        </div>
        <div className="home-hero__content">
          <p className="eyebrow home-eyebrow">
            <Sparkles aria-hidden="true" /> Curadoria em construção
          </p>
          <h1 id="home-title">
            Seu ritual começa
            <em>no detalhe.</em>
          </h1>
          <p className="home-hero__lede">
            Uma seleção demonstrativa de maquiagens e acessórios para acompanhar
            cada versão de você — da primeira luz ao último toque.
          </p>
          <div className="hero-actions">
            <Link className="primary-action" href="/catalogo">
              Explorar a curadoria <ArrowUpRight aria-hidden="true" />
            </Link>
            <button
              className="home-scroll-link"
              onClick={() => scrollToSection("ritual")}
              type="button"
            >
              Descer pela história <ArrowDown aria-hidden="true" />
            </button>
          </div>
        </div>
        <div className="home-hero__aside">
          <div className="home-hero__stamp">
            <Sun aria-hidden="true" />
            <span>
              Sol para o gesto.
              <br />
              Pétalas para o detalhe.
            </span>
          </div>
          <p>Role para descobrir uma curadoria feita para o seu ritmo.</p>
        </div>
      </section>

      <nav aria-label="Progresso da história" className="home-story-nav">
        {storySections.map((section, index) => (
          <button
            aria-current={activeSection === section.id ? "step" : undefined}
            className={activeSection === section.id ? "is-active" : undefined}
            key={section.id}
            onClick={() => scrollToSection(section.id)}
            type="button"
          >
            <span>0{index + 1}</span>
            {section.label}
          </button>
        ))}
      </nav>

      <section
        aria-labelledby="ritual-title"
        className="home-scene home-scene--ritual"
        id="ritual"
      >
        <div className="home-scene__copy">
          <p className="scene-kicker">
            <span>01</span> O começo é leve
          </p>
          <h2 id="ritual-title">Primeiro, a pele encontra cor.</h2>
          <p>
            Um toque rosé muda o ponto de partida. Nesta demonstração, o Blush
            Cremoso Rosé apresenta como cada produto pode ganhar contexto antes
            mesmo de chegar à sacola.
          </p>
          <Link className="line-action" href={`/produto/${blush.slug}`}>
            Conhecer o blush <ArrowUpRight aria-hidden="true" />
          </Link>
        </div>
        <div className="home-scene__media home-scene__media--portrait">
          <span className="demo-label">Demonstração</span>
          <Image
            alt={blush.imageAlt}
            fill
            loading="eager"
            sizes="(max-width: 42rem) 88vw, 42vw"
            src={blush.image}
          />
          <div className="home-scene__caption">
            <span>{blush.categoryLabel}</span>
            <strong>{blush.name}</strong>
            <b>{formatBRL(blush.priceCents)}</b>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="detalhe-title"
        className="home-scene home-scene--detail"
        id="detalhe"
      >
        <div className="home-scene__media home-scene__media--wide">
          <span className="demo-label">Demonstração</span>
          <Image
            alt={earrings.imageAlt}
            fill
            sizes="(max-width: 42rem) 88vw, 47vw"
            src={earrings.image}
          />
          <div className="home-scene__caption">
            <span>{earrings.categoryLabel}</span>
            <strong>{earrings.name}</strong>
            <b>{formatBRL(earrings.priceCents)}</b>
          </div>
        </div>
        <div className="home-scene__copy">
          <p className="scene-kicker">
            <span>02</span> Depois, o detalhe
          </p>
          <h2 id="detalhe-title">O que fica também fala.</h2>
          <p>
            Acessórios não precisam disputar atenção. Eles acompanham o gesto,
            iluminam uma escolha e deixam a sua assinatura aparecer com calma.
          </p>
          <div className="scene-note">
            <Heart aria-hidden="true" />
            <span>Escolhas pequenas. Presença suficiente.</span>
          </div>
          <Link className="line-action" href={`/produto/${earrings.slug}`}>
            Ver as argolas <ArrowUpRight aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section
        aria-labelledby="curadoria-title"
        className="home-curation"
        id="curadoria"
      >
        <div className="home-curation__intro">
          <p className="scene-kicker">
            <span>03</span> A curadoria
          </p>
          <h2 id="curadoria-title">Encontre o seu próximo sim.</h2>
          <p>
            Explore a demonstração completa e acompanhe como a experiência se
            organiza: informação clara, escolhas visíveis e espaço para decidir.
          </p>
          <Link className="primary-action" href="/catalogo">
            Ver todos os itens <ArrowUpRight aria-hidden="true" />
          </Link>
        </div>
        <div className="home-curation__cards">
          <Link
            className="home-mini-card home-mini-card--large"
            href={`/produto/${necessaire.slug}`}
          >
            <div className="home-mini-card__image">
              <Image
                alt={necessaire.imageAlt}
                fill
                sizes="(max-width: 42rem) 88vw, 28vw"
                src={necessaire.image}
              />
            </div>
            <span>{necessaire.categoryLabel}</span>
            <strong>{necessaire.name}</strong>
            <b>{formatBRL(necessaire.priceCents)}</b>
          </Link>
          <div className="home-curation__manifesto">
            <Leaf aria-hidden="true" />
            <p>
              Menos pressa.
              <br />
              <em>Mais intenção.</em>
            </p>
            <span>Dados demonstrativos, experiência real.</span>
          </div>
        </div>
      </section>

      <section aria-labelledby="closing-title" className="home-closing">
        <div className="home-closing__mark" aria-hidden="true">
          S&amp;P
        </div>
        <div>
          <p className="scene-kicker">SOL &amp; PETALAS</p>
          <h2 id="closing-title">
            A sua beleza não precisa caber em uma só versão.
          </h2>
          <Link className="line-action" href="/catalogo">
            Começar a explorar <ArrowUpRight aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
