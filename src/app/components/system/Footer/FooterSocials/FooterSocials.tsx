// src/app/components/system/Footer/FooterSocials/FooterSocials.tsx
import Link from 'next/link';
import { Instagram, Facebook, Youtube, Linkedin, Smartphone } from 'lucide-react';
import { SocialLink } from '@/services/footernav.api';
import styles from './FooterSocials.module.css';

interface FooterSocialsProps {
  links: SocialLink[];
}

export function FooterSocials({ links }: FooterSocialsProps) {
  const getIcon = (platform: string) => {
    switch (platform.toLowerCase()) {
      case 'facebook': return <Facebook size={18} />;
      case 'instagram': return <Instagram size={18} />;
      case 'youtube': return <Youtube size={18} />;
      case 'linkedin': return <Linkedin size={18} />;
      case 'tiktok': return <Smartphone size={18} />; // Lucide fallback for Tiktok
      default: return <Smartphone size={18} />;
    }
  };

  return (
    <div className={styles.socials} aria-label="IMA social media">
      {links.map((link) => (
        <Link
          key={link.id}
          href={link.url}
          aria-label={`IMA on ${link.platform}`}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.iconLink}
        >
          {getIcon(link.platform)}
        </Link>
      ))}
    </div>
  );
}