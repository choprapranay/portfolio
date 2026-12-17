"use client";

import { useRef } from "react";
import type { Project } from "@/data/content";
import NanoSwarm from "./NanoSwarm";

const OBJECT: Record<Project["shape"], string> = {
  bat: "a baseball bat",
  tv: "a television",
  phone: "a phone",
  guitar: "a guitar",
};

function Tile({ p }: { p: Project }) {
  const hot = useRef(false);
  return (
    <li
      id={p.title.toLowerCase()}
      className="scroll-mt-24"
      onPointerEnter={() => {
        hot.current = true;
      }}
      onPointerLeave={() => {
        hot.current = false;
      }}
      onFocus={() => {
        hot.current = true;
      }}
      onBlur={() => {
        hot.current = false;
      }}
    >
      <div className="aspect-square overflow-hidden rounded-2xl bg-[var(--wash)]">
        <NanoSwarm shape={p.shape} hot={hot} label={`Dots assembling into ${OBJECT[p.shape]}, for ${p.title}`} />
      </div>
      <h3 className="display mt-4 text-[1.75rem] !leading-tight text-[var(--maroon)]" style={{ fontWeight: 800, fontStretch: "110%" }}>
        {p.href ? (
          <a href={p.href} target="_blank" rel="noreferrer" className="link">
            {p.title}
          </a>
        ) : (
          p.title
        )}
      </h3>
      <p className="mt-1">{p.blurb}</p>
    </li>
  );
}

export default function NanoProjects({ items }: { items: Project[] }) {
  return (
    <ul className="grid gap-x-8 gap-y-12 sm:grid-cols-2">
      {items.map((p) => (
        <Tile key={p.title} p={p} />
      ))}
    </ul>
  );
}
