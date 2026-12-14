"use client";

import React from "react";
import { type Locale, t } from "@synthplay/i18n";
import { IconSpark } from "./Icons";

interface ToolItem {
  name: string;
  role: Record<Locale, string>;
  tag: Record<Locale, string>;
  url: string;
  desc: Record<Locale, string>;
}

const RECOMMENDED_TOOLS: ToolItem[] = [
  {
    name: "CURSOR AI IDE",
    role: {
      "zh-CN": "AI 编程与游戏引擎",
      en: "CODE & GAME ENGINE",
      ja: "AIコード＆ゲーム開発",
      ko: "AI 코딩 & 게임 엔진",
      es: "CÓDIGO Y MOTOR",
      "pt-BR": "CÓDIGO E MOTOR"
    },
    tag: {
      "zh-CN": "AI 编程",
      en: "AI CODING",
      ja: "AI開発",
      ko: "AI 코딩",
      es: "IA CODE",
      "pt-BR": "IA CODE"
    },
    url: (process.env.NEXT_PUBLIC_AFFILIATE_CURSOR || "").trim(),
    desc: {
      "zh-CN": "用自然语言提示词直接生成可运行的 Canvas2D、Three.js 与 Phaser HTML5 网页游戏。",
      en: "Generate playable Canvas2D, Three.js & Phaser HTML5 games from natural language prompts.",
      ja: "自然言語プロンプトから遊べる Canvas2D・Three.js・Phaser 製 HTML5 ゲームを生成。",
      ko: "자연어 프롬프트로 바로 실행되는 Canvas2D, Three.js, Phaser HTML5 게임을 생성하세요.",
      es: "Genera juegos HTML5 jugables con Canvas2D, Three.js y Phaser desde lenguaje natural.",
      "pt-BR": "Gere jogos HTML5 jogáveis em Canvas2D, Three.js e Phaser com comandos em linguagem natural."
    }
  },
  {
    name: "MESHY 3D AI",
    role: {
      "zh-CN": "3D 模型与 GLB 资产",
      en: "3D ASSETS & GLB",
      ja: "3Dモデル＆GLB生成",
      ko: "3D 에셋 & GLB",
      es: "ACTIVOS 3D Y GLB",
      "pt-BR": "ATIVOS 3D E GLB"
    },
    tag: {
      "zh-CN": "3D 模型",
      en: "3D MODELS",
      ja: "3Dモデル",
      ko: "3D 모델",
      es: "MODELOS 3D",
      "pt-BR": "MODELOS 3D"
    },
    url: (process.env.NEXT_PUBLIC_AFFILIATE_MESHY || "").trim(),
    desc: {
      "zh-CN": "文生 3D 游戏级 GLB 模型与 PBR 贴图，即插即用于 WebGL 与 Godot HTML5 项目。",
      en: "Text-to-3D game-ready GLB models & PBR textures for WebGL and Godot HTML5 builds.",
      ja: "WebGLやGodot HTML5向けに使えるGLB 3DモデルとPBRテクスチャをテキストから生成。",
      ko: "WebGL 및 Godot HTML5 빌드에 바로 쓰는 GLB 3D 모델과 PBR 텍스처를 텍스트로 생성합니다.",
      es: "Modelos GLB y texturas PBR listos para WebGL y Godot HTML5 generados desde texto.",
      "pt-BR": "Modelos 3D GLB e texturas PBR prontos para WebGL e Godot HTML5 gerados por texto."
    }
  },
  {
    name: "SUNO STUDIO",
    role: {
      "zh-CN": "游戏原声与电子配乐",
      en: "SYNTH SOUNDTRACKS",
      ja: "ゲームBGM＆シンセ音楽",
      ko: "게임 사운드트랙",
      es: "BANDAS SONORAS",
      "pt-BR": "TRILHAS SONORAS"
    },
    tag: {
      "zh-CN": "游戏音频",
      en: "GAME AUDIO",
      ja: "ゲーム音楽",
      ko: "게임 오디오",
      es: "AUDIO JUEGO",
      "pt-BR": "ÁUDIO"
    },
    url: (process.env.NEXT_PUBLIC_AFFILIATE_SUNO || "").trim(),
    desc: {
      "zh-CN": "数秒生成复古街机芯片音乐、赛博朋克 Boss 战旋律与无缝循环游戏配乐。",
      en: "Compose retro arcade chiptune, synthwave boss themes, and ambient game loops in seconds.",
      ja: "レトロチップチューン、シンセウェーブのボス曲、ゲーム用ループBGMを数秒で作曲。",
      ko: "레트로 칩튠, 신스웨이브 보스 테마, 게임 루프 BGM을 몇 초 만에 작곡하세요.",
      es: "Compón chiptune retro, temas synthwave de jefes y bucles ambientales en segundos.",
      "pt-BR": "Componha chiptune retrô, temas synthwave de chefes e loops ambientais em segundos."
    }
  },
  {
    name: "HOSTINGER KVM VPS",
    role: {
      "zh-CN": "游戏联机后端托管",
      en: "GAME SERVER HOSTING",
      ja: "ゲームサーバーホスティング",
      ko: "게임 서버 호스팅",
      es: "SERVIDORES DE JUEGOS",
      "pt-BR": "HOSPEDAGEM DE SERVIDOR"
    },
    tag: {
      "zh-CN": "云服务器",
      en: "CLOUD VPS",
      ja: "クラウドVPS",
      ko: "클라우드 VPS",
      es: "VPS CLOUD",
      "pt-BR": "VPS NUVEM"
    },
    url: (process.env.NEXT_PUBLIC_AFFILIATE_HOSTINGER || "").trim(),
    desc: {
      "zh-CN": "高性价比部署多人 WebSocket 联机房间、Docker 容器栈与自定义游戏后端服务。",
      en: "Deploy multiplayer WebSocket rooms, Docker stacks, and custom game backends affordably.",
      ja: "マルチプレイ用WebSocketルーム、Docker環境、独自ゲームバックエンドを手頃に運用。",
      ko: "멀티플레이어 WebSocket 룸, Docker 스택 및 커스텀 게임 백엔드를 합리적으로 배포하세요.",
      es: "Despliega salas multijugador WebSocket, Docker y backends de juegos de forma económica.",
      "pt-BR": "Implante salas multiplayer WebSocket, stacks Docker e backends de jogos com baixo custo."
    }
  }
];

