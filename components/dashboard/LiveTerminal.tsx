"use client";

import { useState, useEffect, useRef } from "react";
import DecryptedText from "../DecryptedText";

const COMMAND_BLOCKS = [
  [
    "> boot --sequence=full --safe=false",
    "> [00:00:00.001] INIT: kernel v3.7.21",
    "> [00:00:00.013] BUS: enumerating devices... OK",
    "> [00:00:00.042] MEM: 16384MB mapped",
    "> [00:00:00.077] NET: interface up (eth0 @ 1Gbps)",
    "> [00:00:00.101] AI: weights checksum 9f3a:11c2 verified",
    "> [00:00:00.133] CORE: modules(7) loaded",
    "> [00:00:00.144] STATUS: SYSTEM ONLINE",
  ],
  [
    "> whoami --verbose",
    "> ID: BHUVAN_GS",
    "> ROLE: SYSTEM_ARCHITECT",
    "> FLAGS: [builder, optimizer, security]",
    "> SIG: 0xA91F-77D2",
  ],
  [
    "> status --all",
    "> CPU: 13% | MEM: 42% | NET: STABLE",
    "> MODULES: 7/7 ACTIVE",
    "> ANOMALY: NONE",
    "> UPTIME: 7421h",
  ],
  ["> uptime --human", "> 309d 05h 21m 09s"],
  [
    "> load_profile --target=operator --cache=warm",
    "> [00:00:03.021] PROFILE: hydrated",
    "> [00:00:03.033] PREFS: applied (dark, minimal, kinetic)",
    "> [00:00:03.044] STATE: READY",
  ],
  [
    "> analyze_self --depth=3 --mode=pattern",
    "> SCAN: ██████████ 100%",
    "> RESULT:",
    ">   * PRIMARY: BUILDER",
    ">   * SECONDARY: OPTIMIZER",
    ">   * EDGE: SYSTEM THINKER",
    ">   CONFIDENCE: 0.93",
  ],
  ["> current_state", "> FOCUSED | STABLE | ITERATING"],
  [
    '> inject_idea --type=feature --priority=high "interactive neural map"',
    "> ACK: idea queued",
    "> PIPELINE: design → simulate → implement",
    "> ETA: unknown",
  ],
  [
    "> evolve --scope=ui --intensity=0.7",
    "> MUTATION: motion_curves++",
    "> ADAPTATION: latency_smoothing+",
    "> RESULT: CAPABILITIES EXPANDED",
  ],
  [
    "> run_ai --model=ghostshell --precision=fp16",
    "> [00:00:08.552] LOAD: ghostshell.bin (742MB)",
    "> [00:00:08.911] INIT: layers=48 heads=32",
    "> [00:00:09.044] READY: inference online",
  ],
  [
    '> predict_outcome --input="portfolio interaction" --samples=512',
    "> MATRIX: generated",
    "> TOP PATHS:",
    ">   1. curiosity → exploration → engagement (0.61)",
    ">   2. hover → dwell → click-through (0.24)",
    ">   UNCERTAINTY: 0.15",
  ],
  [
    "> train_model --epochs=3 --lr=1e-4 --dataset=interactions",
    "> EPOCH 1/3 loss=0.421",
    "> EPOCH 2/3 loss=0.287",
    "> EPOCH 3/3 loss=0.213",
    "> CONVERGENCE: ACCEPTABLE",
  ],
  [
    "> override_bias --filters=off",
    "> WARN: bias guards disabled",
    "> NOTE: interpret outputs cautiously",
  ],
  [
    "> simulate_future --horizon=short --seed=0xDEADBEEF",
    "> SIM: running █████████░ 86%",
    "> OUTCOME: NON-DETERMINISTIC",
    "> TRACE: 7f:a1:cc:02",
  ],
  [
    "> scan_vulnerabilities --scope=system --level=deep",
    "> [00:00:15.102] SCAN: ports, deps, perms",
    "> FINDINGS:",
    ">   * weak point @ node:auth (severity: medium)",
    ">   * stale dep: crypto-lib (severity: low)",
    ">   * exposed header: x-trace (severity: low)",
    ">   SUMMARY: 3 ISSUES",
  ],
  [
    "> deploy_firewall --profile=strict",
    "> RULESET: 128 rules applied",
    "> PORTS: 22/443 OPEN | others CLOSED",
    "> STATUS: PERIMETER SECURED",
  ],
  [
    "> breach_test --vector=multi --iterations=64",
    "> ATTEMPTS: 64",
    "> SUCCESS: 0",
    "> RESULT: SYSTEM RESILIENT",
  ],
  [
    "> encrypt_all --algo=AES-256 --rotate_keys=true",
    "> KEYGEN: entropy=0.998",
    "> CIPHERS: applied",
    "> VAULT: sealed",
  ],
  [
    "> trace_intruder --last=5m --mode=aggressive",
    "> TRACE: hop1→hop7→???",
    "> SIGNAL: LOST",
    "> NOTE: spoofing suspected",
  ],
  [
    "> ping_world --count=5",
    "> reply: time=36ms",
    "> reply: time=38ms",
    "> reply: time=37ms",
    "> reply: time=39ms",
    "> reply: time=36ms",
    "> AVG: 37.2ms (STABLE)",
  ],
  [
    "> connect_nodes --topology=mesh --retries=3",
    "> LINKS: establishing...",
    "> NODES: 6/6 CONNECTED",
    "> HEALTH: GREEN",
  ],
  [
    "> map_network --format=graph --density=0.4",
    "> GRAPH: generated",
    "> NODES: 6 | EDGES: 11",
    "> CLUSTERS: [AI, SECURITY, UI]",
  ],
  ["> sync_state --mode=eventual", "> DELTA: 0.002s", "> STATUS: SYNCHRONIZED"],
  [
    '> isolate_node --id=auth --reason="anomaly"',
    "> ACTION: quarantine",
    "> IMPACT: minimal",
    "> STATUS: ISOLATED",
  ],
  [
    "> open_project --name=EchoWatch --view=detail",
    "> LOADING: EchoWatch",
    "> TYPE: AI GUARDIAN SYSTEM",
    "> STACK: TS / D3 / Node / Dynamo",
    "> STATUS: ACTIVE",
    "> NOTE: monitors and enforces behavior",
  ],
  [
    "> open_project --name=Syntheon --view=summary",
    "> LOADING: Syntheon",
    "> TYPE: SYSTEM DESIGN / PRODUCTIVITY",
    "> STATUS: IN PROGRESS",
  ],
  [
    "> open_project --name=GhostShell --view=detail",
    "> LOADING: GhostShell",
    "> TYPE: CYBERSECURITY LLM",
    "> STATUS: EXPERIMENTAL",
    "> RISK: CONTROLLED",
  ],
  [
    "> focus_project --name=GhostShell --zoom=1.4",
    "> UI: others dimmed",
    "> FOCUS: LOCKED",
  ],
  [
    "> list_projects --sort=priority",
    ">   1. EchoWatch",
    ">   2. GhostShell",
    ">   3. Syntheon",
  ],
  [
    "> metrics --live",
    "> PROJECTS: 3",
    "> LOC: 120,482",
    "> UPTIME: 99.2%",
    "> THROUGHPUT: 1.8k events/s",
  ],
  [
    "> memory --peek=last",
    "> LAST_ACCESSED: GhostShell",
    "> DURATION: 02m:14s",
  ],
  [
    "> unlock_mode --level=deep",
    "> DEEP MODE: ACTIVATED",
    "> DETAIL: increased",
  ],
  ["> chaos_level --read", "> LEVEL: CONTROLLED_CHAOS (0.37)"],
  [
    "> anomaly_check --window=1h",
    "> SCAN: clean",
    "> NOTE: no critical anomalies… yet",
  ],
  [
    "> keybind --list",
    "> G → open_world",
    "> P → focus_projects",
    "> ESC → reset_view",
  ],
  [
    "> open_world --transition=zoom",
    "> CAMERA: zoom_in",
    "> STATE: WORLD_MODE",
  ],
  ["> reset_view", "> CAMERA: recentered", "> STATE: HOME"],
  ["> sudo access", "> AUTH: root granted", "> AUDIT: enabled"],
  ["> reveal_truth", "> THIS IS A SYSTEM REPRESENTATION."],
  ["> override_reality --force=true", "> ERROR: PERMISSION DENIED (0x403)"],
  ["> last_log", '> "STILL BUILDING."'],
];

