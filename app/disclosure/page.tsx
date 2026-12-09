import type { Metadata } from 'next';
import CommonDetail from '../../components/CommonDetail';
import ContentRenderer from '../../components/ContentRenderer';
import { disclosureContent, disclosureMeta } from '../../data/disclosure';

export const metadata: Metadata = {
  title: 'Invite & Link Disclosure',
  description: 'How member invite links and discounts work on Sitter Journey.',
  alternates: {
    canonical: 'https://sitterjourney.com/disclosure',
  },
};

export default function DisclosurePage() {
  return (
    <CommonDetail
      image="/magnifying-glass-blue-background.jpg"
      imageAlt="Magnifying glass on a light blue textured background"
      title="Link Disclosure."
      date={disclosureMeta.date}
      updatedDate={disclosureMeta.updatedDate}
    >
      <div className="flex-col">
        <ContentRenderer content={disclosureContent} />
      </div>
    </CommonDetail>
  );
}