export function AiToolsShelf({ compact = false, locale = "en" }: { compact?: boolean; locale?: Locale }) {
  const activeTools = RECOMMENDED_TOOLS.filter((tool) => /^https?:\/\//i.test(tool.url));
  if (activeTools.length === 0) return null;

  return (
    <section
      className="cab-surface"
      style={{
        padding: compact ? 18 : 24,
        marginTop: compact ? 0 : 28,
        border: "1px solid var(--hairline)"
      }}
    >
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 8, marginBottom: 14 }}>
        <div className="font-mono" style={{ fontSize: 11, color: "var(--volt)", display: "flex", alignItems: "center", gap: 6 }}>
          <IconSpark size={13} />
          <span>{t(locale, "aiToolsTitle")}</span>
        </div>
        <span className="font-mono" style={{ fontSize: 10, color: "var(--ink-muted)" }}>
          {t(locale, "partnerDisclosure")}
        </span>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))", gap: 12 }}>
        {activeTools.map((tool) => (
          <a
            key={tool.name}
            href={tool.url}
            target="_blank"
            rel="noopener noreferrer sponsored"
            style={{
              display: "grid",
              gap: 6,
              padding: 14,
              background: "rgba(255,255,255,0.02)",
              border: "1px solid var(--hairline)",
              textDecoration: "none",
              color: "inherit",
              transition: "border-color 140ms ease"
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
              <span className="font-display" style={{ fontSize: 14, fontWeight: 700, color: "#fff" }}>
                {tool.name}
              </span>
              <span className="font-mono" style={{ fontSize: 9, color: "var(--cyan)", border: "1px solid rgba(0,240,212,0.3)", padding: "2px 6px" }}>
                {tool.tag[locale] || tool.tag.en}
              </span>
            </div>
            <div className="font-mono" style={{ fontSize: 10, color: "var(--volt)" }}>{tool.role[locale] || tool.role.en}</div>
            <p style={{ margin: 0, fontSize: 12, color: "var(--ink-muted)", lineHeight: 1.5 }}>{tool.desc[locale] || tool.desc.en}</p>
          </a>
        ))}
      </div>
    </section>
  );
}
