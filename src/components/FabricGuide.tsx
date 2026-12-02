import Image from "next/image";
import { fabricLicenseUrl, fabricReferences, type FabricReference } from "@/data/fabric-references";
import type { FabricGuideSection } from "@/data/pants-fabrics";
import { getWhatsAppUrl } from "@/lib/whatsapp";

type FabricGuideProps = {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  enquiryCategory: string;
  sections: FabricGuideSection[];
  referenceKeys?: Record<string, string>;
  references?: Record<string, FabricReference>;
};

export default function FabricGuide({ id, eyebrow, title, description, enquiryCategory, sections, referenceKeys, references }: FabricGuideProps) {
  if (!sections.length) return null;
  return <section className="pants-fabric-library" aria-labelledby={id}>
    <div className="pants-library-intro">
      <div><p className="pants-library-eyebrow">{eyebrow}</p><h2 id={id}>The {title}<br /><em>fabric library.</em></h2></div>
      <p>{description}</p>
    </div>
    {sections.map(section => <section className="pants-library-section" key={section.heading}>
      <h3>{section.heading}</h3>
      {section.groups.map(group => <section className="pants-library-group" key={group.name}>
        <h4>{group.name}</h4>
        <div className="pants-library-grid">{group.entries.map(entry => {
          const photo = references ? references[entry.name] : fabricReferences[referenceKeys?.[entry.name] ?? ""];
          const licenseUrl = photo && fabricLicenseUrl(photo.license);
          return <article className="pants-fabric-card" key={entry.name}>
            {photo && <figure className="pants-fabric-figure">
              <div className={id === "pants-library-title" ? "pants-fabric-photo trouser-reference-photo" : "pants-fabric-photo"}><Image src={photo.image} alt={photo.caption} fill sizes="(max-width: 650px) 88vw, (max-width: 959px) 42vw, 27vw" /></div>
              <figcaption>{photo.caption} · <a href={photo.source} target="_blank" rel="noopener noreferrer">{photo.author} ↗</a> · {licenseUrl ? <a href={licenseUrl} target="_blank" rel="noopener noreferrer">{photo.license}</a> : photo.license} · resized</figcaption>
            </figure>}
            <h5>{entry.name}</h5>
            <p>{entry.description}</p>
            <div className="pants-fabric-links">
              <a href={getWhatsAppUrl(`Hello RoozTextile, I would like to enquire about ${entry.name} fabric for ${enquiryCategory}.`)} target="_blank" rel="noopener noreferrer">Enquire <span aria-hidden="true">↗</span><span className="sr-only"> about {entry.name}</span></a>
              {entry.source && <a href={entry.source.url} target="_blank" rel="noopener noreferrer">{entry.source.label} ↗</a>}
            </div>
          </article>;
        })}</div>
      </section>)}
    </section>)}
  </section>;
}