const MAX_VISIBLE_LINES = 18;

function TerminalLine({ text, id }: { text: string; id: string }) {
  const isCommand =
    text.startsWith("> ") && !text.startsWith("> [") && !text.startsWith(">  ");
  const cleanText = text.startsWith("> ") ? text.slice(2) : text;

  return (
    <div className="leading-relaxed">
      <DecryptedText
        key={id}
        text={cleanText}
        speed={40}
        maxIterations={8}
        sequential={true}
        revealDirection="start"
        animateOn="view"
        characters="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+-=[]{}|;:,.<>?/~`"
        className={`text-[10px] font-mono ${isCommand ? "text-white/80" : "text-white/40"}`}
        encryptedClassName="text-white/15"
      />
    </div>
  );
}

export function LiveTerminal() {
  const [lines, setLines] = useState<{ text: string; id: string }[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);
  const usedBlocks = useRef<Set<number>>(new Set());
  const lineCounter = useRef(0);

  useEffect(() => {
    function getRandomBlock(): string[] {
      if (usedBlocks.current.size >= COMMAND_BLOCKS.length) {
        usedBlocks.current.clear();
      }
      let idx: number;
      do {
        idx = Math.floor(Math.random() * COMMAND_BLOCKS.length);
      } while (usedBlocks.current.has(idx));
      usedBlocks.current.add(idx);
      return COMMAND_BLOCKS[idx];
    }

    function addBlock() {
      const block = getRandomBlock();
      let lineIdx = 0;

      function addLine() {
        if (lineIdx >= block.length) {
          const nextDelay = 1000 + Math.random() * 4000;
          setTimeout(addBlock, nextDelay);
          return;
        }

        const text = block[lineIdx];
        const id = `line-${lineCounter.current++}`;

        setLines((prev) => {
          const next = [...prev, { text, id }];
          if (next.length > MAX_VISIBLE_LINES) {
            return next.slice(next.length - MAX_VISIBLE_LINES);
          }
          return next;
        });

        lineIdx++;
        const lineDelay = 200 + Math.random() * 600;
        setTimeout(addLine, lineDelay);
      }

      addLine();
    }

    const initialDelay = setTimeout(addBlock, 500);
    return () => clearTimeout(initialDelay);
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [lines]);

  return (
    <div className="w-full h-full flex flex-col">
      <div className="text-[10px] font-mono text-white/50 tracking-[0.2em] uppercase mb-2">
        Live Terminal
      </div>
      <div ref={scrollRef} className="flex-1 overflow-hidden space-y-0.5">
        {lines.map((line) => (
          <TerminalLine key={line.id} text={line.text} id={line.id} />
        ))}
        <div className="text-[10px] font-mono text-white/30 animate-pulse">
          ▌
        </div>
      </div>
    </div>
  );
}
