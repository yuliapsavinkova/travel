import type { Metadata } from 'next';
import CommonDetail from '../../components/CommonDetail';
import ContentRenderer from '../../components/ContentRenderer';
import { privacyMeta, privacyPolicyContent } from '../../data/privacy-policy';

export const metadata: Metadata = {
  title: 'Privacy Policy | Sitter Journey',
  description: 'Learn how Sitter Journey protects your personal information.',
  alternates: {
    canonical: 'https://sitterjourney.com/privacy',
  },
};

export default function PrivacyPage() {
  return (
    <CommonDetail
      image="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&q=80&w=2400"
      title="Privacy & Legal Disclosure."
      date={privacyMeta.date}
      updatedDate={privacyMeta.updatedDate}
    >
      <div className="flex-col">
        <ContentRenderer content={privacyPolicyContent} />
      </div>
    </CommonDetail>
  );
}
