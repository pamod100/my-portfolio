"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { FiArrowUpRight, FiMinus, FiPlus, FiX } from "react-icons/fi";

const certificates = [
  {
    title: "Higher Diploma in Computing and Software Engineering",
    issuer: "Cardiff Metropolitan University",
    date: "27 July 2026 · Merit",
    src: "/certificates/diploma.png",
    width: 1086,
    height: 1448,
  },
  {
    title: "One Million Prompters",
    issuer: "Dubai Future Foundation · Dubai Centre for Artificial Intelligence",
    date: "2026",
    src: "/certificates/one-million-prompters.png",
    width: 2953,
    height: 2090,
  },
];

export default function Certificates() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState<(typeof certificates)[number]>();
  const [zoom, setZoom] = useState(1);

  return <>
    <div className="certificate-grid">
      {certificates.map(certificate => <button key={certificate.src} type="button" className="panel certificate-card"
        aria-haspopup="dialog" onClick={() => {
          setSelected(certificate);
          setZoom(1);
          dialog.current?.showModal();
        }}>
        <span className="certificate-thumb"><Image src={certificate.src} alt="" fill sizes="(max-width: 650px) 90vw, 460px" /></span>
        <span className="certificate-copy">
          <span className="meta">{certificate.date}</span>
          <strong>{certificate.title}</strong>
          <span>{certificate.issuer}</span>
          <span className="text-link">View certificate <FiArrowUpRight /></span>
        </span>
      </button>)}
    </div>
    <dialog ref={dialog} className="certificate-dialog" aria-labelledby="certificate-title" onClose={() => setSelected(undefined)}
      onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
      {selected && <div className="dialog-content">
        <div className="dialog-bar">
          <h3 id="certificate-title">{selected.title}</h3>
          <div className="dialog-controls">
            <button type="button" className="icon-button" aria-label="Zoom out" disabled={zoom === 1} onClick={() => setZoom(zoom / 1.5)}><FiMinus /></button>
            <span aria-live="polite">{Math.round(zoom * 100)}%</span>
            <button type="button" className="icon-button" aria-label="Zoom in" disabled={zoom >= 3} onClick={() => setZoom(zoom * 1.5)}><FiPlus /></button>
            <button type="button" className="icon-button" aria-label="Close certificate" onClick={() => dialog.current?.close()}><FiX /></button>
          </div>
        </div>
        <div className="certificate-full" tabIndex={0} role="region" aria-label="Scrollable certificate preview">
          <div style={{ width: `${zoom * 100}%` }}>
            <Image src={selected.src} alt={`${selected.title} certificate`} width={selected.width} height={selected.height} unoptimized />
          </div>
        </div>
      </div>}
    </dialog>
  </>;
}
