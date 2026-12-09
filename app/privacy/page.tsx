import type { Metadata } from 'next';
import CommonDetail from '../../components/CommonDetail';
import ContentRenderer from '../../components/ContentRenderer';
import { privacyMeta, privacyPolicyContent } from '../../data/privacy-policy';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Learn how Sitter Journey protects your personal information.',
  alternates: {
    canonical: 'https://sitterjourney.com/privacy',
  },
};

export default function PrivacyPage() {
  return (
    <CommonDetail
      image="/signing-privacy-policy-document.jpg"
      imageAlt="Hands holding a pen signing a printed policy document"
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
