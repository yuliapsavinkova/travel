import type { Metadata } from 'next';
import CommonDetail from '../../components/CommonDetail';
import ContentRenderer from '../../components/ContentRenderer';
import { disclosureContent, disclosureMeta } from '../../data/disclosure';

export const metadata: Metadata = {
  title: 'Invite & Link Disclosure | Sitter Journey',
  description: 'How member invite links and discounts work on Sitter Journey.',
  alternates: {
    canonical: 'https://sitterjourney.com/disclosure',
  },
};

export default function DisclosurePage() {
  return (
    <CommonDetail
      image="https://images.unsplash.com/photo-1586769852836-bc069f19e1b6?auto=format&fit=crop&q=80&w=2400"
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
